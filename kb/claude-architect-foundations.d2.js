KB.add("claude-architect-foundations", [
  // ---------- Task 2.1: tool interfaces, descriptions, boundaries ----------
  {
    id: "d2-001",
    domain: "d2",
    task: "2.1",
    scenario: "s1",
    question: "Production logs show the agent frequently calls get_customer when users ask about orders (e.g., \"check my order #12345\"), instead of calling lookup_order. Both tools have minimal descriptions (\"Retrieves customer information\" / \"Retrieves order details\") and accept similar identifier formats. What's the most effective first step to improve tool selection reliability?",
    options: [
      "Add few-shot examples to the system prompt demonstrating correct tool selection patterns, with 5-8 examples showing order-related queries routing to lookup_order.",
      "Expand each tool's description to include input formats it handles, example queries, edge cases, and boundaries explaining when to use it versus similar tools.",
      "Implement a routing layer that parses user input before each turn and pre-selects the appropriate tool based on detected keywords and identifier patterns.",
      "Consolidate both tools into a single lookup_entity tool that accepts any identifier and internally determines which backend to query."
    ],
    answer: [1],
    explanation: "Tool descriptions are the primary mechanism LLMs use for tool selection; minimal descriptions leave the model unable to differentiate similar tools, so expanding them fixes the root cause with a low-effort, high-leverage change. Few-shot examples add token overhead without fixing the underlying descriptions. A keyword routing layer is over-engineered and bypasses the model's language understanding, and consolidating tools is a valid architecture choice but more effort than a first step warrants."
  },
  {
    id: "d2-002",
    domain: "d2",
    task: "2.1",
    scenario: "s3",
    question: "The web search subagent has two tools: analyze_content (\"Analyzes content and extracts key information\") and analyze_document (\"Analyzes a document and extracts key information\"). Logs show it routinely sends fetched web pages to analyze_document, whose output format the synthesis agent does not expect. What is the best fix?",
    options: [
      "Add a system prompt rule telling the subagent to prefer analyze_content whenever the input came from a web search.",
      "Rename analyze_content to extract_web_results with a description specific to web search result pages.",
      "Lower the temperature for the web search subagent so it chooses between the two tools more deterministically.",
      "Have the synthesis agent accept both output formats so the misrouting no longer causes downstream problems."
    ],
    answer: [1],
    explanation: "The near-identical names and descriptions are the root cause of the misrouting, so renaming the tool and giving it a web-specific description removes the functional overlap the model is confused by. A prompt rule patches over the ambiguous interface rather than fixing it and can be overridden by the still-ambiguous descriptions. Temperature does not create the missing distinction, and making synthesis tolerant hides the symptom while the wrong tool keeps running."
  },
  {
    id: "d2-003",
    domain: "d2",
    task: "2.1",
    scenario: "s3",
    question: "The document analysis subagent uses a single generic analyze_document tool for every purpose: pulling statistics, summarizing papers, and checking whether a source supports a claim. Its outputs vary wildly in shape and the synthesis agent often cannot tell which kind of result it received. What design change best addresses this?",
    options: [
      "Add a free-text \"purpose\" parameter to analyze_document so the model can describe what it wants each time it calls the tool.",
      "Keep the single tool but append a long description listing every analysis the tool can perform and the format of each.",
      "Split it into extract_data_points, summarize_content, and verify_claim_against_source with defined contracts.",
      "Post-process every analyze_document result with a classifier that labels which kind of analysis it most likely represents."
    ],
    answer: [2],
    explanation: "Splitting a generic tool into purpose-specific tools with defined input/output contracts makes both selection and downstream consumption predictable. A free-text purpose parameter keeps the output shape undefined, and a longer description of one catch-all tool still produces heterogeneous results. A downstream classifier guesses at structure that should have been guaranteed by the interface in the first place."
  },
  {
    id: "d2-004",
    domain: "d2",
    task: "2.1",
    scenario: "s1",
    question: "After rewriting the tool descriptions, the agent still calls get_customer for questions like \"Why was my account charged twice for order 5521?\" The system prompt contains the line: \"Whenever the customer mentions their account, start by retrieving the account.\" What is the most likely cause and fix?",
    options: [
      "The keyword-based system prompt line overrides the descriptions; reword it so \"account\" no longer maps to one tool.",
      "The lookup_order description is still too short; add several more example queries until it outweighs the system prompt line.",
      "The model is ignoring tool descriptions in general; move all tool guidance out of the descriptions and into the system prompt.",
      "The tools accept overlapping identifiers; add a validation hook that rejects get_customer calls when an order number is present."
    ],
    answer: [0],
    explanation: "System prompt wording can create unintended keyword-to-tool associations that override well-written tool descriptions, so the prompt should be reviewed and the trigger-word instruction rewritten. Piling more examples into the lookup_order description fights the symptom instead of removing the conflicting instruction. Moving all guidance into the system prompt abandons the primary selection mechanism, and a rejection hook blocks calls without fixing why the model chose them."
  },
  {
    id: "d2-005",
    domain: "d2",
    task: "2.1",
    scenario: "s4",
    question: "You are writing the description for a new MCP tool, search_runbooks, that sits alongside an existing search_tickets tool. Which TWO additions would most improve the model's ability to select search_runbooks correctly? (Select 2)",
    options: [
      "The expected input format, with a couple of example queries such as \"restart payment-worker\" or \"rotate staging certs\".",
      "Notes on the internal storage engine and indexing strategy the runbook service uses behind the API.",
      "An explicit boundary statement: use this for operational procedures, use search_tickets for past incident history.",
      "A line in capitals saying \"IMPORTANT: this is the preferred search tool and should be used first\".",
      "The changelog of the runbook service so the model knows which features were added most recently."
    ],
    answer: [0, 2],
    explanation: "Effective descriptions include input formats with example queries and boundary explanations that say when to use the tool versus similar alternatives. Storage internals and changelogs add tokens without helping the model decide when the tool applies. An emphatic \"preferred tool\" line biases selection indiscriminately instead of clarifying purpose, which creates new misrouting toward search_runbooks."
  },
  {
    id: "d2-006",
    domain: "d2",
    task: "2.1",
    scenario: "s6",
    question: "Your extraction system exposes extract_invoice and extract_receipt tools whose descriptions both read \"Extracts fields from a purchase document.\" Supplier invoices that include a paid stamp are often routed to extract_receipt, losing payment-terms fields. What is the most effective first step?",
    options: [
      "Merge the two tools into one extract_purchase_document tool with a document_type parameter and a combined schema.",
      "Add a separate classification model in front of the extractor that decides the document type before Claude sees it.",
      "Rewrite both descriptions with each type's distinguishing features and edge cases, like paid invoices.",
      "Make every field in both schemas optional so that misrouted documents at least produce partially valid output."
    ],
    answer: [2],
    explanation: "Identical descriptions are the root cause, so differentiating each tool's purpose, distinguishing features, and edge cases (like an invoice with a paid stamp) is the proportionate first step. Merging the tools is a legitimate redesign but more effort than needed before descriptions are fixed. A separate classifier adds infrastructure, and loosening the schemas hides the misrouting rather than preventing it."
  },
  {
    id: "d2-007",
    domain: "d2",
    task: "2.1",
    scenario: "s1",
    question: "lookup_order only accepts order IDs in the format ORD-12345, and its description is \"Looks up an order.\" Customers often give only an email address, and the agent passes the email to lookup_order, which fails. Which change best addresses this at the tool interface level?",
    options: [
      "Make lookup_order silently fall back to treating any non-ID input as an email and return the customer's most recent order.",
      "Document the accepted ID format, and say that if only an email is known, get_customer should be called first.",
      "Add a system prompt instruction listing every input format each tool accepts, kept separate from the tool definitions.",
      "Return a generic \"lookup failed\" error so the agent learns over the conversation to stop passing emails to the tool."
    ],
    answer: [1],
    explanation: "Tool descriptions should include input formats and boundaries explaining when to use a different tool, which directly tells the model how to handle the email-only case. Silently guessing the most recent order risks acting on the wrong order. Keeping format details only in the system prompt separates them from the place the model uses for selection, and a generic error gives the agent nothing to recover with."
  },
  {
    id: "d2-008",
    domain: "d2",
    task: "2.1",
    scenario: "s3",
    question: "The web search subagent has search_web (\"Search for any information on any topic\") and search_internal_reports (\"Search the company's internal research reports by title, author, or year\"). Questions about the company's own prior studies keep going to search_web. What is the most likely root cause?",
    options: [
      "The search_internal_reports tool returns results in a format the model finds harder to parse than web results.",
      "The model has a built-in preference for web search tools that cannot be changed through tool descriptions.",
      "The subagent has too few tools, so it falls back to the most general one whenever it is uncertain.",
      "The search_web description claims an unbounded scope that overlaps the internal tool, with no boundary saying when not to use it."
    ],
    answer: [3],
    explanation: "A description claiming \"any information on any topic\" overlaps every other search tool, and without a boundary statement the model has no reason to pick the narrower tool. The fix is to scope search_web's description and state when to use search_internal_reports instead. Result-format difficulty and a fixed built-in preference are not supported by the evidence, and having too few tools is not what causes overlapping descriptions to misroute."
  },
  {
    id: "d2-009",
    domain: "d2",
    task: "2.1",
    scenario: "s4",
    question: "You have rewritten descriptions for three similar code-navigation MCP tools to reduce misrouting. How should you verify that the change actually improved tool selection?",
    options: [
      "Run deliberately ambiguous requests before and after the change and measure which tool is selected for each.",
      "Ask Claude to read the new descriptions and rate how clear it finds each one on a scale from 1 to 10.",
      "Confirm that each description is longer than before and mentions every parameter in the tool's input schema.",
      "Test with clear-cut requests that obviously map to one tool, since those are the cases users submit most often."
    ],
    answer: [0],
    explanation: "Tool selection reliability is best tested empirically with ambiguous requests, where overlapping descriptions actually cause misrouting, comparing selections before and after. Self-rated clarity is not a measurement of selection behavior. Description length is a proxy, not an outcome, and clear-cut requests would pass even with the old descriptions, so they cannot reveal whether the overlap was fixed."
  },
  {
    id: "d2-010",
    domain: "d2",
    task: "2.1",
    scenario: "s5",
    question: "Your CI review agent has two MCP tools: post_comment (\"Posts a comment on the PR\") and post_summary (\"Posts a comment summarizing the review\"). Line-specific findings are frequently posted through post_summary as one large comment, so developers cannot see them inline. What is the best fix?",
    options: [
      "Remove post_summary entirely and have the agent put the overall summary inside the first inline comment it posts.",
      "Rename post_comment to post_inline_finding, described as requiring a file and line for a single finding.",
      "Add a system prompt instruction asking the agent to use post_comment more often than post_summary for most findings.",
      "Post-process the summary comment in the pipeline to split it into inline comments using regular expressions on file names."
    ],
    answer: [1],
    explanation: "The two tools overlap because both are described as posting a comment; renaming and describing the inline tool with its required inputs and specific purpose removes that overlap. Removing the summary tool loses a legitimate capability. A vague \"use it more often\" instruction does not define when each applies, and regex post-processing works around an interface problem with brittle parsing."
  },
  {
    id: "d2-011",
    domain: "d2",
    task: "2.1",
    scenario: "s3",
    question: "The web search subagent uses a single search tool with a mode parameter (\"web\", \"academic\", \"news\") and one shared result schema. The model often leaves mode at its default, so academic questions return blog posts, and citations lack DOIs. Which redesign best fits these symptoms?",
    options: [
      "Make mode a required parameter and add an enum description, keeping the single tool and shared result schema.",
      "Add a post-search filter that discards non-academic results whenever the query contains words like \"study\" or \"paper\".",
      "Split into search_web, search_academic_papers, and search_news, each with its own description and result schema.",
      "Run all three modes for every query and let the synthesis agent decide which results are relevant to the question."
    ],
    answer: [2],
    explanation: "Purpose-specific tools give each source type a clear description for selection and an output contract that can carry source-specific metadata such as DOIs. Making mode required forces a choice but keeps a single schema that cannot represent academic citation data well. Keyword filters are brittle, and running every mode for every query wastes calls and pushes the routing problem downstream."
  },

  // ---------- Task 2.2: structured error responses ----------
  {
    id: "d2-012",
    domain: "d2",
    task: "2.2",
    scenario: "s1",
    question: "Every failure from your MCP tools returns the same response: isError true with the text \"Operation failed.\" Logs show the agent retrying invalid order numbers several times and telling customers \"please try again later\" when a refund is refused by policy. What change best addresses this?",
    options: [
      "Add a system prompt instruction telling the agent to retry each failed tool call at most once before apologizing.",
      "Return structured error metadata: an errorCategory, an isRetryable flag, and a readable description.",
      "Stop setting isError and return the failure text as normal content so the agent reads it as information.",
      "Log full stack traces into the tool response so the agent has maximum detail to diagnose each failure."
    ],
    answer: [1],
    explanation: "Uniform error responses prevent the agent from distinguishing transient, validation, business, and permission failures, so it cannot choose between retrying, asking for corrected input, or explaining a policy. Structured metadata with category, retryability, and a description enables the right recovery. A blanket retry cap still treats all errors alike, dropping isError hides that a failure occurred, and stack traces add noise without telling the agent what to do."
  },
  {
    id: "d2-013",
    domain: "d2",
    task: "2.2",
    scenario: "s1",
    question: "process_refund rejects a request because the item is outside the 30-day return window. How should the tool's response be structured so the agent handles it appropriately?",
    options: [
      "Return isError true with errorCategory \"transient\" so the agent retries the refund later in the conversation.",
      "Return a successful result with refund_amount set to 0 so the agent can report that the refund was processed.",
      "Return isError true as a non-retryable business error with a customer-friendly explanation of the policy.",
      "Return an empty result so the agent decides on its own whether the refund went through or not."
    ],
    answer: [2],
    explanation: "Business rule violations should be flagged as errors with retryable false and a customer-friendly explanation, so the agent stops retrying and can communicate the policy or offer alternatives. Labeling it transient causes pointless retries. Reporting success with a zero amount misrepresents what happened, and an empty result forces the agent to guess."
  },
  {
    id: "d2-014",
    domain: "d2",
    task: "2.2",
    scenario: "s3",
    question: "The search_papers tool returns an empty array both when the academic database times out and when a query genuinely matches nothing. Several reports have stated \"no published research exists on this topic\" for topics with plenty of literature. What is the best fix?",
    options: [
      "Instruct the synthesis agent never to claim that research is absent, regardless of what the search results show.",
      "Have the tool retry indefinitely on timeouts so that it only ever returns real search results to the agent.",
      "Have the tool return a fixed placeholder paper whenever the result set is empty so synthesis always has input.",
      "Return timeouts as transient errors and reserve the empty array for successful queries with no matches."
    ],
    answer: [3],
    explanation: "Access failures and valid empty results mean different things: one needs a retry decision, the other is a real finding. Returning timeouts as categorized errors lets the agent retry or report a coverage gap instead of concluding no research exists. Banning the claim outright suppresses legitimate findings, infinite retries can hang the workflow, and placeholder data fabricates evidence."
  },
  {
    id: "d2-015",
    domain: "d2",
    task: "2.2",
    scenario: "s3",
    question: "The web search subagent occasionally receives HTTP 503 responses from the search provider that usually clear within seconds. How should errors be handled between the subagent and the coordinator?",
    options: [
      "Retry locally first; propagate to the coordinator only if it persists, with what was attempted and partial results.",
      "Propagate every 503 to the coordinator immediately so it has full visibility and can decide whether to retry each call.",
      "Retry silently inside the subagent until the provider responds, however long that takes, so the coordinator never sees errors.",
      "Catch the error and return whatever partial results were gathered, marked as a complete and successful search."
    ],
    answer: [0],
    explanation: "Subagents should recover locally from transient failures and only escalate errors they cannot resolve, with context about attempts and partial results so the coordinator can decide what to do. Escalating every 503 floods the coordinator with noise it does not need. Unbounded silent retries can stall the workflow, and labeling partial results as complete hides a coverage gap."
  },
  {
    id: "d2-016",
    domain: "d2",
    task: "2.2",
    scenario: "s1",
    question: "You are classifying the failure modes of get_customer so the structured error response sets isRetryable correctly. Which TWO failures should be marked as retryable? (Select 2)",
    options: [
      "The CRM request timed out after 10 seconds under heavy load.",
      "The email address supplied is malformed and fails input validation.",
      "The agent's service account lacks permission to read VIP account records.",
      "The CRM returned 503 Service Unavailable during a brief maintenance window.",
      "The account has been closed and policy forbids retrieving closed accounts."
    ],
    answer: [0, 3],
    explanation: "Timeouts and temporary service unavailability are transient errors that may succeed on retry. A malformed email is a validation error that needs corrected input, the VIP restriction is a permission error that retrying cannot fix, and the closed-account rule is a business error. Marking those non-retryable prevents wasted retry attempts and points the agent toward the right recovery."
  },
  {
    id: "d2-017",
    domain: "d2",
    task: "2.2",
    scenario: "s4",
    question: "Your internal run_query MCP tool returns failures as ordinary text content, for example \"ERROR: permission denied for table payroll\". The agent sometimes summarizes this as \"the payroll table contains a permission denied message\". What is the most direct fix in the tool implementation?",
    options: [
      "Prefix error text with several exclamation marks so the model recognizes it as an error more reliably.",
      "Add a system prompt rule that any tool output starting with \"ERROR:\" should be treated as a failure.",
      "Set the MCP isError flag on failed calls and include a structured category and description in the response.",
      "Return an empty result set for permission failures so the agent does not misinterpret the error message."
    ],
    answer: [2],
    explanation: "The MCP isError flag is the protocol mechanism for telling the agent a tool call failed, and pairing it with a structured category lets the agent react appropriately. Text decoration and prompt rules rely on the model inferring failure from content rather than an explicit signal. Returning an empty result disguises an access failure as a valid query with no rows."
  },
  {
    id: "d2-018",
    domain: "d2",
    task: "2.2",
    scenario: "s1",
    question: "Refunds on accounts flagged for fraud review require a supervisor. When the agent calls process_refund on such an account, the tool currently returns \"Refund could not be completed,\" and the agent keeps retrying with different amounts. Which response design best supports the correct recovery?",
    options: [
      "Return errorCategory \"validation\" so the agent asks the customer to re-enter the refund amount.",
      "Return a transient error with a suggested retry delay so the agent waits before trying the refund again.",
      "Return success but skip the actual refund, letting the fraud team reverse the conversation later if needed.",
      "Return errorCategory \"permission\", isRetryable false, and a description stating supervisor approval is required."
    ],
    answer: [3],
    explanation: "This is a permission error: the agent is not authorized to complete the action, so the response should say it is non-retryable and explain that a supervisor is required, which points the agent to escalate_to_human. Calling it a validation error invites the amount-changing loop already seen, and a transient label invites more retries. Faking success misleads the customer and corrupts records."
  },
  {
    id: "d2-019",
    domain: "d2",
    task: "2.2",
    scenario: "s6",
    question: "The extraction pipeline's fetch_document tool returns the same retryable error for \"document ID does not exist\" and for \"storage backend timed out.\" Logs show many retry cycles spent on nonexistent IDs. What should change?",
    options: [
      "Classify a nonexistent ID as a non-retryable validation error and a backend timeout as a retryable transient error.",
      "Mark both failures as non-retryable so that no time is wasted on retries in either situation.",
      "Keep both retryable but cap retries at two attempts per document to bound the wasted cycles.",
      "Return null document content for both failures so the extraction schema's nullable fields absorb them."
    ],
    answer: [0],
    explanation: "Retryable and non-retryable errors need to be distinguished so that structured metadata prevents wasted retries while still allowing recovery from transient failures. Marking both non-retryable gives up on timeouts that would succeed. A retry cap reduces but does not eliminate waste and still treats a permanent error as transient, and returning null hides failures as if the document were simply missing fields."
  },
  {
    id: "d2-020",
    domain: "d2",
    task: "2.2",
    scenario: "s5",
    question: "Your CI agent calls a run_tests MCP tool. When the test runner itself crashes (out of memory, missing dependency), the tool returns the same \"tests failed\" result it uses for real assertion failures. The agent then posts PR comments blaming the developer's code. What is the best fix?",
    options: [
      "Instruct the agent to double-check any test failure by re-reading the changed code before commenting on the PR.",
      "Report runner crashes via isError with a category, separately from a completed run that has failing tests.",
      "Suppress all test-related PR comments whenever the runner's exit code is non-zero, regardless of the cause.",
      "Have the tool return a passing result when the runner crashes so that developers are not blamed unfairly."
    ],
    answer: [1],
    explanation: "A crashed runner is a tool execution failure, while failing assertions are a valid result of a successful run; the tool must distinguish them so the agent can respond correctly. Re-reading the code does not reveal that the infrastructure failed. Suppressing all comments on non-zero exits hides genuine test failures, and reporting a pass on a crash is silently converting failure into success."
  },
  {
    id: "d2-021",
    domain: "d2",
    task: "2.2",
    scenario: "s3",
    question: "The document analysis subagent is asked to analyze 10 reports. It succeeds on 7, but 3 return permission-denied from the document store. What should it return to the coordinator?",
    options: [
      "A failure for the entire task, since incomplete analysis could mislead the synthesis agent later in the pipeline.",
      "The 7 analyses only, presented as the complete result so the pipeline proceeds without interruption.",
      "The 7 analyses plus structured errors for the 3 documents, marked as non-retryable permission failures.",
      "Nothing yet; it should keep retrying the 3 documents until the permission errors clear on their own."
    ],
    answer: [2],
    explanation: "Returning partial results along with structured, categorized errors lets the coordinator decide whether to find alternative sources or annotate a coverage gap. Failing the whole task discards good work, and presenting 7 as complete silently hides the gap. Permission errors are not transient, so repeated retries waste time without any chance of success."
  },

  // ---------- Task 2.3: tool distribution and tool_choice ----------
  {
    id: "d2-022",
    domain: "d2",
    task: "2.3",
    scenario: "s3",
    question: "During testing, you observe that the synthesis agent frequently needs to verify specific claims while combining findings. Currently, when verification is needed, the synthesis agent returns control to the coordinator, which invokes the web search agent, then re-invokes synthesis with results. This adds 2-3 round trips per task and increases latency by 40%. Your evaluation shows that 85% of these verifications are simple fact-checks (dates, names, statistics) while 15% require deeper investigation. What's the most effective approach to reduce overhead while maintaining system reliability?",
    options: [
      "Give the synthesis agent a scoped verify_fact tool for simple lookups, while complex verifications continue delegating to the web search agent through the coordinator.",
      "Have the synthesis agent accumulate all verification needs and return them as a batch to the coordinator at the end of its pass, which then sends them all to the web search agent at once.",
      "Give the synthesis agent access to all web search tools so it can handle any verification need directly without round-trips through the coordinator.",
      "Have the web search agent proactively cache extra context around each source during initial research, anticipating what the synthesis agent might need to verify."
    ],
    answer: [0],
    explanation: "A scoped verify_fact tool applies least privilege: it covers the 85% common case directly while complex cases keep the existing coordination pattern. Batching creates blocking dependencies because later synthesis steps may depend on earlier verified facts. Giving synthesis all web search tools over-provisions it and breaks separation of concerns, and speculative caching cannot reliably predict what will need verification."
  },
  {
    id: "d2-023",
    domain: "d2",
    task: "2.3",
    scenario: "s3",
    question: "To keep configuration simple, every subagent was given the same 18 tools. The synthesis agent now regularly runs its own web searches mid-synthesis, introducing sources that the document analysis agent never vetted and that lack citation metadata. What is the best fix?",
    options: [
      "Add a line to the synthesis agent's system prompt telling it not to perform web searches during synthesis.",
      "Restrict each subagent's tools to those its role needs, so the synthesis agent no longer has general web search tools.",
      "Require every source the synthesis agent finds to be re-checked by the document analysis agent afterwards.",
      "Increase the synthesis agent's context window so it can hold all vetted findings and has less reason to search."
    ],
    answer: [1],
    explanation: "Agents with tools outside their specialization tend to misuse them, and 18 tools also degrades selection reliability; scoping each subagent to its role removes both problems. A prompt prohibition is probabilistic while the tool remains available. Re-checking after the fact adds work without stopping the misuse, and a larger context window does not address why the agent reaches for tools it should not have."
  },
  {
    id: "d2-024",
    domain: "d2",
    task: "2.3",
    scenario: "s1",
    question: "Over time the support agent has accumulated 18 tools, including inventory forecasting, marketing campaign lookup, and shipping carrier APIs. Misrouted tool calls have risen steadily as tools were added. What is the most effective change?",
    options: [
      "Keep all 18 tools but list every one in the system prompt with a paragraph describing when to use it.",
      "Add few-shot examples to the system prompt covering at least one correct call for each of the 18 tools.",
      "Scope the agent to the 4-5 tools its role needs and route rare specialized needs elsewhere.",
      "Rename all 18 tools with a shared prefix per backend system so the model can group related tools mentally."
    ],
    answer: [2],
    explanation: "Giving an agent too many tools, such as 18 instead of 4-5, degrades selection reliability by increasing decision complexity; scoping tools to the role addresses that directly. Longer system prompt descriptions and per-tool few-shot examples add tokens while keeping the large decision space. Prefixing names may help readability but leaves the agent choosing among the same 18 options."
  },
  {
    id: "d2-025",
    domain: "d2",
    task: "2.3",
    scenario: "s3",
    question: "The document analysis subagent has a generic fetch_url tool. It sometimes wanders into arbitrary web pages, including ads and unrelated blog posts, when it should only be processing the source documents it was assigned. What is the best tool-level change?",
    options: [
      "Replace fetch_url with a load_document tool that validates URLs against approved document sources.",
      "Keep fetch_url but add a description asking the agent to fetch only documents relevant to its assigned task.",
      "Move fetch_url to the coordinator so the document analysis subagent must request every fetch through it.",
      "Allow the wandering but add a relevance filter that discards unrelated content after it has been fetched."
    ],
    answer: [0],
    explanation: "Replacing a generic tool with a constrained alternative that validates its inputs enforces the role boundary in the tool itself. A description asking for restraint leaves the unrestricted capability in place. Routing every fetch through the coordinator adds round trips for the agent's core job, and filtering after the fact still wastes calls and context."
  },
  {
    id: "d2-026",
    domain: "d2",
    task: "2.3",
    scenario: "s6",
    question: "Your pipeline provides several extraction tools (one per document type) and leaves tool_choice at \"auto\". About 3% of responses come back as conversational text (\"Here are the details I found...\") instead of a tool call, breaking the downstream parser. The document type is not known in advance. What is the best fix?",
    options: [
      "Force a specific extraction tool with {\"type\": \"tool\", \"name\": ...} chosen by a filename heuristic.",
      "Set tool_choice to \"any\" so the model must call one of the extraction tools while still choosing which one.",
      "Keep \"auto\" and add a system prompt instruction stating that the response must always be a tool call.",
      "Parse the conversational text responses with regular expressions as a fallback path for the 3% of failures."
    ],
    answer: [1],
    explanation: "tool_choice \"any\" guarantees the model calls a tool rather than returning text, while still letting it pick the right schema when the document type is unknown. Forcing one tool by filename heuristic will pick the wrong schema for misnamed files. A prompt instruction under \"auto\" remains probabilistic, and regex parsing of free text is fragile compared with guaranteed structured output."
  },
  {
    id: "d2-027",
    domain: "d2",
    task: "2.3",
    scenario: "s6",
    question: "Enrichment tools (lookup_vendor, classify_expense) depend on fields produced by extract_metadata. The model sometimes calls enrichment tools first and passes guessed values. How should you configure the requests?",
    options: [
      "Set tool_choice to \"any\" on every request so the model always calls some tool before responding.",
      "Remove the enrichment tools and ask the model to return enrichment data as plain text after extraction.",
      "Force {\"type\": \"tool\", \"name\": \"extract_metadata\"} on the first request, then handle enrichment in follow-up turns.",
      "Keep tool_choice at \"auto\" and reorder the tools array so that extract_metadata is listed first."
    ],
    answer: [2],
    explanation: "Forced tool selection guarantees extract_metadata runs first, and subsequent steps are then processed in follow-up turns once its output is available. \"any\" guarantees a tool call but not which one, so enrichment could still go first. Tool array order does not control selection, and removing enrichment tools gives up structured output for those steps."
  },
  {
    id: "d2-028",
    domain: "d2",
    task: "2.3",
    scenario: "s1",
    question: "A teammate is configuring tool_choice for different parts of the support workflow. Which TWO statements about tool_choice are accurate? (Select 2)",
    options: [
      "With \"auto\", the model may respond with text instead of calling any tool.",
      "With \"any\", the model must call a tool but decides which of the provided tools to call.",
      "With \"any\", the model calls every provided tool once before it returns its response.",
      "With \"auto\", a tool call is guaranteed whenever at least one tool is provided in the request.",
      "Forcing a named tool requires removing all other tools from the request's tools list first."
    ],
    answer: [0, 1],
    explanation: "\"auto\" lets the model choose between calling a tool and replying with text, and \"any\" requires a tool call while leaving the choice of tool to the model. \"any\" does not call every tool, and \"auto\" guarantees nothing about tool use. Forced selection with {\"type\": \"tool\", \"name\": ...} works with other tools still defined in the request."
  },
  {
    id: "d2-029",
    domain: "d2",
    task: "2.3",
    scenario: "s4",
    question: "Your productivity agent spawns a test-writing subagent. It was given the full built-in tool set including unrestricted Bash, and in one run it deleted a fixtures directory while \"cleaning up\" before writing tests. Its job is to read source files and write new test files. What is the best configuration change?",
    options: [
      "Keep Bash but add a system prompt line forbidding destructive commands such as rm in the subagent's instructions.",
      "Let the subagent keep all tools but require it to explain each Bash command in its output before running it.",
      "Give the subagent Bash only and remove the file tools so it uses one consistent mechanism for every operation.",
      "Restrict the subagent's tools to those its role needs, such as Read, Grep, Glob, and Write, removing unrestricted Bash."
    ],
    answer: [3],
    explanation: "Scoping a subagent to only the tools relevant to its role prevents cross-role misuse like destructive shell commands. A prompt prohibition is probabilistic while the capability remains, and self-explanation does not stop execution. Consolidating everything into Bash widens rather than narrows the subagent's power."
  },
  {
    id: "d2-030",
    domain: "d2",
    task: "2.3",
    scenario: "s5",
    question: "Your CI review agent was set up with a broad GitHub MCP server exposing about 30 tools, including merge_pull_request and delete_branch. On a few PRs it has attempted to merge after concluding the change looked good. The agent's job is only to review and comment. What is the most appropriate fix?",
    options: [
      "Add a strongly worded instruction to the review prompt saying the agent must never merge or delete anything.",
      "Expose only the tools the reviewer role needs, such as reading diffs and posting comments.",
      "Keep all tools but use tool_choice \"any\" so the agent is pushed toward calling the comment-posting tool.",
      "Run the review agent twice and merge only if both runs independently recommend merging the PR."
    ],
    answer: [1],
    explanation: "Giving agents only the tools needed for their role removes both the risky capability and the selection noise of 30 tools. A prompt rule is probabilistic and leaves the capability in place. tool_choice \"any\" forces some tool call but not which one, and dual-run consensus still lets an automated reviewer perform merges it should never perform."
  },
  {
    id: "d2-031",
    domain: "d2",
    task: "2.3",
    scenario: "s4",
    question: "Before generating boilerplate, the agent must call load_project_conventions so generated code follows the repository's patterns. A developer proposes setting tool_choice to {\"type\": \"tool\", \"name\": \"load_project_conventions\"} on every request in the loop. What is wrong with this, and what should be done instead?",
    options: [
      "Forcing it each request makes the model call it every turn; force it only on the first request, then use \"auto\".",
      "Nothing is wrong; forcing on every request is the only way to make sure conventions stay in the model's context.",
      "Forced selection only works for MCP tools, so load_project_conventions must be implemented as a built-in tool instead.",
      "Forced selection cannot be used on the first request of a conversation, so use \"any\" first and force it afterwards."
    ],
    answer: [0],
    explanation: "tool_choice applies per request, so forcing a tool on every request would make the model call it repeatedly instead of moving on to generation. The right pattern is to force it on the first request and then process subsequent steps in follow-up turns with \"auto\". Conventions persist in conversation history once loaded, forced selection is not limited to built-in tools, and it works fine on the first request."
  },
  {
    id: "d2-032",
    domain: "d2",
    task: "2.3",
    scenario: "s3",
    question: "An audit of your research system shows frequent tool misuse: subagents calling tools outside their specialty and choosing the wrong tool among similar ones. Which TWO changes would most improve tool selection reliability? (Select 2)",
    options: [
      "Restrict each subagent to the handful of tools its role requires instead of the shared full tool set.",
      "Give every subagent every tool so that any agent can cover gaps when another one fails.",
      "Replace the generic fetch_url tool with a constrained load_document tool that validates document sources.",
      "Paste the full catalog of all tool descriptions into each subagent's system prompt for reference.",
      "Raise max_tokens for every subagent so they have more room to reason through tool choices."
    ],
    answer: [0, 2],
    explanation: "Scoped tool access reduces decision complexity and cross-specialization misuse, and constrained tools enforce role boundaries in the interface. Giving every agent every tool is the cause of the problem, not a fix. Duplicating the catalog in the system prompt adds tokens without narrowing the choice, and max_tokens limits output length rather than improving selection."
  },

  // ---------- Task 2.4: MCP servers in Claude Code and agents ----------
  {
    id: "d2-033",
    domain: "d2",
    task: "2.4",
    scenario: "s2",
    question: "Your team wants every developer to get the same Jira MCP server in Claude Code when they clone the repository, but each developer authenticates with their own API token. How should you configure it?",
    options: [
      "Add the server to each developer's ~/.claude.json with their token, and document the setup steps in the README.",
      "Add it to the project's .mcp.json, referencing the token as ${JIRA_TOKEN} set in each developer's environment.",
      "Add the server to the project's .mcp.json with a shared service-account token committed so setup is automatic.",
      "Describe the Jira server and its connection details in CLAUDE.md so Claude connects to it when a session starts."
    ],
    answer: [1],
    explanation: "Project-scoped .mcp.json shares team tooling through version control, and environment variable expansion keeps each developer's credentials out of the repository. Per-user ~/.claude.json configuration is for personal servers and is not shared automatically. Committing a token leaks a secret, and CLAUDE.md provides instructions, not MCP server configuration."
  },
  {
    id: "d2-034",
    domain: "d2",
    task: "2.4",
    scenario: "s2",
    question: "A developer wants to try an experimental MCP server that queries their personal note-taking app. Teammates should not see it or be affected by it. Where should it be configured?",
    options: [
      "In the project's .mcp.json, with a comment telling teammates to ignore it.",
      "In a subdirectory CLAUDE.md that only the developer edits.",
      "In the user-scoped ~/.claude.json on the developer's own machine.",
      "In a project slash command under .claude/commands/."
    ],
    answer: [2],
    explanation: "User-level ~/.claude.json is the place for personal or experimental MCP servers, keeping them out of the shared repository. Putting it in .mcp.json would push it to every teammate. CLAUDE.md files and slash command files are not where MCP servers are configured."
  },
  {
    id: "d2-035",
    domain: "d2",
    task: "2.4",
    scenario: "s4",
    question: "You added an MCP server with a find_references tool backed by a semantic code index that resolves aliases and dynamic dispatch. Its description is \"Finds references.\" Logs show the agent almost always uses the built-in Grep instead, missing indirect callers. What should you do first?",
    options: [
      "Remove Grep from the agent's tool set so that find_references is the only search option it has.",
      "Add a system prompt rule saying the agent must never use Grep when searching for function callers.",
      "Use forced tool_choice for find_references on every request that mentions a function name.",
      "Expand the find_references description to explain what it resolves that text search cannot, and what it returns."
    ],
    answer: [3],
    explanation: "Enhancing MCP tool descriptions to explain capabilities and outputs in detail prevents the agent from preferring built-in tools like Grep over more capable MCP tools. Removing Grep takes away a tool that is still right for plain text searches such as error messages. A blanket prompt ban and keyword-triggered forcing are blunt instruments that ignore cases where Grep is the better choice."
  },
  {
    id: "d2-036",
    domain: "d2",
    task: "2.4",
    scenario: "s4",
    question: "Your team is planning MCP integrations for the productivity agent. Which TWO decisions follow good practice? (Select 2)",
    options: [
      "Use an existing community MCP server for standard Jira issue operations rather than writing your own.",
      "Build a custom Jira MCP server so the team fully controls every tool description from the start.",
      "Build a custom MCP server for the team's internal release-approval workflow that no public server covers.",
      "Build a custom GitHub server that reimplements standard pull request operations with your naming style.",
      "Avoid MCP for internal workflows and have the agent call internal APIs through ad hoc Bash curl commands."
    ],
    answer: [0, 2],
    explanation: "Community MCP servers should be chosen for standard integrations like Jira, reserving custom servers for team-specific workflows such as an internal release-approval process. Rebuilding standard Jira or GitHub servers for control or naming adds maintenance without real benefit. Ad hoc curl calls lose the structured, described interface that MCP tools provide."
  },
  {
    id: "d2-037",
    domain: "d2",
    task: "2.4",
    scenario: "s4",
    question: "When asked data questions, the agent spends many turns calling list_tables, then describe_table on table after table, just to discover what data exists in the analytics database. What is the best way to reduce this exploratory overhead?",
    options: [
      "Expose the database schema catalog as an MCP resource so the agent can see available tables and columns up front.",
      "Combine list_tables and describe_table into one tool that returns every table's full schema on each call.",
      "Add the entire schema as static text in the system prompt and update it by hand whenever tables change.",
      "Cap the number of describe_table calls per conversation so exploration cannot consume too many turns."
    ],
    answer: [0],
    explanation: "MCP resources expose content catalogs such as database schemas, giving agents visibility into available data without exploratory tool calls. A combined tool still requires a call and dumps the whole schema every time. Hand-maintained system prompt text goes stale, and a call cap limits exploration without giving the agent the information it needs."
  },
  {
    id: "d2-038",
    domain: "d2",
    task: "2.4",
    scenario: "s4",
    question: "After adding a third MCP server, the agent starts mixing up search_issues from the project-tracker server and search from the new knowledge-base server, which also indexes issue summaries. A colleague assumes the agent only loads a server's tools when that server is mentioned. What is actually happening, and what helps?",
    options: [
      "Only the most recently added server's tools are active; reorder the configuration to restore the tracker server.",
      "All servers' tools are discovered at connection time and available at once; differentiate the overlapping tools.",
      "Servers load lazily by keyword, so the fix is to mention the tracker by name in prompts about issues.",
      "Each server's tools run in an isolated context, so the agent cannot see both tools in the same turn."
    ],
    answer: [1],
    explanation: "Tools from all configured MCP servers are discovered at connection time and are available to the agent simultaneously, so overlapping tools across servers compete for selection. Differentiating their descriptions or removing redundancy fixes the confusion. The other options describe loading behaviors that do not match how MCP servers are discovered."
  },
  {
    id: "d2-039",
    domain: "d2",
    task: "2.4",
    scenario: "s1",
    question: "You are extending the support agent's MCP server. Which TWO of the following are better exposed as MCP resources rather than as tools? (Select 2)",
    options: [
      "A catalog of return-policy documents organized by product category.",
      "Issuing a refund against a specific order for a specific amount.",
      "The hierarchy of help-center articles available for reference.",
      "Creating an escalation ticket and assigning it to a human queue.",
      "Updating the shipping address on an order that has not shipped."
    ],
    answer: [0, 2],
    explanation: "Resources suit content catalogs such as policy document collections and documentation hierarchies, letting the agent see what is available without exploratory calls. Refunds, escalations, and address changes are actions with side effects and parameters, which belong as tools. Exposing actions as resources would lose the input contract and the explicit call semantics."
  },
  {
    id: "d2-040",
    domain: "d2",
    task: "2.4",
    scenario: "s5",
    question: "The repository's .mcp.json configures a GitHub MCP server with \"Authorization\": \"Bearer ${GITHUB_TOKEN}\". It works locally, but in the CI job the server fails to authenticate. What is the correct fix?",
    options: [
      "Replace ${GITHUB_TOKEN} in .mcp.json with the literal token on a CI-only branch of the repository.",
      "Move the server definition into ~/.claude.json on the CI runner so it is no longer read from the project.",
      "Provide GITHUB_TOKEN as an environment variable from the CI system's secret store for the job.",
      "Tell Claude in the prompt to use the gh CLI through Bash whenever the MCP server is unavailable."
    ],
    answer: [2],
    explanation: "Environment variable expansion in .mcp.json resolves at runtime, so the CI job simply needs GITHUB_TOKEN set, ideally from its secret store. Hardcoding the token commits a secret. Moving the config to a user-scoped file on the runner diverges from the shared team configuration, and falling back to ad hoc CLI calls works around the missing variable instead of fixing it."
  },
  {
    id: "d2-041",
    domain: "d2",
    task: "2.4",
    scenario: "s2",
    question: "A senior developer set up the team's feature-flag MCP server weeks ago and uses it daily. A new hire reports that Claude Code shows no feature-flag tools for them, even after cloning the repo and authenticating. What is the most likely cause?",
    options: [
      "The new hire's Claude Code version only loads MCP servers that are listed in the project CLAUDE.md file.",
      "The server was set up in the senior developer's ~/.claude.json, not in the project's .mcp.json.",
      "MCP tools only become visible after a developer has used the server at least once in a session.",
      "The feature-flag server's tool descriptions are too short, so Claude hides its tools from the new hire."
    ],
    answer: [1],
    explanation: "User-scoped ~/.claude.json configuration applies only to that user and is not shared via version control, so teammates never receive it; it belongs in project-scoped .mcp.json. CLAUDE.md does not control MCP server loading. Tools are discovered at connection time without prior use, and short descriptions affect selection quality, not visibility."
  },

  // ---------- Task 2.5: built-in tools ----------
  {
    id: "d2-042",
    domain: "d2",
    task: "2.5",
    scenario: "s4",
    question: "An engineer asks the agent to find every place in a large monorepo that calls the function calculateShippingTax so they can assess the impact of changing its signature. Which built-in tool should the agent start with?",
    options: [
      "Glob, with a pattern such as **/*calculateShippingTax* to match files related to the function.",
      "Read, opening each source file in the service directory to inspect it for calls manually.",
      "Grep, searching file contents for calculateShippingTax across the codebase.",
      "Bash, running the test suite to see which tests fail after the signature changes."
    ],
    answer: [2],
    explanation: "Grep searches file contents for patterns like function names, which is exactly what finding callers requires. Glob matches file paths, not file contents, so it would only find files named after the function. Reading every file is slow and context-hungry, and relying on test failures misses untested callers."
  },
  {
    id: "d2-043",
    domain: "d2",
    task: "2.5",
    scenario: "s4",
    question: "The agent needs a list of all React component test files, which follow the naming convention Name.test.tsx and are spread throughout the repository. Which approach is most appropriate?",
    options: [
      "Use Glob with the pattern **/*.test.tsx to match files by name across all directories.",
      "Use Grep to search all file contents for the string \"describe(\" and collect the matching files.",
      "Use Read on the repository's root directory listing and then on each subdirectory in turn.",
      "Use Grep to search for the word \"test\" in every file and filter results by file extension afterwards."
    ],
    answer: [0],
    explanation: "Glob is built for file path pattern matching, and **/*.test.tsx finds every matching file regardless of directory. Searching contents for describe( or test returns non-component tests and unrelated files, and it answers a content question rather than a naming question. Walking directories with Read is slow and unnecessary when a path pattern expresses the requirement directly."
  },
  {
    id: "d2-044",
    domain: "d2",
    task: "2.5",
    scenario: "s2",
    question: "Claude needs to change one of several identical generated validation blocks in a configuration module. Edit keeps failing because the anchor text matches multiple places, and widening the anchor still matches more than one identical block. Only the block in the third section should change. What is the most reliable approach?",
    options: [
      "Retry Edit with the same old_string until it succeeds, since such failures are usually transient.",
      "Use Edit with replace_all so the anchor no longer needs to be unique within the file.",
      "Ask the developer to delete the duplicate blocks manually so the Edit anchor becomes unique.",
      "Read the full file, change the correct block, and Write the complete updated contents back."
    ],
    answer: [3],
    explanation: "When Edit cannot find unique anchor text, using Read to load the full file followed by Write is the reliable fallback for targeted modifications. Retrying the same failing Edit will fail the same way because non-uniqueness is not transient. replace_all would change every identical block, not just the intended one, and pushing manual cleanup onto the developer avoids the task."
  },
  {
    id: "d2-045",
    domain: "d2",
    task: "2.5",
    scenario: "s4",
    question: "An engineer asks the agent to explain how a legacy billing system computes late fees. The repository has about 1,200 files. The current prompt tells the agent to read every file under src/ first to build a complete picture, and it runs out of context before answering. What strategy should it use instead?",
    options: [
      "Read files in alphabetical order and stop once the context window is about 80% full, then answer.",
      "Grep for entry points like \"lateFee\", then Read those files and follow their imports.",
      "Use Glob to list every file in src/ and summarize each filename to guess where the logic lives.",
      "Read only the largest files first, since core business logic tends to concentrate in large modules."
    ],
    answer: [1],
    explanation: "Building understanding incrementally, starting with Grep to find entry points and then using Read to follow imports and trace flows, avoids exhausting context on irrelevant files. Reading alphabetically or by size still loads mostly unrelated code and is an arbitrary order. Guessing from filenames alone does not trace the actual computation."
  },
  {
    id: "d2-046",
    domain: "d2",
    task: "2.5",
    scenario: "s4",
    question: "The agent must find all usages of internal helpers from a legacy module. Most code imports them through a wrapper, lib/compat/index.ts, which re-exports them under different names (for example, export { formatMoney as fmtCurrency }). A Grep for the original function names misses most usages. What is the best approach?",
    options: [
      "Grep for the wrapper's file path only, since every file that imports the wrapper must use all of its helpers.",
      "Glob for files whose names contain \"compat\" and Read each of them to find the call sites.",
      "Read the wrapper to list every exported name and alias, then Grep for each of those names.",
      "Read every file that imports anything from lib/ and inspect their function calls one by one."
    ],
    answer: [2],
    explanation: "Tracing usage across wrapper modules works by first identifying all exported names, aliases included, and then searching for each name across the codebase. Importing the wrapper does not mean using every helper, so path-only matching overstates usage. Filename globbing finds wrapper files rather than call sites, and reading every importer is slow and context-heavy."
  },
  {
    id: "d2-047",
    domain: "d2",
    task: "2.5",
    scenario: "s4",
    question: "Which TWO pairings of task and built-in tool are the best fit? (Select 2)",
    options: [
      "Grep, to locate where the error message \"connection reset by peer\" is raised in the code.",
      "Glob, to find which source files contain an import of the lodash library.",
      "Glob, to find all SQL migration files matching db/migrations/**/*.sql.",
      "Write, to change a single timeout value inside an existing 2,000-line config file.",
      "Read, opening every file in the repository to find files ending in .proto."
    ],
    answer: [0, 2],
    explanation: "Grep fits content searches such as locating an error message, and Glob fits path patterns such as migration file names. Finding lodash imports is a content search, so Grep, not Glob, is right. Changing one value in a large file is a targeted modification suited to Edit rather than rewriting the file, and finding files by extension is a Glob job, not a full read of the repository."
  },
  {
    id: "d2-048",
    domain: "d2",
    task: "2.5",
    scenario: "s2",
    question: "Claude needs to bump a single dependency version string in a 900-line build file where that version string appears exactly once. In a previous session it rewrote the whole file with Write and accidentally dropped a block of comments. What should it use this time?",
    options: [
      "Edit, matching the unique version string and replacing only that text.",
      "Write, regenerating the full file contents from its memory of the file.",
      "Read, then Write, so the whole file is loaded and rewritten in one pass.",
      "Bash, appending the new version line to the end of the build file."
    ],
    answer: [0],
    explanation: "Edit is designed for targeted modifications using unique text matching, which fits a single unique version string and leaves the rest of the file untouched. Rewriting the file with Write risks exactly the content loss seen before. Read plus Write is the fallback for when Edit cannot find a unique anchor, which is not the case here, and appending a line would leave the old version in place."
  },
  {
    id: "d2-049",
    domain: "d2",
    task: "2.5",
    scenario: "s4",
    question: "The agent was asked to find all webpack configuration files (webpack.config.js, webpack.prod.config.js, and similar). It ran Grep with the pattern \"*.config.js\" and reported that no such files exist, though several do. What went wrong?",
    options: [
      "Grep cannot search JavaScript files unless a file type filter is provided explicitly in the call.",
      "The files are probably excluded by .gitignore, so the agent should use Bash with find instead.",
      "The agent should have used Read on the root directory, since Grep does not traverse subdirectories.",
      "It searched contents for a file-name question; Glob with **/webpack*.config.js is the right tool."
    ],
    answer: [3],
    explanation: "Grep searches file contents, so searching for the literal text \"*.config.js\" inside files does not locate files by name; Glob is the tool for file path pattern matching. Grep does not require a type filter for JavaScript files and does traverse subdirectories. Configuration files like these are normally committed, so .gitignore is not the likely explanation."
  },
  {
    id: "d2-050",
    domain: "d2",
    task: "2.5",
    scenario: "s3",
    question: "The document analysis subagent works over a local folder of about 3,000 downloaded markdown reports, and it uses the built-in file tools. It needs to identify which reports discuss \"Basel III capital requirements\" before analyzing them in depth. What is the most efficient approach?",
    options: [
      "Read each of the 3,000 reports in turn and keep notes on which ones mention the topic.",
      "Grep the folder for \"Basel III\" to shortlist matching reports, then Read the shortlisted files.",
      "Glob for files whose names contain \"basel\" and treat that list as the complete set of relevant reports.",
      "Ask the coordinator to pass all 3,000 reports into the subagent's prompt so nothing is missed."
    ],
    answer: [1],
    explanation: "Grep searches file contents to shortlist relevant reports, and Read then loads only those for in-depth analysis, which keeps context focused. Reading all 3,000 files or passing them into the prompt wastes context and time. Filename matching with Glob misses reports that discuss the topic without naming it in the file name."
  },
]);
