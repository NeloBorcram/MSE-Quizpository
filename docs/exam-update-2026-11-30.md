# Authentic exam update and generated-question comparison

Reviewed 2026-11-30. Previous active bank: 61 verified + 125 generated = 186. Updated: **80 verified + 114 generated = 194**. All original 61 verified entries remain unchanged.

## Evidence and answer-key limits

All 20 question occurrences were received, representing 19 unique questions. The security scenario appears in A and B with shuffled options. Set B was visually checked in SWE-Exam_theory.pdf (two pages); Set A was supplied as a user-attested transcription, without its original screenshots in this update. No official grading keys were supplied. Student selections and total scores were not used to derive correctness.

All 76 unique options were independently reassessed against lecture definitions and the stated scenario. Non-exclusive or absolute wording is qualified in answerNote. **B03 remains a qualified A/B/C recommendation**, not an official or fully lecture-confirmed key: the six lecture PDFs support trunk-based integration and small commits, but contain no explicit rebasing statement. The supplementary [Pro Git discussion](https://git-scm.com/book/en/v2/Git-Branching-Rebasing) supports the distinction between private work and shared-history rewriting. An official key is still needed to settle intended grading of A.

B08 is mapped to Chapter 5, where the actual AI/design material is located, correcting the tentative Chapter 6 label. Purity/SRP is directly supported by Chapter 3 PDF page 30. B09 and B10 are supported by Chapter 4 pages 22 and 30. The remaining six-lecture inventory was available; Martin_StabilityAndDependency.pdf was located but was not required for these specific answers. A Code Red source was not located under the supplied course/Downloads paths.

Each new question has an explanation, all-option review, a literal lecture excerpt, a scenario-specific Learn the concept recap and precise PDF/printed-slide references. Extra logging and supplementary Git sources are recorded separately and displayed by the app. No full lecture PDF, student identity or exam score is published.

## Source map

| Item | Canonical ID | PDF pages | Printed slides | Key |
| --- | --- | --- | --- | --- |
| A01 | SWE-EXAM-20261130-A01 | Chapter 2: 29 | 27 | A |
| A02 | SWE-EXAM-20261130-A02 | Chapter 3: 53, 56 | 52, 55 | A, B |
| A03 | SWE-EXAM-20261130-A03 | Chapter 3: 30 | 29 | C, D |
| A04 | SWE-EXAM-20261130-A04 | Chapter 3: 40, 42 | 39, 41 | D |
| A05 | SWE-EXAM-20261130-A05 | Chapter 4: 57, 76, 77 | 56, 75, 76 | C |
| A06 | SWE-EXAM-20261130-A06 | Chapter 1: 11 | 9 | A, B |
| A07 | SWE-EXAM-20261130-A07 | Chapter 5: 8, 16, 18 | 6, 14, 16 | A |
| A08 | SWE-EXAM-20261130-A08 | Chapter 5: 4, 5, 15 | 2, 3, 13 | B, D |
| A09 | SWE-EXAM-20261130-A09 | Chapter 2: 47, 48, 49 | 44, 45, 46 | D |
| A10 | SWE-EXAM-20261130-A10 | Chapter 4: 12, 14 | 11, 13 | A |
| B01 | SWE-EXAM-20261130-B01 | Chapter 3: 9 | 8 | A |
| B02 | SWE-EXAM-20261130-B02 | Chapter 2: 36 | 34 | A |
| B03 | SWE-EXAM-20261130-B03 | Chapter 6: 14, 16, 17 | 11, 13, 14 | A, B, C (qualified) |
| B05 | SWE-EXAM-20261130-B05 | Chapter 1: 47 | 44 | C, D |
| B06 | SWE-EXAM-20261130-B06 | Chapter 2: 11, 13 | 9, 11 | A |
| B07 | SWE-EXAM-20261130-B07 | Chapter 5: 28, 29, 30, 31 | 25, 26, 27, 28 | C |
| B08 | SWE-EXAM-20261130-B08 | Chapter 5: 54, 59, 61, 81 | 49, 54, 56, 76 | C |
| B09 | SWE-EXAM-20261130-B09 | Chapter 4: 22 | 21 | A |
| B10 | SWE-EXAM-20261130-B10 | Chapter 4: 30 | 29 | A |

## Replaced generated questions: detailed comparison

Eleven generated questions are retired from active study, with full original content in question-banks/advanced-software-engineering/archive/generated_replaced_by_exam_2026-11-30.json. Topic overlap alone was insufficient for removal; these items shared the assessable objective or had their small additional details retained elsewhere. New exam wording and options are preserved. No generated ID has been reassigned to a different question.

### SWE-GEN-C01-Q008 → SWE-EXAM-20261130-B05

**Generated:** Which practices support Software Craftsmanship?

- A: Avoiding automated checks
- B: Test-driven development
- C: Pair programming
- D: Continuous refactoring

Generated key: B, C, D.

**Authentic:** Which craftsmanship practices reinforce long-term software quality?

- A: Prioritizing speed over clarity
- B: Avoiding code reviews
- C: Test-Driven Development (TDD)
- D: Continuous integration with automated checks

Recommended authentic key: C, D.

**Difference / retirement reason:** Same craftsmanship-practice identification objective; pairing/refactoring details remain in the new recap and distinct active questions.

### SWE-GEN-C02-Q003 → SWE-EXAM-20261130-B06

**Generated:** Why can a database adapter be replaced without changing domain logic?

- A: The domain directly calls database drivers
- B: Every layer shares one concrete class
- C: The domain communicates through ports
- D: Adapters contain all domain rules

Generated key: C.

**Authentic:** You must replace a legacy SOAP service without touching core business logic. Which architecture supports this best?

- A: Hexagonal Architecture
- B: Layered Architecture
- C: CQRS
- D: Monolithic Architecture

Recommended authentic key: A.

**Difference / retirement reason:** Same replaceable-infrastructure/ports-and-adapters objective, with SOAP replacing the generated database example.

### SWE-GEN-C02-Q006 → SWE-EXAM-20261130-A01

**Generated:** How does a Saga handle a business transaction across services?

- A: One mandatory global ACID lock
- B: Local transactions with compensating actions
- C: A shared UI event handler
- D: One database transaction across all services

Generated key: B.

**Authentic:** A distributed workflow fails halfway. Which Saga mechanism restores consistency?

- A: Compensating actions
- B: Global ACID rollback
- C: Cache invalidation
- D: UI refresh

Recommended authentic key: A.

**Difference / retirement reason:** Same Saga compensation objective; genuine question supplies a failure scenario.

### SWE-GEN-C02-Q008 → SWE-EXAM-20261130-B02

**Generated:** Which responsibilities belong to an aggregate root?

- A: Formatting browser pages
- B: Sharing all service databases
- C: Enforcing aggregate invariants
- D: Controlling entry to aggregate modifications

Generated key: C, D.

**Authentic:** A domain operation must enforce invariants across multiple entities. What should encapsulate them?

- A: Aggregate root
- B: Repository
- C: Adapter
- D: Value objects

Recommended authentic key: A.

**Difference / retirement reason:** Same aggregate-root/invariant/controlled-entry objective.

### SWE-GEN-C02-Q011 → SWE-EXAM-20261130-A09

**Generated:** Which injection style best makes a required dependency explicit at construction?

- A: Field injection
- B: A global registry lookup
- C: Constructor injection
- D: An optional setter called later

Generated key: C.

**Authentic:** A team wants to swap Stripe → PayPal without touching business logic. Which DI type ensures required, immutable dependencies?

- A: Reflection injection
- B: Setter injection
- C: Field injection
- D: Constructor injection

Recommended authentic key: D.

**Difference / retirement reason:** Same identification of constructor injection for required dependencies.

### SWE-GEN-C04-Q004 → SWE-EXAM-20261130-A10

**Generated:** Which uses of DI support testability?

- A: Constructing every network client internally
- B: Swapping real dependencies for test doubles
- C: Isolating units from external systems
- D: Hiding dependencies in global state

Generated key: B, C.

**Authentic:** A test suite is slow and brittle because tests depend on real databases. Which practice improves testability?

- A: Dependency injection with test doubles
- B: More global state
- C: Larger integration tests
- D: More comments

Recommended authentic key: A.

**Difference / retirement reason:** Same DI/test-double isolation objective, now posed as a slow database-backed test scenario.

### SWE-GEN-C04-Q007 → SWE-EXAM-20261130-B09

**Generated:** Which weaknesses can surviving mutants indicate?

- A: Missing edge-case coverage
- B: Guaranteed correct implementation
- C: A need to remove assertions
- D: Weak assertions

Generated key: A, D.

**Authentic:** A test suite passes but fails to catch subtle behavioral changes. What does mutation testing reveal?

- A: Weak behavioral guarantees
- B: UI defects
- C: Perfect coverage
- D: Strong assertions

Recommended authentic key: A.

**Difference / retirement reason:** Same inference from surviving behavior-changing mutations to weak assertions or missing cases.

### SWE-GEN-C04-Q028 → SWE-EXAM-20261130-A05

**Generated:** Under which conditions is CDC especially useful?

- A: Multiple consumers depend on a provider
- B: Independent service release cycles
- C: No service interactions exist
- D: APIs evolve rapidly

Generated key: A, B, D.

**Authentic:** A distributed system evolves independently across teams. Which testing strategy ensures safe evolution?

- A: Randomized test data
- B: More end-to-end tests
- C: Consumer-driven contracts
- D: Manual regression testing

Recommended authentic key: C.

**Difference / retirement reason:** Same independent-evolution/CDC suitability objective; multiple-consumer and API-change conditions remain in the new recap and lecture references.

### SWE-GEN-C05-Q006 → SWE-EXAM-20261130-B07

**Generated:** Checkout must switch between interchangeable payment algorithms. Which pattern fits?

- A: Singleton
- B: Observer
- C: Strategy
- D: Facade

Generated key: C.

**Authentic:** A system needs interchangeable algorithms that vary at runtime. Which pattern applies?

- A: Proxy
- B: Composite
- C: Strategy
- D: Singleton

Recommended authentic key: C.

**Difference / retirement reason:** Same Strategy selection objective; genuine item is more abstract than the generated checkout scenario.

### SWE-GEN-C05-Q015 → SWE-EXAM-20261130-A07

**Generated:** Which UML diagram emphasizes modules, interfaces, and dependencies?

- A: A sequence diagram's message timeline
- B: A component diagram
- C: A unit-test result list
- D: A source-code formatter

Generated key: B.

**Authentic:** A team wants to model high-level building blocks and their dependencies. Which UML diagram applies?

- A: Component diagram
- B: Sequence diagram
- C: State diagram
- D: Activity diagram

Recommended authentic key: A.

**Difference / retirement reason:** Same identification of a component diagram from modules and dependencies.

### SWE-GEN-C06-Q003 → SWE-EXAM-20261130-B03

**Generated:** Which practices support trunk-based development?

- A: Long-lived isolated feature branches
- B: Small, frequent integration
- C: Feature flags for unfinished features
- D: Deferring integration until release week

Generated key: B, C.

**Authentic:** Multiple teams contribute to the same service. Merge conflicts and integration failures are increasing. Which Git practices reduce friction?

- A: Frequent rebasing
- B: Trunk-based development
- C: Small, intention-revealing commits
- D: Long-lived feature branches

Recommended authentic key: A, B, C (qualified; see B03).

**Difference / retirement reason:** Overlapping trunk-based integration practices; feature-flag detail remains in the new recap and C06-Q026. Dedicated commit hygiene and branching comparisons remain active.

## Related generated questions retained

| Authentic topic | Retained generated items | Distinct content |
| --- | --- | --- |
| Saga recovery | C02-Q016 | Orchestration versus choreography, not failure compensation. |
| Distributed observability | C03-Q014–Q017; C06-Q019 | Pillars, metric types, spans/context/sampling, structured logs and correlation fields. |
| Purity/SRP | C03-Q001–Q004 | DRY, KISS/YAGNI, cohesive reason to change and substitutability. |
| Security analysis | C03-Q011–Q013 | Quality gates, formatter roles and tool-to-purpose matching. |
| CDC suitability | C04-Q014–Q022, Q024–Q025, Q029 | Contract ownership, types, workflow, broker, coordination and CI. |
| Coupling/cohesion/evolution | C01-Q001, Q004–Q005, Q014 | Modularity, information hiding, debt and interface properties. |
| Constructor injection | C02-Q010, Q012–Q014 | DIP, setters, fields and dependency lookup trade-offs. |
| DI/test isolation | C04-Q002–Q003 | Choosing a stub versus fake. |
| Git practices | C06-Q002, Q004–Q005, Q008, Q026 | GitFlow roles, branch-model trade-offs, atomic commit hygiene, CI and runtime flags. |
| Craftsmanship | C01-Q007, Q009, Q015 | Values, mentorship and pragmatic limits. |
| Strategy | C05-Q001–Q005, Q007–Q010 | Other patterns and UML relationships. |
| AI judgment | C05-Q011–Q014, Q016–Q018 | Risks, concrete QA checks, ethics, prompts, documentation, provenance and explainability. |
| Mutation testing | C04-Q005–Q006 | Coverage limits and mutation mechanism, distinct from interpreting weakness. |
| Model drift | C04-Q027 | Broader fairness/robustness dimensions remain independently useful. |

All shorthand IDs above have prefix SWE-GEN-. Existing verified quiz variants were not erased merely for sharing a topic; authentic wording and options remain evidence. No second active copy of A04/B04 exists. The archive is excluded from app defaults and comprehensive union.

## What differs in style?

Overlap was conceptual rather than verbatim. Authentic items often put definitions into short failure/change scenarios (Saga failure, slow database tests, SOAP replacement); the earlier generated questions often asked definitions directly. The genuine Strategy question is more abstract than the generated checkout example, showing real questions are not uniformly longer or harder. Options and correct letters differ substantially: answers must be mapped by meaning, never by letter. This supports studying authentic scenarios first while keeping distinct mechanisms for depth; it does not establish statistical exam difficulty.

The equivalent-mutant qualification for B09 is supported by [Stryker’s primary documentation](https://stryker-mutator.io/docs/mutation-testing-elements/equivalent-mutants/) and is labeled supplementary technical context alongside the lecture reference.
