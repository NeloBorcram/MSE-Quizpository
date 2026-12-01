// Generated from typed state-transition annotations. Do not edit by hand.
import test from 'node:test';
import assert from 'node:assert/strict';
import { approvalDecision } from '../../../../scripts/approval-policy.mjs';

test("MT-01", () => {
  const input = {
  "repo": "Owner/repo",
  "pull": {
    "state": "open",
    "draft": false,
    "user": {
      "login": "github-actions[bot]"
    },
    "head": {
      "sha": "current",
      "ref": "contribution/issue-12",
      "repo": {
        "full_name": "Owner/repo"
      }
    },
    "base": {
      "ref": "main"
    },
    "changed_files": 2
  },
  "reviews": [
    {
      "user": {
        "login": "Owner"
      },
      "state": "APPROVED",
      "commit_id": "current"
    }
  ],
  "statuses": [
    {
      "context": "catalogue-proposal",
      "state": "success",
      "creator": {
        "login": "github-actions[bot]"
      }
    }
  ],
  "files": [
    {
      "filename": "courses.json"
    },
    {
      "filename": "question-banks/test-course/test.json"
    }
  ]
};
  assert.equal(approvalDecision(input).allowed, true);
});

test("MT-02", () => {
  const input = {
  "repo": "Owner/repo",
  "pull": {
    "state": "open",
    "draft": false,
    "user": {
      "login": "github-actions[bot]"
    },
    "head": {
      "sha": "current",
      "ref": "contribution/issue-12",
      "repo": {
        "full_name": "Owner/repo"
      }
    },
    "base": {
      "ref": "main"
    },
    "changed_files": 2
  },
  "reviews": [],
  "statuses": [
    {
      "context": "catalogue-proposal",
      "state": "success",
      "creator": {
        "login": "github-actions[bot]"
      }
    }
  ],
  "files": [
    {
      "filename": "courses.json"
    },
    {
      "filename": "question-banks/test-course/test.json"
    }
  ]
};
  assert.equal(approvalDecision(input).allowed, false);
});
