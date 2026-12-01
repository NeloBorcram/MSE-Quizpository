"""Deterministic, dependency-free preview/export for the project's small draw.io subset.

Native .drawio XML is authoritative. This is not a general diagrams.net renderer.
Run with --check to detect stale committed previews without writing files.
"""
from pathlib import Path
import argparse
import html
import json
import math
import re
import textwrap
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
ARCH = ROOT / 'docs' / 'architecture'

def esc(s): return html.escape(str(s), quote=True)
def num(n): return f'{float(n):g}'
def parse(path):
    tree = ET.parse(path)
    model = tree.find('./diagram/mxGraphModel')
    if model is None: raise ValueError(f'{path}: use uncompressed draw.io XML')
    cells = []
    for element in model.find('root'):
        wrapper = element if element.tag == 'object' else None
        cell = element.find('mxCell') if wrapper is not None else element
        if cell is None or cell.get('id', wrapper.get('id') if wrapper is not None else '') in ['0', '1']: continue
        ident = wrapper.get('id') if wrapper is not None else cell.get('id')
        style = dict((part.split('=', 1) if '=' in part else [part, '1']) for part in cell.get('style', '').split(';') if part)
        cells.append(dict(id=ident, cell=cell, meta=wrapper.attrib if wrapper is not None else {}, value=wrapper.get('label', '') if wrapper is not None else cell.get('value', ''), style=style, geometry=cell.find('mxGeometry')))
    if len({c['id'] for c in cells}) != len(cells): raise ValueError(f'{path}: duplicate cell IDs')
    return model, cells

def bounds(c):
    g = c['geometry']; return tuple(float(g.get(k, 0)) for k in ['x', 'y', 'width', 'height'])

def render(path):
    model, cells = parse(path)
    width, height = model.get('pageWidth'), model.get('pageHeight')
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" role="img" aria-labelledby="title desc">', f'<title id="title">{esc(path.stem)}</title><desc id="desc">Architecture diagram. Editable source: {esc(path.name)}. See the accompanying architecture documentation for interpretation.</desc>', '<defs><marker id="open" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto-start-reverse"><path d="M1 1 L11 6 L1 11" fill="none" stroke="#40536b" stroke-width="1.5"/></marker><marker id="block" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M1 1 L11 6 L1 11 Z" fill="white" stroke="#40536b"/></marker><marker id="diamond" viewBox="0 0 16 12" refX="15" refY="6" markerWidth="14" markerHeight="12" orient="auto-start-reverse"><path d="M1 6 L8 1 L15 6 L8 11 Z" fill="#40536b" stroke="#40536b"/></marker></defs>', '<rect width="100%" height="100%" fill="white"/>']
    nodes = {c['id']: c for c in cells if c['cell'].get('vertex') == '1'}
    def background(c):
        x,y,w,h=bounds(c); return (w>250 and h>400 and not c['value']) or c['id'] in ['browsernode','ghnode']
    def node(c):
        x,y,w,h = bounds(c); s=c['style']; value=c['value']; font=float(s.get('fontSize',17)); fill=s.get('fillColor','#eaf2ff'); stroke=s.get('strokeColor','#40536b')
        if not value and w<=1: return
        if s.get('shape') == 'line': return
        attrs=f'fill="{fill}" stroke="{stroke}" stroke-width="1.6"'
        out.append(f'<g id="{esc(c["id"])}">')
        if s.get('shape')=='umlActor':
            cx=x+w/2; out.append(f'<circle cx="{cx}" cy="{y+12}" r="12" fill="white" stroke="#40536b" stroke-width="2"/><path d="M{cx} {y+24} V{y+57} M{x+6} {y+37} H{x+w-6} M{cx} {y+57} L{x+8} {y+h} M{cx} {y+57} L{x+w-8} {y+h}" fill="none" stroke="#40536b" stroke-width="2"/>')
            y+=h+10;h=35;x-=50;w+=100
        elif 'ellipse' in s or s.get('shape')=='doubleEllipse':
            out.append(f'<ellipse cx="{x+w/2}" cy="{y+h/2}" rx="{w/2}" ry="{h/2}" {attrs}/>')
            if s.get('shape')=='doubleEllipse':out.append(f'<ellipse cx="{x+w/2}" cy="{y+h/2}" rx="{w/2-5}" ry="{h/2-5}" fill="#243247"/>')
        elif 'rhombus' in s:
            out.append(f'<polygon points="{x+w/2},{y} {x+w},{y+h/2} {x+w/2},{y+h} {x},{y+h/2}" {attrs}/>')
        elif s.get('shape')=='partialRectangle':
            out.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}"/><path d="M{x} {y} H{x+w} M{x} {y+h} H{x+w}" fill="none" stroke="{stroke}" stroke-width="2"/>')
        elif 'text' not in s:
            out.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{12 if s.get("rounded")=="1" else 0}" {attrs}/>')
        if value:
            if c['id'] in ['browsernode','ghnode']: h=55
            lines=[]
            for line in value.splitlines():
                if re.fullmatch('-{3,}',line): lines.append('---');continue
                lines.extend(textwrap.wrap(line,width=max(8,int((w-22)/(font*.52))),break_long_words=False,break_on_hyphens=False) or [''])
            lineheight=font*1.25
            if len(lines)*lineheight>h+3: raise ValueError(f'{path.name}:{c["id"]}: text does not fit ({len(lines)} lines in {h})')
            top=y+(h-len(lines)*lineheight)/2+font
            left=s.get('align')=='left'
            for i,line in enumerate(lines):
                ty=top+i*lineheight
                if line=='---':out.append(f'<line x1="{x}" y1="{ty-font*.4}" x2="{x+w}" y2="{ty-font*.4}" stroke="#40536b"/>');continue
                tx=x+12 if left else x+w/2
                out.append(f'<text x="{tx}" y="{ty}" text-anchor="{"start" if left else "middle"}" paint-order="stroke" stroke="{"white" if "text" in s else "none"}" stroke-width="3" stroke-linejoin="round" font-family="Arial, Helvetica, sans-serif" font-size="{font}" fill="#172c46">{esc(line)}</text>')
        out.append('</g>')
    for c in nodes.values():
        if background(c):node(c)
    for c in cells:
        if c['cell'].get('edge')!='1':continue
        s=c['style'];a=nodes.get(c['cell'].get('source'));b=nodes.get(c['cell'].get('target'))
        if a is None or b is None:raise ValueError(f'{path}: broken edge {c["id"]}')
        def anchor(n,prefix):
            x,y,w,h=bounds(n); dx=w*(float(s.get(prefix+'X',.5))-.5);dy=h*(float(s.get(prefix+'Y',.5))-.5)
            ns=n['style']
            if w>1 and h>1 and ('ellipse' in ns or ns.get('shape')=='doubleEllipse'):
                k=math.hypot(dx/(w/2),dy/(h/2))
                if k:dx/=k;dy/=k
            elif 'rhombus' in ns:
                k=abs(dx/(w/2))+abs(dy/(h/2))
                if k:dx/=k;dy/=k
            return x+w/2+dx,y+h/2+dy
        pts=[anchor(a,'exit')]+[(float(p.get('x')),float(p.get('y'))) for p in c['geometry'].findall('./Array/mxPoint')]+[anchor(b,'entry')]
        markers=''
        for key,attr in [('startArrow','marker-start'),('endArrow','marker-end')]:
            if s.get(key,'none')!='none':markers+=f' {attr}="url(#{s[key]})"'
        dashed=' stroke-dasharray="7 5"' if s.get('dashed')=='1' else ''
        out.append(f'<polyline points="{" ".join(num(x)+","+num(y) for x,y in pts)}" fill="none" stroke="#40536b" stroke-width="1.7"{dashed}{markers}/>')
    for c in nodes.values():
        if not background(c):node(c)
    out.append('</svg>')
    return '\n'.join(out)+'\n', cells

def generate(arch, check):
    cases=[];outputs={};executable=[]
    paths=sorted((arch/'diagrams').glob('*.drawio'))
    if not paths:raise ValueError('No diagrams found')
    for path in paths:
        svg,cells=render(path);outputs[path.with_suffix('.svg')]=svg
        for c in cells:
            m=c['meta']
            if 'testId' in m:
                cases.append((m['testId'],m['requirement'],path.name,c['id'],m['testPrecondition'],m['testAction'],m['testExpected']))
                if 'modelTestKind' in m:
                    kind=m['modelTestKind']
                    if kind not in ['approval','scoring'] or m.get('testExpectedBoolean') not in ['true','false']: raise ValueError('Unsupported typed model test')
                    data=json.loads(m['testInput'])
                    if not isinstance(data,dict): raise ValueError('Model test input must be an object')
                    executable.append((m['testId'],kind,data,m['testExpectedBoolean']))
    if len({c[0] for c in cases})!=len(cases):raise ValueError('Duplicate model test IDs')
    text='# Generated model-based acceptance cases\n\nGenerated from transition annotations in the editable state diagram. Do not edit this file; edit the transition custom properties in diagrams.net, then regenerate.\n\nThese are acceptance specifications. The sibling model.generated.test.mjs contains executable checks generated from typed input/expected-result annotations on the same transitions. Neither artifact proves complete path coverage. See [traceability](../traceability.md).\n\n'
    for ident,req,path,edge,pre,action,expected in sorted(cases):
        text+=f'## {ident} — {req}\n\nModel element: [{path} / {edge}](../diagrams/{path}).\n\n- Given: {pre}\n- When: {action}\n- Then: {expected}\n\n'
    outputs[arch/'generated/acceptance-cases.md']=text
    code = "// Generated from typed state-transition annotations. Do not edit by hand.\nimport test from 'node:test';\nimport assert from 'node:assert/strict';\n"
    if any(c[1]=='approval' for c in executable): code += "import { approvalDecision } from '../../../../scripts/approval-policy.mjs';\n"
    if any(c[1]=='scoring' for c in executable): code += "import { isCorrect } from '../../../../apps/quiz/quiz-core.mjs';\n"
    for ident,kind,data,expected in sorted(executable):
        code += f"\ntest({json.dumps(ident)}, () => {{\n  const input = {json.dumps(data,indent=2)};\n"
        call = 'approvalDecision(input).allowed' if kind=='approval' else 'isCorrect(input.question, input.selected)'
        code += f"  assert.equal({call}, {expected});\n}});\n"
    outputs[arch/'generated/model.generated.test.mjs']=code
    stale=[]
    for p,s in outputs.items():
        if check:
            if not p.exists() or p.read_text(encoding='utf-8')!=s:stale.append(str(p.relative_to(ROOT)))
        else:p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s,encoding='utf-8',newline='\n')
    if stale:raise SystemExit('Stale generated artifacts:\n'+'\n'.join(stale))
    print(f'{"Checked" if check else "Generated"} {len(paths)} SVG previews and {len(cases)} acceptance cases and {len(executable)} executable model tests.')

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check',action='store_true')
    parser.add_argument('--version',choices=['v01','v02'])
    args=parser.parse_args()
    for version in ([args.version] if args.version else ['v01','v02']):
        print(version, end=': ')
        generate(ARCH/version,args.check)

if __name__=='__main__':main()
