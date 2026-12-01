# USAT learning and question-order changes

The USAT practice bank has 71 generated questions. All 67 pre-existing question IDs, stems, options, keys and provenance are preserved. Their concept recaps now explain the underlying concepts in more detail. Four new application items use permanent IDs Q068–Q071. The comprehensive catalogue is the exact current source-bank union.

Private source material and the detailed source-review inventory are excluded from this repository. Local checks verified excerpt matches and source-page bounds; those checks require the private inputs and are not reproducible from the public repository alone.

Question order is configurable in both learning and exam modes:

- `random`: shuffle the complete eligible pool.
- `chapters`: ordered courses/chapters with shuffled questions inside each chapter; fresh learning default.
- `ordered`: ordered courses/chapters with source order inside each chapter.

Exam defaults to `random`. A shared link without `order` continues to use `random`, including learning auto-start links. Ordered rounds apply the question limit after ordering. Answer options remain independently shuffled. Progress identity and local storage format are unchanged.

The question header shows the chapter title rather than arbitrary topic text, which could reveal an answer before checking. Hints and concept recaps remain withheld during an unsubmitted exam.

Validation: 60 app tests and two generated architecture tests passed; the static build contains 265 questions across two courses. Browser smoke checks covered learning, sourced recaps after checking, and exam withholding. Architecture diagrams and previews were updated and checked.
