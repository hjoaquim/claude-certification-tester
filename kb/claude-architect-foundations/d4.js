KB.add("claude-architect-foundations", [
  // ---------------- 4.1 Explicit criteria, precision, false positives ----------------
  {
    id: "d4-001",
    domain: "d4",
    task: "4.1",
    scenario: "s5",
    question: "Your review prompt includes the instruction \"check that code comments are accurate.\" Developers report that most comment-related findings are nitpicks about wording, tense, or comments that are merely incomplete, while a few real mismatches get lost in the noise. What change will most improve precision for this category?",
    options: [
      "Add \"be conservative and only flag comments you are highly confident about\" to the instruction",
      "Replace it with an explicit criterion: flag a comment only when its stated behavior contradicts what the code does",
      "Ask Claude to attach a 1-10 confidence score to each comment finding and post only scores of 8 or above",
      "Move the comment check to the end of the prompt so it receives less emphasis than the bug and security checks"
    ],
    answer: [1],
    explanation: "Vague instructions like \"check that comments are accurate\" leave the model to decide what counts as a problem, which produces nitpicks. An explicit categorical criterion (claimed behavior contradicts actual behavior) tells it exactly what to report. General hedges like \"be conservative\" and self-reported confidence filters do not define what qualifies, so they fail to improve precision, and reordering the prompt does not address the missing criterion."
  },
  {
    id: "d4-002",
    domain: "d4",
    task: "4.1",
    scenario: "s5",
    question: "To cut false positives, a teammate appended \"Only report high-confidence findings\" to the automated review prompt. A week later the false positive rate is essentially unchanged. What best explains this result?",
    options: [
      "The instruction must be repeated in both the system prompt and the user message before the model will follow it",
      "The model needs extended thinking enabled before it can apply a confidence threshold to its own findings",
      "The wording does not define which issue types to report or skip; it needs specific categorical criteria",
      "The review is processing too many files at once, so any instruction placed after the diff is being ignored"
    ],
    answer: [2],
    explanation: "General instructions such as \"only report high-confidence findings\" or \"be conservative\" fail to improve precision because the model is often confident about the very findings developers consider noise. What works is defining which categories to report (bugs, security) and which to skip (minor style, local patterns). Repetition, extended thinking, and file volume do not fix the absence of explicit criteria."
  },
  {
    id: "d4-003",
    domain: "d4",
    task: "4.1",
    scenario: "s5",
    question: "Your CI reviewer reports findings in five categories. Security and correctness findings are accurate, but the \"naming and readability\" category has roughly a 60% false positive rate. Developers have started dismissing all review comments without reading them, including valid security findings. What is the best immediate action?",
    options: [
      "Keep all categories enabled but prefix every naming finding with a note saying it is an optional suggestion",
      "Lower the severity of every category by one level so developers feel less pressure to act on each comment",
      "Ask developers to rate each finding so the team can collect data before changing anything in the pipeline",
      "Temporarily disable the naming category while you improve its prompt, keeping the accurate categories on"
    ],
    answer: [3],
    explanation: "High false positive categories undermine trust in the accurate categories, which is exactly what is happening. Temporarily disabling the noisy category restores trust in the valuable findings while you refine that category's criteria. Labeling or downgrading the noise still trains developers to ignore comments, and waiting to collect ratings leaves real security findings being dismissed in the meantime."
  },
  {
    id: "d4-004",
    domain: "d4",
    task: "4.1",
    scenario: "s5",
    question: "The same kind of issue, an unchecked null dereference on an error path, is labeled \"critical\" in one PR and \"low\" in another. Your prompt defines severities as \"critical: serious problems, high: important problems, medium: moderate problems, low: minor problems.\" How should you achieve consistent severity classification?",
    options: [
      "Define each severity level with explicit criteria and concrete code examples of what belongs there",
      "Reduce the scale to two levels, blocking and non-blocking, so the model has fewer boundaries to get wrong",
      "Have the model assign severity twice in separate calls and keep the higher of the two ratings",
      "Instruct the model to default to \"medium\" whenever it is unsure which severity applies to a finding"
    ],
    answer: [0],
    explanation: "The current definitions are circular and give the model nothing concrete to anchor on, so classification drifts. Explicit criteria with concrete code examples for each severity level produce consistent results. Collapsing the scale, taking the maximum of two runs, or defaulting to medium hide the inconsistency rather than resolving its cause."
  },
  {
    id: "d4-005",
    domain: "d4",
    task: "4.1",
    scenario: "s5",
    question: "Your PR review bot produces too many low-value comments, and developers are losing trust in it. Which TWO changes are most likely to improve precision? (Select 2)",
    options: [
      "State explicitly which issue types to report (bugs, security flaws) and which to skip (minor style, patterns consistent with local conventions)",
      "Add \"be conservative; when in doubt, do not comment\" to the top of the review prompt",
      "Temporarily turn off the categories with the highest false positive rates while their prompts are being improved",
      "Run three reviews of the full PR and post only findings that appear in at least two of the runs",
      "Have the model self-report confidence and discard every finding below a fixed threshold without calibration"
    ],
    answer: [0, 2],
    explanation: "Explicit report/skip criteria directly define what is worth flagging, and temporarily disabling high false positive categories restores trust while those prompts are fixed. A generic \"be conservative\" instruction does not improve precision measurably. Consensus voting suppresses real bugs that are caught intermittently, and uncalibrated self-reported confidence is a poor filter."
  },
  {
    id: "d4-006",
    domain: "d4",
    task: "4.1",
    scenario: "s1",
    question: "You run an automated QA pass over completed support conversations with the prompt \"flag conversations where the agent handled the customer poorly.\" It flags about 40% of conversations, mostly for tone preferences, and supervisors have stopped reading the reports. What is the most effective fix?",
    options: [
      "Raise the bar by instructing the QA prompt to flag only conversations it considers clearly and seriously poor",
      "Add a sentiment score to each transcript and flag only conversations where the customer's sentiment ended negative",
      "Replace it with specific criteria, such as a quoted refund amount that differs from process_refund, or an unhonored human request",
      "Sample 10% of flagged conversations at random each week so supervisors only have to read a manageable number of reports"
    ],
    answer: [2],
    explanation: "\"Handled poorly\" is vague, so the model applies its own broad interpretation and flags tone preferences. Specific, observable criteria tied to real failures make the flags precise and actionable. A \"clearly and seriously\" qualifier is still vague, sentiment does not correlate with handling errors, and sampling just hides the noise instead of fixing it."
  },
  {
    id: "d4-007",
    domain: "d4",
    task: "4.1",
    scenario: "s3",
    question: "The document analysis subagent is instructed to \"flag sources that seem unreliable.\" Across runs it flags the same peer-reviewed paper inconsistently and sometimes flags reputable industry reports simply for being long. How should you improve this instruction?",
    options: [
      "Ask the subagent to rate each source's reliability from 1 to 10 and let the synthesis agent decide what to do with the score",
      "Define explicit reliability criteria, such as missing publication date, no stated methodology, or claims cited only secondhand",
      "Tell the subagent to be skeptical and to err on the side of flagging when it has any doubt about a source",
      "Move reliability checking to the synthesis agent, which sees all sources side by side and can compare them against each other"
    ],
    answer: [1],
    explanation: "Inconsistent flags come from an undefined standard of \"unreliable.\" Explicit, checkable criteria give the subagent a consistent basis for each judgment. An unanchored 1-10 rating just relocates the vagueness, \"be skeptical\" increases false positives, and moving the check elsewhere does not supply the missing definition."
  },
  {
    id: "d4-008",
    domain: "d4",
    task: "4.1",
    scenario: "s2",
    question: "Your team's project /review slash command tells Claude to \"review the changes and point out anything that could be improved.\" Output is dominated by formatting nitpicks that your linter already enforces and suggestions that contradict patterns used throughout the codebase. What change to the command's prompt is most appropriate?",
    options: [
      "Add \"focus on the most important issues and keep the review short\" to the end of the command",
      "Limit the review to the five files with the largest diffs so that comments stay focused on the most substantial changes",
      "Ask Claude to list every possible improvement but sort them by its own estimate of importance",
      "Specify what to report (logic bugs, security issues) and what to skip (linter-enforced formatting, existing local patterns)"
    ],
    answer: [3],
    explanation: "The command's vague goal invites everything, including issues the linter covers and deviations from intentional local conventions. Explicit report and skip criteria cut that noise directly. \"Focus on the most important issues\" is still vague, limiting files misses real bugs elsewhere, and sorting a noisy list keeps the noise."
  },
  {
    id: "d4-009",
    domain: "d4",
    task: "4.1",
    scenario: "s5",
    question: "A team lead argues that the CI reviewer should keep every finding category enabled, even the noisy ones, because \"more coverage is better and developers can just ignore what they don't need.\" What is the strongest counterargument?",
    options: [
      "Noisy categories waste tokens and make each review run more expensive than necessary",
      "Extra categories make the review output longer than the PR comment size limits allow",
      "High false positive categories erode developer trust, causing accurate findings in other categories to be dismissed too",
      "Each additional category measurably lowers the model's accuracy on every other category it reviews in the same pass"
    ],
    answer: [2],
    explanation: "The real cost of noisy categories is trust: once developers learn that many comments are wrong, they start ignoring all of them, including the accurate security and correctness findings. Token cost and comment length are secondary concerns. The claim that each category mechanically degrades accuracy on all others is not the established reason for removing noisy categories."
  },

  // ---------------- 4.2 Few-shot prompting ----------------
  {
    id: "d4-010",
    domain: "d4",
    task: "4.2",
    scenario: "s5",
    question: "Your review prompt includes a detailed paragraph describing the required finding format: file and line, issue description, severity, and a concrete suggested fix. Output is still inconsistent; some findings omit the fix, others merge several issues into one paragraph. What is the most effective next step?",
    options: [
      "Add a few example findings that demonstrate the exact format: location, issue, severity, and suggested fix",
      "Rewrite the format paragraph in capital letters and repeat it at both the start and end of the prompt",
      "Post-process the output with regular expressions and drop any finding that does not match the expected pattern",
      "Split the review into separate calls for location, issue, severity, and fix, then merge the results afterward"
    ],
    answer: [0],
    explanation: "Few-shot examples are the most effective technique for consistent formatting when detailed instructions alone produce inconsistent results. Shouting or repeating the same instructions rarely changes behavior much. Regex filtering discards real findings, and splitting each field into its own call breaks the connection between an issue and its fix."
  },
  {
    id: "d4-011",
    domain: "d4",
    task: "4.2",
    scenario: "s1",
    question: "Tool descriptions are already detailed, and most requests route correctly. However, ambiguous messages such as \"I never got my refund for the blender\" are inconsistently handled: sometimes the agent calls lookup_order, sometimes get_customer, sometimes escalate_to_human. What is the most effective way to improve handling of these ambiguous cases?",
    options: [
      "Add 20-30 examples covering every common request type so the model has seen each request category at least once",
      "Add 2-4 targeted examples of ambiguous requests showing the chosen action and why it beats the alternatives",
      "Add a rule list to the system prompt that maps specific keywords such as \"refund\" or \"order\" to specific tools",
      "Remove escalate_to_human from the tool list during the first turn so the agent must investigate before escalating"
    ],
    answer: [1],
    explanation: "A small number of targeted few-shot examples for the ambiguous cases, with reasoning for why one action was chosen over alternatives, lets the model generalize that judgment. Large example sets covering easy cases add tokens without addressing the ambiguity. Keyword rules create brittle associations, and hiding escalate_to_human blocks legitimate immediate escalation requests."
  },
  {
    id: "d4-012",
    domain: "d4",
    task: "4.2",
    scenario: "s6",
    question: "You extract product specifications from supplier emails. When suppliers write informal measurements such as \"roughly a foot and a half\" or \"a couple of kilos,\" the model often outputs invented precise values like 45.72 cm or 2.0 kg with no indication they were approximate. What is the most effective improvement?",
    options: [
      "Make the measurement fields required so the model must always commit to a single precise numeric value for each",
      "Add an instruction saying \"never hallucinate measurements\" at the top of the extraction prompt",
      "Add few-shot examples showing informal measurements extracted with an approximation flag and the original text",
      "Lower the temperature so the model produces less creative conversions of informal measurements"
    ],
    answer: [2],
    explanation: "Few-shot examples are effective at reducing hallucination in extraction tasks, including handling informal measurements, because they show the exact treatment you want. Requiring the field increases pressure to fabricate precision. A generic \"never hallucinate\" instruction does not define the desired handling, and temperature does not teach how to represent approximate values."
  },
  {
    id: "d4-013",
    domain: "d4",
    task: "4.2",
    scenario: "s3",
    question: "The document analysis subagent extracts claims with their supporting citations. It performs well on papers with inline numbered citations but frequently returns no citation for papers that use an author-year style with a bibliography at the end. What is the most effective fix?",
    options: [
      "Add few-shot examples showing correct citation extraction from both inline-citation and bibliography-style papers",
      "Make the citation field optional so the subagent stops failing validation on bibliography-style papers",
      "Preprocess every paper to delete the bibliography section so the subagent focuses on the main text",
      "Route bibliography-style papers to the synthesis agent, which can resolve citations from wider context"
    ],
    answer: [0],
    explanation: "Few-shot examples that show correct handling of varied document structures, such as inline citations versus bibliographies, directly teach the subagent how to resolve each format. Making the field optional hides the miss rather than fixing it. Deleting bibliographies removes the very information needed, and the synthesis agent should receive attributed findings rather than raw resolution work."
  },
  {
    id: "d4-014",
    domain: "d4",
    task: "4.2",
    scenario: "s6",
    question: "You extract study details from clinical reports. The \"methodology\" field is filled correctly when a report has a dedicated Methods section, but returns null for about 30% of reports where the methodology is described within the narrative of the introduction or results. What should you do first?",
    options: [
      "Mark the field as required in the schema so the model cannot return null for methodology",
      "Retry each null result up to three times with an instruction to look harder for the methodology",
      "Add a long paragraph to the prompt listing every section heading where a methodology description might appear",
      "Add few-shot examples showing correct methodology extraction from reports where it is embedded in other sections"
    ],
    answer: [3],
    explanation: "The information is present but in an unexpected structure, which is exactly where few-shot examples of correct extraction from varied formats help resolve empty or null results. Forcing the field to be required invites fabrication on reports that truly lack it. Blind retries and heading lists do not show the model how embedded descriptions should be recognized."
  },
  {
    id: "d4-015",
    domain: "d4",
    task: "4.2",
    scenario: "s5",
    question: "Your reviewer repeatedly flags broad exception handlers as \"swallowed errors,\" including top-level request handlers that intentionally catch everything, log with full context, and return a 500 response. You want it to keep catching handlers that genuinely hide failures. What is the best approach?",
    options: [
      "Add a rule telling the reviewer never to flag exception handlers located in files whose names contain handler or middleware",
      "Disable the error-handling category permanently, since these findings are mostly false positives",
      "Add few-shot examples contrasting a top-level catch-and-log handler with one that swallows errors",
      "Instruct the reviewer to flag broad exception handlers only when it is very sure they are a problem"
    ],
    answer: [2],
    explanation: "Few-shot examples that distinguish acceptable patterns from genuine issues reduce false positives while letting the model generalize to new variants of the real problem. A filename rule is brittle and will both miss and misfire. Permanently disabling the category loses valuable findings, and \"very sure\" wording does not define the distinction."
  },
  {
    id: "d4-016",
    domain: "d4",
    task: "4.2",
    scenario: "s5",
    question: "A nightly job asks Claude to identify missing tests for changed code, and the existing test files are included in context. It reliably notices untested functions but misses cases where a function is tested only on its happy path, leaving error branches and boundary conditions untested. What is the most effective improvement?",
    options: [
      "Include a coverage percentage target in the prompt so the model aims for a higher overall line coverage number",
      "Add few-shot examples that identify branch-level coverage gaps inside functions that already have tests",
      "Ask the model to generate tests for every function regardless of whether tests already exist",
      "Instruct the model to treat any function with fewer than five tests as insufficiently covered by the suite"
    ],
    answer: [1],
    explanation: "Few-shot examples are effective for demonstrating ambiguous-case handling such as branch-level coverage gaps, which the model is not recognizing from instructions alone. A coverage target does not show what a branch gap looks like. Generating tests for everything produces duplicates of existing scenarios, and a test-count threshold is a crude proxy unrelated to which branches are covered."
  },
  {
    id: "d4-017",
    domain: "d4",
    task: "4.2",
    scenario: "s4",
    question: "Your codebase exploration agent is inconsistent on borderline requests, for example whether \"where do we configure retries?\" should start with a content search for retry settings or with a file pattern search for config files. You are adding few-shot examples to the system prompt. Which TWO practices will make these examples most effective? (Select 2)",
    options: [
      "Include examples only for clear, unambiguous requests so the model learns the canonical tool usage first",
      "Focus on 2-4 examples that target the borderline requests where the agent is actually inconsistent",
      "Write many examples with near-identical wording so the model learns to match the exact phrasing",
      "Show, in each example, the reasoning for why the chosen action was preferred over the plausible alternative",
      "Provide an exhaustive example for every request phrasing seen in the logs so nothing is left to inference"
    ],
    answer: [1, 3],
    explanation: "Effective few-shot examples are a small, targeted set aimed at the ambiguous cases and show reasoning for why one action was chosen over plausible alternatives, which lets the model generalize to new phrasings. Examples of clear cases do not address the inconsistency. Near-identical or exhaustive examples encourage surface matching and add tokens without teaching transferable judgment."
  },
  {
    id: "d4-018",
    domain: "d4",
    task: "4.2",
    scenario: "s6",
    question: "You extract invoice data from 40 vendors, each with a different layout, and new vendors are onboarded weekly. A teammate proposes writing an explicit prose rule for each vendor's layout. What is the better approach for handling layout variety?",
    options: [
      "Write the per-vendor rules but load only the relevant vendor's rule based on the sender's email domain",
      "Build a separate extraction prompt for each vendor and route every invoice to the matching vendor-specific prompt",
      "Ask vendors to submit invoices in a standard template so the extraction prompt only needs one layout",
      "Add a few examples of structurally different layouts, with reasoning, so the model generalizes to new ones"
    ],
    answer: [3],
    explanation: "Few-shot examples enable the model to generalize judgment to novel patterns rather than matching only pre-specified cases, which is what a weekly stream of new vendors requires. Per-vendor rules or prompts must be written for every newcomer and fail on unseen layouts. Requiring a vendor template shifts the problem to external parties and is rarely enforceable."
  },

  // ---------------- 4.3 Structured output via tool use and JSON schemas ----------------
  {
    id: "d4-019",
    domain: "d4",
    task: "4.3",
    scenario: "s6",
    question: "Your extraction prompt says \"Respond only with a JSON object matching this structure\" and includes an example. About 3% of responses fail to parse because of trailing commas, unescaped quotes, or explanatory text before the JSON. What is the most reliable fix?",
    options: [
      "Add a stronger instruction, such as \"Your entire response must be valid JSON with no other text before or after it\"",
      "Define an extraction tool whose input schema is the target structure, and read data from the tool_use block",
      "Run a JSON repair library on every response and retry only those that still fail after repair",
      "Retry any response that fails to parse with the same prompt and settings until a valid JSON response is produced"
    ],
    answer: [1],
    explanation: "Tool use with a JSON schema is the most reliable way to get schema-compliant structured output and eliminates JSON syntax errors. Stronger instructions still leave a non-zero failure rate. Repair libraries and blind retries treat symptoms, adding cost and latency without removing the root cause."
  },
  {
    id: "d4-020",
    domain: "d4",
    task: "4.3",
    scenario: "s6",
    question: "Your pipeline receives documents of unknown type and defines three extraction tools: extract_invoice, extract_receipt, and extract_contract. With tool_choice set to \"auto\", some responses come back as plain text, such as \"This appears to be a receipt, here are the details...\", which breaks downstream parsing. What configuration fixes this while still letting the model pick the right schema?",
    options: [
      "Set tool_choice to \"any\" so the model must call one of the tools but can choose which",
      "Force tool_choice to extract_invoice, since invoices are the most common document type",
      "Keep \"auto\" and add a system prompt instruction to always use one of the extraction tools",
      "Keep \"auto\" and fall back to parsing the plain-text response with a second extraction call"
    ],
    answer: [0],
    explanation: "tool_choice \"any\" guarantees the model calls a tool, eliminating text responses, while still letting it select the schema that matches the unknown document type. Forcing a specific tool would misclassify receipts and contracts. With \"auto\" the model may still return text despite instructions, and a fallback parse adds complexity instead of preventing the failure."
  },
  {
    id: "d4-021",
    domain: "d4",
    task: "4.3",
    scenario: "s6",
    question: "Your workflow must run extract_metadata on each document before any enrichment tools (lookup_company, classify_industry) are called, because the enrichment steps depend on the extracted identifiers. In testing, the model sometimes calls an enrichment tool first. What is the most reliable way to enforce the ordering?",
    options: [
      "Set tool_choice to \"any\" for the first request so that the model is required to call some extraction-related tool",
      "Add a numbered step list to the system prompt stating that extract_metadata must always be called before any other tool",
      "Force tool_choice to {\"type\": \"tool\", \"name\": \"extract_metadata\"} first, then run enrichment in follow-up turns",
      "Merge extract_metadata and the enrichment tools into one large tool so ordering no longer matters"
    ],
    answer: [2],
    explanation: "Forced tool selection guarantees that the named tool is called, so extract_metadata runs first, and enrichment proceeds in subsequent turns with its output. \"any\" only guarantees that some tool is called, which could be an enrichment tool. Prompt instructions are probabilistic, and merging everything into one tool removes the dependency on extracted identifiers that enrichment needs."
  },
  {
    id: "d4-022",
    domain: "d4",
    task: "4.3",
    scenario: "s6",
    question: "Your invoice schema marks purchase_order_number as a required string. Many small-vendor invoices do not include a PO number, and auditors discovered the extraction is returning plausible-looking but nonexistent PO numbers for them. What schema change best addresses this?",
    options: [
      "Add a regex pattern to the field so only properly formatted PO numbers are accepted",
      "Keep the field required but instruct the model to output the string \"N/A\" whenever no PO number can be found",
      "Move the PO number into a free-text notes field so the schema no longer constrains it",
      "Make purchase_order_number nullable and optional so the model can return null"
    ],
    answer: [3],
    explanation: "When a field is required but the source may not contain the information, the model is pushed to fabricate a value to satisfy the schema. Making it optional and nullable lets the model honestly report absence. A regex pattern still allows well-formatted fabrications, a sentinel string pollutes the field's type, and moving it to free text loses the structure downstream systems need."
  },
  {
    id: "d4-023",
    domain: "d4",
    task: "4.3",
    scenario: "s3",
    question: "Subagent findings include a source_type enum with the values [\"peer_reviewed\", \"preprint\", \"news\", \"government\"]. Sources such as industry white papers and conference talks are being forced into \"news\" or \"preprint\", and the synthesis agent then weights them incorrectly. What is the best schema adjustment?",
    options: [
      "Change source_type to a free-text string so subagents can describe any source accurately in their own words",
      "Add an \"other\" enum value together with a source_type_detail string field describing the actual type",
      "Remove source_type entirely and let the synthesis agent infer the type from the URL",
      "Add every source type you can think of to the enum so no source ever needs to be forced into the wrong value"
    ],
    answer: [1],
    explanation: "An enum with \"other\" plus a detail string keeps categories structured for the common cases while accommodating extensible categories without miscategorization. Free text loses the consistency downstream logic depends on. Removing the field discards useful metadata, and an ever-growing enum still fails on the next unforeseen type."
  },
  {
    id: "d4-024",
    domain: "d4",
    task: "4.3",
    scenario: "s6",
    question: "You classify contract clauses into an enum of categories. Some clauses are genuinely ambiguous between two categories, and legal occasionally encounters clause types not on the list. Which TWO schema design choices best handle these cases? (Select 2)",
    options: [
      "Add an \"unclear\" enum value for clauses that cannot be confidently assigned to one category",
      "Require the model to always pick the closest existing category so every clause has a definitive label",
      "Add an \"other\" enum value paired with a detail string describing the unlisted clause type",
      "Replace the enum with an unconstrained string field so the model can use any label it wants",
      "Create a separate extraction tool for each clause category and let the model call whichever applies"
    ],
    answer: [0, 2],
    explanation: "An \"unclear\" value gives the model an honest option for ambiguous cases, and \"other\" plus a detail field accommodates unforeseen categories while keeping the main enum structured. Forcing the closest category produces confident misclassifications. An unconstrained string loses consistency, and one tool per category multiplies schemas without solving ambiguity."
  },
  {
    id: "d4-025",
    domain: "d4",
    task: "4.3",
    scenario: "s6",
    question: "Your extraction tool defines invoice_date as a string, and the documents contain dates like \"03/04/24\", \"4 March 2024\", and \"2024.03.04\". Extracted values come back in whatever format the source used, which breaks the downstream accounting import. What is the best fix?",
    options: [
      "Add normalization rules to the prompt alongside the schema, e.g. convert to ISO 8601 and how to resolve day/month order",
      "Change invoice_date to an integer field so the model must output a Unix timestamp instead of a formatted string",
      "Leave extraction unchanged and have the accounting team map each format manually during import",
      "Run each extraction twice and keep the date only when both runs return exactly the same string"
    ],
    answer: [0],
    explanation: "Strict schemas define structure, but inconsistent source formatting needs explicit normalization rules in the prompt alongside the schema. Those rules also tell the model how to resolve ambiguous day/month order. Changing the type to an integer does not explain how to interpret ambiguous dates, manual mapping pushes the problem downstream, and run-twice agreement only checks consistency, not correctness."
  },
  {
    id: "d4-026",
    domain: "d4",
    task: "4.3",
    scenario: "s6",
    question: "Your team has moved invoice extraction to tool use with a strict JSON schema. A colleague concludes that downstream validation is no longer needed. Which TWO kinds of errors can still occur and still require validation? (Select 2)",
    options: [
      "Malformed JSON, such as trailing commas or unbalanced braces, in the tool input",
      "Line item amounts that do not sum to the stated invoice total",
      "A string value where the schema specifies a number for unit_price",
      "The shipping address placed in the billing_address field",
      "A tool input that is not valid JSON and cannot be parsed at all"
    ],
    answer: [1, 3],
    explanation: "Strict schemas via tool use eliminate syntax and type errors but do not prevent semantic errors, such as values that do not sum correctly or values placed in the wrong field. Malformed JSON, unparseable input, and type mismatches are what schema-enforced tool use removes. Semantic validation remains necessary."
  },
  {
    id: "d4-027",
    domain: "d4",
    task: "4.3",
    scenario: "s3",
    question: "The web search subagent returns findings through a tool whose schema requires a publication_date string. Reviewers find that for undated blog posts and landing pages, the subagent fills in dates that do not appear anywhere on the page. What is the best fix?",
    options: [
      "Instruct the subagent to estimate the date from context clues on the page and to note that the value is an estimate",
      "Drop any source that lacks a visible date before it reaches the synthesis agent",
      "Make publication_date nullable so undated sources can be reported honestly without a fabricated date",
      "Have the synthesis agent look up each source again to confirm the date before using it"
    ],
    answer: [2],
    explanation: "A required field on information the source may not contain pushes the model to fabricate a value. A nullable field lets it report absence honestly, and downstream agents can treat undated sources accordingly. Asking for estimates still produces invented dates, discarding undated sources loses potentially useful evidence, and re-checking in synthesis adds round trips without fixing the schema."
  },
  {
    id: "d4-028",
    domain: "d4",
    task: "4.3",
    scenario: "s1",
    question: "When the agent decides to escalate, it must produce a handoff summary for the human agent using a create_handoff_summary tool (customer ID, root cause, refund amount, recommended action). Sometimes it writes the summary as prose instead, or calls lookup_order again. At the point the escalation decision is made, how should you configure the request that produces the summary?",
    options: [
      "Set tool_choice to \"any\" so the model must call a tool rather than return prose",
      "Keep tool_choice \"auto\" and add an instruction that summaries must always use the tool",
      "Remove all other tools from the agent permanently so only create_handoff_summary is available",
      "Force tool_choice to {\"type\": \"tool\", \"name\": \"create_handoff_summary\"}"
    ],
    answer: [3],
    explanation: "Forcing the specific tool guarantees a structured handoff summary at that step. \"any\" prevents prose but still allows the model to call lookup_order or another tool. \"auto\" with an instruction remains probabilistic, and permanently removing tools would break the rest of the agent's workflow."
  },
  {
    id: "d4-029",
    domain: "d4",
    task: "4.3",
    scenario: "s4",
    question: "Your productivity tool asks Claude to describe a legacy module's public API by calling a record_api_surface tool with a JSON schema. The calling code reads the first content block's text and fails because it is empty or missing. How should the code obtain the structured data?",
    options: [
      "Read the tool_use block's input field, which already holds the schema-shaped data",
      "Send a follow-up request asking Claude to repeat the tool arguments as plain JSON text",
      "Set stop_reason to \"end_turn\" in the request so the model returns the data as text",
      "Concatenate the text of all content blocks in the response and parse the first JSON object found in that text"
    ],
    answer: [0],
    explanation: "When Claude calls a tool, the structured arguments arrive in a tool_use content block, and its input field holds the data matching the schema. Asking for a plain-text repeat reintroduces syntax risk and extra calls. stop_reason is a response field, not a request setting, and scraping text blocks for JSON defeats the purpose of tool use."
  },

  // ---------------- 4.4 Validation, retry, and feedback loops ----------------
  {
    id: "d4-030",
    domain: "d4",
    task: "4.4",
    scenario: "s6",
    question: "Pydantic validation rejects about 5% of extractions, for example \"due_date must be on or after issue_date\" or \"currency must be a 3-letter ISO code.\" Your current retry logic resends the original prompt unchanged, and most retries fail the same way. How should you redesign the retry?",
    options: [
      "Retry with a higher temperature so the model is more likely to produce a different and hopefully valid answer",
      "Send a follow-up with the original document, the failed extraction, and the specific validation errors",
      "Retry with a shorter prompt that removes the few-shot examples, so the model can focus only on the schema",
      "Skip retries and send every failed extraction directly to a human reviewer"
    ],
    answer: [1],
    explanation: "Retry-with-error-feedback works because the model sees exactly what was wrong and can correct it against the source document. Resending the same prompt, or adding randomness, gives the model no new information. Routing every failure to humans wastes reviewer capacity on errors the model could fix itself."
  },
  {
    id: "d4-031",
    domain: "d4",
    task: "4.4",
    scenario: "s6",
    question: "Validation flags contract_end_date as missing on many service agreements. Inspection shows these contracts say \"the term shall be as specified in the Master Services Agreement,\" which is a separate document not provided to the pipeline. Your retry loop attempts each one three times. What should you change?",
    options: [
      "Increase the retry limit to five attempts and include the specific validation error message in each retry prompt",
      "Add few-shot examples showing how to infer typical contract lengths from similar agreements in the same dataset",
      "Stop retrying when the information is absent from the document; return null and flag it for review or retrieval",
      "Make contract_end_date required so the model cannot leave it empty on these agreements"
    ],
    answer: [2],
    explanation: "Retries are ineffective when the required information simply is not in the provided document, so attempts only waste cost and invite fabrication. The right design detects this case, records null, and routes it to review or to obtaining the referenced agreement. More retries, inference examples, or a required field all push the model toward inventing a date."
  },
  {
    id: "d4-032",
    domain: "d4",
    task: "4.4",
    scenario: "s6",
    question: "You are classifying validation failures to decide which ones should go into a retry-with-error-feedback loop. Which TWO failures are most likely to be fixed by a retry? (Select 2)",
    options: [
      "The tax ID field is null because the invoice never states a tax ID",
      "The delivery date was output as \"March 3rd\" instead of the required YYYY-MM-DD format",
      "The signatory's title is missing because it appears only in an appendix that was not supplied",
      "Line items were placed inside the notes field instead of the line_items array",
      "The total is missing because the last page of the scanned document was cut off"
    ],
    answer: [1, 3],
    explanation: "Format mismatches and structural output errors are what retries with specific error feedback fix well, because the information is present and only its representation is wrong. Information that is absent from the source, whether never stated, in an unsupplied appendix, or on a missing page, cannot be recovered by retrying, and retries only invite fabrication."
  },
  {
    id: "d4-033",
    domain: "d4",
    task: "4.4",
    scenario: "s6",
    question: "Some extracted invoices have line items that do not add up to the total. Sometimes the extraction misread a number; other times the source invoice itself contains an arithmetic error. You want the pipeline to detect these cases and tell them apart. What schema design best supports this?",
    options: [
      "Extract only the line items and compute the total in code, ignoring whatever total happens to be printed on the invoice",
      "Extract only the stated total, since it is the value the vendor will actually bill",
      "Instruct the model to adjust line item values until they sum to the stated total",
      "Extract a calculated_total from the line items and the stated_total from the document, and flag any mismatch"
    ],
    answer: [3],
    explanation: "Capturing both calculated_total and stated_total creates a self-correction check: a mismatch can trigger a retry if it is an extraction error, or be flagged when the source itself is inconsistent. Ignoring either value hides real discrepancies. Telling the model to force the numbers to match encourages altering data to look consistent."
  },
  {
    id: "d4-034",
    domain: "d4",
    task: "4.4",
    scenario: "s6",
    question: "Some lease agreements state one effective date on the cover page and a different one in the signature block. Currently the extraction silently picks one, and downstream teams have acted on the wrong date. How should you design the output to handle this?",
    options: [
      "Instruct the model to always prefer the date from the signature block, since that one is the legally binding date",
      "Add a conflict_detected boolean and capture both dates with their locations for downstream resolution",
      "Run the extraction twice and keep whichever date appears in both runs",
      "Reject any document with conflicting dates and exclude it from the dataset so only clean records reach analysis"
    ],
    answer: [1],
    explanation: "A conflict_detected flag with both values preserved makes inconsistent source data visible so it can be routed for resolution instead of silently guessed. A fixed preference rule encodes a legal judgment the pipeline should not make blindly. Agreement across two runs does not resolve a genuine conflict in the source, and rejecting the documents discards them without resolution."
  },
  {
    id: "d4-035",
    domain: "d4",
    task: "4.4",
    scenario: "s5",
    question: "Developers dismiss about 35% of automated review findings, but the team cannot tell which kinds of code trigger the dismissed findings, so prompt improvements are guesswork. What should you add to the structured findings to enable systematic analysis?",
    options: [
      "A detected_pattern field naming the code construct that triggered each finding, to group dismissals",
      "A free-text reasoning field where the model explains in detail why it decided to raise each individual finding",
      "A confidence field so findings below a fixed threshold can be removed automatically",
      "A reviewer_name field so you can track which developers dismiss findings most often"
    ],
    answer: [0],
    explanation: "Adding a detected_pattern field lets you aggregate dismissals by the code construct that triggered them and find systematic false positive patterns to fix in the prompt. Free-text reasoning is hard to aggregate. A confidence cutoff hides findings without explaining them, and tracking individual developers measures people rather than the prompt's weaknesses."
  },
  {
    id: "d4-036",
    domain: "d4",
    task: "4.4",
    scenario: "s6",
    question: "After switching to tool use with a JSON schema, JSON parse failures dropped to zero, but your Pydantic layer still rejects 4% of extractions: start_date after end_date, and percentages in an allocation table that sum to 112%. How should you characterize and handle these failures?",
    options: [
      "They are schema syntax errors; tighten the JSON schema with stricter field types until these errors disappear",
      "They indicate tool use is not working; return to prompt-based JSON output with a validation step",
      "They are semantic errors schemas cannot prevent; validate and retry with the specific errors",
      "They are model hallucinations; add an instruction telling the model to double-check its numbers"
    ],
    answer: [2],
    explanation: "Tool use eliminates syntax errors, but semantic errors, where values are well-typed yet inconsistent, still require validation. Feeding the specific error back on retry lets the model correct them. Stricter types cannot express cross-field relationships like date ordering or sums. Abandoning tool use would bring syntax errors back, and a generic double-check instruction is weaker than targeted error feedback."
  },
  {
    id: "d4-037",
    domain: "d4",
    task: "4.4",
    scenario: "s3",
    question: "The document analysis subagent's output is validated before being passed to synthesis. Failures include citations missing a page number that is present in the PDF, and a required sample_size for studies that genuinely never report one. The current loop retries every failure five times. What is the best redesign?",
    options: [
      "Retry page-number failures with the error and document; make sample_size nullable and stop retrying when absent",
      "Retry all failures with the specific validation error, and raise the limit to ten attempts for any required fields",
      "Remove both fields from validation entirely so the subagent's output always passes straight through to synthesis",
      "Send all failures to the coordinator so it can re-run the subagent with a different model"
    ],
    answer: [0],
    explanation: "Missing page numbers that exist in the source are correctable with targeted error feedback, while a sample size that the study never reports cannot be produced by retrying. The schema should allow null for it to prevent fabrication. Raising retry limits wastes cost on unrecoverable cases, removing validation lets errors through, and re-running blindly does not address either cause."
  },
  {
    id: "d4-038",
    domain: "d4",
    task: "4.4",
    scenario: "s5",
    question: "After a month of collecting detected_pattern data on dismissed review findings, you see that 60% of dismissals involve \"unused variable\" findings on test fixture parameters required by your test framework's injection mechanism. What is the most appropriate next step?",
    options: [
      "Disable all unused-variable findings across the entire codebase, since they are the main source of developer dismissals",
      "Raise the confidence threshold for posting findings until unused-variable findings stop appearing in reviews entirely",
      "Ask developers to add an ignore comment to each fixture parameter so the reviewer skips them",
      "Add a criterion to skip framework-injected fixture parameters, with an example contrasting a truly unused variable"
    ],
    answer: [3],
    explanation: "The detected_pattern data pinpoints a specific false positive pattern, so the targeted fix is an explicit skip criterion with a contrasting example. That removes the noise while preserving genuine unused-variable findings. Disabling the whole category loses real issues, a confidence threshold does not define the pattern, and ignore comments push the burden onto developers."
  },

  // ---------------- 4.5 Batch processing ----------------
  {
    id: "d4-039",
    domain: "d4",
    task: "4.5",
    scenario: "s5",
    question: "Your team wants to reduce API costs for automated analysis. Currently, real-time Claude calls power two workflows: (1) a blocking pre-merge check that must complete before developers can merge, and (2) a technical debt report generated overnight for review the next morning. Your manager proposes switching both to the Message Batches API for its 50% cost savings. How should you evaluate this proposal?",
    options: [
      "Use batch processing for the technical debt reports only; keep real-time calls for pre-merge checks.",
      "Switch both workflows to batch processing with status polling to check for completion.",
      "Keep real-time calls for both workflows to avoid batch result ordering issues.",
      "Switch both to batch processing with a timeout fallback to real-time if batches take too long."
    ],
    answer: [0],
    explanation: "The Message Batches API offers 50% cost savings but has processing times of up to 24 hours with no guaranteed latency SLA, which makes it unsuitable for blocking pre-merge checks where developers wait for results but ideal for overnight jobs like technical debt reports. Switching both with polling relies on batches often finishing quickly, which is not acceptable for blocking workflows. Keeping both real-time reflects a misconception, since batch results can be correlated using custom_id fields. A timeout fallback adds unnecessary complexity when the simpler solution is matching each API to its appropriate use case."
  },
  {
    id: "d4-040",
    domain: "d4",
    task: "4.5",
    scenario: "s6",
    question: "Documents arrive continuously, and your contract requires extracted data within 30 hours of a document's arrival. You plan to use the Message Batches API, whose processing window can take up to 24 hours. How often should you submit batches?",
    options: [
      "Once per day, so each batch contains a full day of documents and maximizes overall batching efficiency",
      "Every 12 hours, since two submissions per day still leaves the batch half of the SLA",
      "Every 6 hours, since 6 hours of waiting plus 24 hours of processing exactly equals 30 hours",
      "Every 4 hours, so the longest wait plus the 24-hour window stays under 30 hours"
    ],
    answer: [3],
    explanation: "The worst case is a document that arrives just after a submission: it waits a full interval, then up to 24 hours of processing. A 4-hour interval gives at most 28 hours, inside the 30-hour SLA with margin. A 6-hour interval leaves zero margin for any resubmission, while 12-hour or daily submissions exceed the SLA at 36 and 48 hours."
  },
  {
    id: "d4-041",
    domain: "d4",
    task: "4.5",
    scenario: "s4",
    question: "An overnight batch generates docstrings for 3,000 legacy source files. The results show 2,940 succeeded and 60 failed because those files exceeded the context limit. What is the best way to handle the failures?",
    options: [
      "Resubmit the entire batch of 3,000 files so that every docstring is generated consistently within the same run",
      "Find the 60 failures by custom_id and resubmit only those, splitting each oversized file into chunks",
      "Resubmit the 60 failed files unchanged, since batch failures are usually transient",
      "Move the whole job to synchronous API calls so failures can be handled immediately"
    ],
    answer: [1],
    explanation: "custom_id lets you identify exactly which requests failed, and resubmitting only those with an appropriate modification, here chunking the oversized files, fixes the cause without reprocessing successes. Resubmitting everything doubles the cost for no benefit. Resubmitting unchanged will fail again because the size limit is deterministic, and switching the whole job to synchronous calls gives up the batch savings for a latency-tolerant workload."
  },
  {
    id: "d4-042",
    domain: "d4",
    task: "4.5",
    scenario: "s5",
    question: "A nightly job submits one batch request per changed module to generate candidate tests, then posts results to each module owner's dashboard. How should the job reliably match each batch result back to the module it belongs to?",
    options: [
      "Rely on results being returned in the same order as the requests were submitted",
      "Instruct the model to echo the module name at the very start of its response and parse it out afterward",
      "Give each request a unique custom_id, such as the module path, and join on it",
      "Submit each module as its own single-request batch so there is only one result to match"
    ],
    answer: [2],
    explanation: "custom_id exists precisely to correlate batch requests with their responses, regardless of the order results come back in. Result ordering is not something to depend on. Asking the model to echo identifiers is probabilistic and can be wrong, and single-request batches add overhead without any benefit over custom_id."
  },
  {
    id: "d4-043",
    domain: "d4",
    task: "4.5",
    scenario: "s6",
    question: "You want to move a nightly extraction of 20,000 purchase orders to the Message Batches API. The current synchronous flow lets the model call a lookup_vendor tool mid-extraction, receives the result, and then completes the extraction. What must change for the batch version?",
    options: [
      "Nothing; batch requests support the same tool-calling loop as synchronous requests",
      "Increase max_tokens on each batch request so the model can finish both tool calls in one response",
      "Submit two batches, one for lookup_vendor calls and one for extraction, and let the API connect their results",
      "Pre-resolve vendor data into each request, since batches cannot execute tools mid-request and return results"
    ],
    answer: [3],
    explanation: "The Message Batches API does not support multi-turn tool calling within a single request, so the model cannot call lookup_vendor and receive its result mid-request. Pre-fetching vendor data and including it in the prompt makes each request self-contained, and a single extraction tool call can still provide structured output. Raising max_tokens does not create a tool loop, and the API has no mechanism to chain separate batches."
  },
  {
    id: "d4-044",
    domain: "d4",
    task: "4.5",
    scenario: "s6",
    question: "You are about to batch-process 50,000 insurance claim documents with a newly written extraction prompt. Which TWO steps will most improve first-pass success and reduce resubmission costs? (Select 2)",
    options: [
      "Refine the prompt on a representative sample set and check results before submitting the full volume",
      "Submit all 50,000 immediately and refine the prompt based on whatever fails in the first run",
      "Identify documents likely to exceed context limits before submission and chunk them in advance",
      "Submit the same documents twice in separate batches and keep the result from whichever finishes first",
      "Use synchronous calls for the full run, since batches cannot be corrected once submitted"
    ],
    answer: [0, 2],
    explanation: "Refining the prompt on a sample set before processing large volumes maximizes first-pass success, and pre-chunking oversized documents avoids predictable failures that would otherwise need resubmission. Submitting everything first means paying for a full run of an untested prompt. Duplicate batches double the cost, and moving to synchronous calls forfeits the 50% savings for a latency-tolerant job."
  },
  {
    id: "d4-045",
    domain: "d4",
    task: "4.5",
    scenario: "s5",
    question: "Your CI system runs several Claude-powered workflows. Which TWO are good candidates for the Message Batches API? (Select 2)",
    options: [
      "A required status check that blocks merging until Claude's review completes",
      "A nightly job that generates candidate tests for modules with low coverage",
      "A bot that replies to developer questions in PR comment threads within a few minutes",
      "A weekly audit that reviews all dependency manifests and produces a report for the platform team",
      "A pre-push hook that summarizes the changes before the developer's push is accepted"
    ],
    answer: [1, 3],
    explanation: "Batch processing suits non-blocking, latency-tolerant workloads such as nightly test generation and weekly audits, and it gives 50% cost savings. Blocking merge checks, interactive comment replies, and pre-push hooks all have someone waiting on the result, and the batch API's up-to-24-hour window with no latency SLA makes it inappropriate for them."
  },
  {
    id: "d4-046",
    domain: "d4",
    task: "4.5",
    scenario: "s3",
    question: "Your research system has two workloads: (1) users submit a topic and wait in the app for a cited report, and (2) every weekend, the document analysis step pre-processes about 10,000 newly published papers into structured summaries for future research. The second workload is currently run with synchronous calls. What is the best cost optimization?",
    options: [
      "Move the weekend job to the Message Batches API and keep interactive research on synchronous calls",
      "Move both workloads to the Message Batches API and show users a progress bar while their batches are running",
      "Move interactive research to batch during off-peak hours and keep the weekend job synchronous",
      "Keep both synchronous, because batch results cannot be correlated back to individual papers"
    ],
    answer: [0],
    explanation: "The weekend pre-processing job is latency-tolerant and high volume, so the batch API's 50% savings fit well. Interactive research blocks a waiting user and cannot accept a window of up to 24 hours. Batch results can be correlated to individual papers with custom_id, so that objection is a misconception."
  },
  {
    id: "d4-047",
    domain: "d4",
    task: "4.5",
    scenario: "s4",
    question: "Your interactive codebase assistant answers engineers' questions by iteratively calling Read, Grep, and Glob over several turns. To cut costs, someone proposes routing all assistant requests through the Message Batches API. What is the strongest objection?",
    options: [
      "Batch requests cannot include a system prompt, so the assistant would lose all of its instructions and tool guidance",
      "Batches have no latency guarantee and cannot run multi-turn tool calls within a request, which it relies on",
      "Batch results are returned in random order, which would mix up different engineers' answers",
      "The batch API only supports documents, so it cannot process questions about source code"
    ],
    answer: [1],
    explanation: "The assistant is interactive and depends on executing tools mid-request and feeding the results back, and the batch API supports neither a latency SLA nor multi-turn tool calling within a single request. Batch requests do support system prompts and arbitrary text content. Ordering is handled by custom_id, so it is not the real problem."
  },

  // ---------------- 4.6 Multi-instance and multi-pass review ----------------
  {
    id: "d4-048",
    domain: "d4",
    task: "4.6",
    scenario: "s5",
    question: "A pull request modifies 14 files across the stock tracking module. Your single-pass review analyzing all files together produces inconsistent results: detailed feedback for some files but superficial comments for others, obvious bugs missed, and contradictory feedback, flagging a pattern as problematic in one file while approving identical code elsewhere in the same PR. How should you restructure the review?",
    options: [
      "Require developers to split large PRs into smaller submissions of 3-4 files before the automated review runs.",
      "Switch to a higher-tier model with a larger context window to give all 14 files adequate attention in one pass.",
      "Split into focused passes: analyze each file individually for local issues, then run a separate integration-focused pass examining cross-file data flow.",
      "Run three independent review passes on the full PR and only flag issues that appear in at least two of the three runs."
    ],
    answer: [2],
    explanation: "Splitting reviews into focused passes directly addresses the root cause, attention dilution when processing many files at once. File-by-file analysis ensures consistent depth, while a separate integration pass catches cross-file issues. Requiring smaller PRs shifts the burden to developers without improving the system, and a larger context window does not solve attention quality. Consensus across three runs would suppress real bugs that are only caught intermittently."
  },
  {
    id: "d4-049",
    domain: "d4",
    task: "4.6",
    scenario: "s2",
    question: "A developer uses Claude Code to implement a caching layer, then, in the same session, asks Claude to review the changes for bugs. The review finds nothing, but a stale-cache bug is found in QA a week later. What is the most effective change to the workflow?",
    options: [
      "Ask Claude, at the end of the same session, to review the changes again more critically and assume there is a bug",
      "Enable extended thinking in the implementation session so Claude reasons more carefully while writing the code",
      "Add a CLAUDE.md instruction telling Claude to always self-review its code thoroughly before finishing a task",
      "Review the changes in a separate, fresh Claude instance without the implementation session's reasoning"
    ],
    answer: [3],
    explanation: "A model reviewing its own work in the same session retains the reasoning that led to its decisions and is less likely to question them. An independent instance without that context is more effective at catching subtle issues than self-review instructions or extended thinking. Asking for a more critical self-review or adding a CLAUDE.md instruction still leaves the generator's context in place."
  },
  {
    id: "d4-050",
    domain: "d4",
    task: "4.6",
    scenario: "s5",
    question: "Your pipeline has Claude generate a fix for failing tests and then review that fix before opening a PR. Subtle bugs are slipping through, especially in fixes that touch many files. Which TWO changes are most likely to improve detection? (Select 2)",
    options: [
      "Have a separate Claude instance, without the generator's conversation, review the fix",
      "Append \"now carefully review your own fix for bugs\" to the generation conversation",
      "Review each changed file in its own pass for local issues, then run a separate pass for cross-file data flow",
      "Enable extended thinking during generation so the fix is reviewed implicitly as it is written",
      "Run the full-diff review three times and report only issues found by at least two runs"
    ],
    answer: [0, 2],
    explanation: "An independent review instance avoids the self-review bias of a model that retains its own generation reasoning, and per-file passes plus an integration pass prevent attention dilution across many files. Self-review prompts and extended thinking in the generating context are less effective than an independent reviewer. Majority voting suppresses real bugs that are caught only intermittently."
  },
  {
    id: "d4-051",
    domain: "d4",
    task: "4.6",
    scenario: "s5",
    question: "Your reviewer produces about 40 findings per day, and the two senior engineers who triage them cannot keep up. You want to route their limited attention to the findings most likely to need human judgment. What review design best supports this?",
    options: [
      "Post only the first ten findings each day, ordered by file path, and drop the remainder",
      "Add a verification pass where the model reports confidence per finding, with thresholds calibrated on labeled past findings",
      "Ask the model to mark each finding as \"needs human\" or \"auto-post\" based on its own judgment, with no further checks applied",
      "Route findings to engineers by severity alone, sending every high-severity finding to humans first"
    ],
    answer: [1],
    explanation: "A verification pass where the model self-reports confidence alongside each finding enables calibrated routing, and calibrating thresholds against labeled past findings makes those scores trustworthy enough to act on. Arbitrary truncation discards findings at random. Uncalibrated \"needs human\" labels are unreliable, and severity alone says nothing about which findings are uncertain."
  },
  {
    id: "d4-052",
    domain: "d4",
    task: "4.6",
    scenario: "s5",
    question: "You already run per-file review passes. A recent PR changed a function in pricing.py to return cents instead of dollars, and invoice.py still treats the result as dollars. Both per-file passes reported no issues. What should you add?",
    options: [
      "A separate integration pass examining cross-file data flow, such as how callers use changed interfaces",
      "More detailed per-file instructions telling each pass to consider how other files might use its functions",
      "A rule requiring that any PR touching pricing.py be reviewed by a human instead of by Claude",
      "A larger per-file context that includes the full contents of every other file in the repository"
    ],
    answer: [0],
    explanation: "Per-file passes are good at local issues but cannot see cross-file mismatches like a changed unit contract, which is what the separate integration pass is for. Telling a per-file pass to imagine other files does not give it the information. A human-only rule abandons automation for one file, and loading every file into each pass reintroduces attention dilution."
  },
  {
    id: "d4-053",
    domain: "d4",
    task: "4.6",
    scenario: "s3",
    question: "The synthesis agent drafts a report and then, in the same conversation, is asked to check whether every claim is supported by the cited sources. It almost always confirms the report is fully supported, but spot checks find unsupported claims. What is the most effective improvement?",
    options: [
      "Add more emphatic instructions in the synthesis conversation to be critical when checking its own claims",
      "Have the synthesis agent re-read its report twice before confirming that each claim is supported",
      "Use an independent verifier that receives the report and source excerpts but not the synthesis reasoning",
      "Skip verification and require the synthesis agent to include two citations for every claim instead"
    ],
    answer: [2],
    explanation: "The synthesis agent retains the reasoning that produced its claims, which makes it less likely to question them. An independent instance given only the report and sources checks the claims without that bias. More emphatic self-check instructions or repeated re-reads keep the same context, and requiring two citations does not verify that either citation supports the claim."
  },
  {
    id: "d4-054",
    domain: "d4",
    task: "4.6",
    scenario: "s6",
    question: "For high-value loan documents, you added a second Claude instance that independently checks each extraction against the source document. A colleague argues this is pointless because \"it's the same model, so it will make the same mistakes.\" What is the best response?",
    options: [
      "They are right; a meaningful second check requires a different model provider to avoid the same shared blind spots",
      "The second instance helps only because it uses a higher temperature, which produces different answers",
      "The benefit comes from running twice; any second run, even in the same conversation, is equally effective",
      "The independent instance lacks the extractor's reasoning context, so it is more willing to question its decisions"
    ],
    answer: [3],
    explanation: "Self-review is limited because a model retains reasoning context from generation and is less likely to question its own decisions. A fresh instance without that context reviews the output on its merits, which is why it catches subtle issues even with the same model. A different provider is not required, temperature is not the mechanism, and a second pass in the same conversation keeps the bias."
  },
  {
    id: "d4-055",
    domain: "d4",
    task: "4.6",
    scenario: "s4",
    question: "Your tool reviews a 25-file legacy module. Per-file passes work well, but the cross-file integration pass is given the full contents of all 25 files and produces shallow, inconsistent results. What change would most improve the integration pass?",
    options: [
      "Feed it the per-file passes' structured outputs (interfaces, data flows, local findings) instead of every raw file",
      "Drop the integration pass and add a note to each per-file pass asking it to consider cross-file effects",
      "Run the integration pass three times over all 25 files and keep only the findings that appear in every single run",
      "Replace the integration pass with a human review of any file that imports another file in the module"
    ],
    answer: [0],
    explanation: "Loading all 25 raw files recreates the attention dilution that multi-pass review exists to avoid. Giving the integration pass focused, structured per-file outputs lets it concentrate on cross-file data flow. Per-file passes cannot see other files, consensus filtering suppresses real findings, and human review of every importing file abandons the automation."
  }
]);
