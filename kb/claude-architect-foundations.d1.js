// Domain 1: Agentic Architecture & Orchestration (Task Statements 1.1-1.7)
KB.add("claude-architect-foundations", [
  // ---------- 1.1 Agentic loops ----------
  {
    id: "d1-001",
    domain: "d1",
    task: "1.1",
    scenario: "s1",
    question: "Your agentic loop ends the conversation as soon as Claude's response contains any text block. In production, many sessions stop right after the agent says \"Let me look up that order for you\" without ever calling lookup_order. What is the correct fix to the loop's control flow?",
    options: [
      "Continue while stop_reason is \"tool_use\" and end the loop only when it is \"end_turn\"",
      "Instruct the agent in the system prompt never to emit text in the same response as a tool call",
      "Keep the text-based check but also require the text to be longer than one sentence before ending",
      "Add a fixed limit of five iterations and always run all five before returning the final message"
    ],
    answer: [0],
    explanation: "stop_reason is the authoritative signal: \"tool_use\" means Claude wants a tool executed and the loop must continue, \"end_turn\" means it has finished. Checking for assistant text as a completion indicator is an anti-pattern because Claude routinely emits text alongside tool_use blocks. Prompting the model not to emit text or tuning the text heuristic leaves the fragile signal in place, and a fixed iteration count is an arbitrary stopping mechanism unrelated to task completion."
  },
  {
    id: "d1-002",
    domain: "d1",
    task: "1.1",
    scenario: "s4",
    question: "Your codebase exploration agent stops after exactly 6 loop iterations, which was chosen as the termination rule during prototyping. Simple questions finish early but deep dependency traces are cut off mid-investigation, producing incomplete answers. How should you redesign termination?",
    options: [
      "Raise the cap to 25 iterations so that deep traces have enough room to finish",
      "Ask the agent to estimate up front how many iterations it needs and use that as the cap",
      "End on stop_reason \"end_turn\", keeping a generous cap only as a runaway safeguard",
      "Stop when two consecutive iterations call the same tool, since that indicates the agent is done"
    ],
    answer: [2],
    explanation: "The loop should be driven by stop_reason: continue on \"tool_use\", stop on \"end_turn\". Using an arbitrary iteration cap as the primary stopping mechanism is an anti-pattern; a cap is acceptable only as a runaway safeguard. Raising the cap or letting the model guess its own cap still uses an arbitrary count as the main signal, and repeated tool use is a normal pattern (for example several Grep calls), not a completion indicator."
  },
  {
    id: "d1-003",
    domain: "d1",
    task: "1.1",
    scenario: "s1",
    question: "To save tokens, a developer changed the loop so that after executing a tool it sends a new request containing only the system prompt and the latest tool result. The agent now repeatedly calls get_customer for a customer it already verified and forgets what the customer asked. What is the root cause?",
    options: [
      "The system prompt is too short to keep the agent focused on the customer's original request",
      "Each tool result must be appended to the full conversation history sent next time",
      "The get_customer tool description does not explain that results should be cached between calls",
      "The model needs a higher max_tokens value to retain information from earlier tool calls"
    ],
    answer: [1],
    explanation: "The model is stateless between requests; it only knows what is in the messages sent. Each iteration must include the prior conversation, the assistant's tool_use message, and a user message containing the matching tool_result so Claude can incorporate new information. A longer system prompt or a caching hint in a tool description cannot restore discarded context, and max_tokens limits output length, not memory of earlier turns."
  },
  {
    id: "d1-004",
    domain: "d1",
    task: "1.1",
    scenario: "s3",
    question: "The coordinator's loop checks the model's text for phrases like \"research complete\" or \"I'm done\" to decide when to stop. Occasionally it halts when the model writes \"I'm done with the search phase, now delegating analysis\", and other times it loops forever because the model phrased completion differently. What should you change?",
    options: [
      "Expand the list of completion phrases and match them case-insensitively",
      "Require the model to end every final answer with a unique sentinel token such as [[END]]",
      "Have a second, cheaper model classify each response as finished or unfinished",
      "Base loop control on stop_reason, continuing on \"tool_use\" and ending on \"end_turn\""
    ],
    answer: [3],
    explanation: "Parsing natural-language signals to determine loop termination is an explicit anti-pattern; the API already provides a structured signal in stop_reason. Expanding phrase lists, adding sentinel tokens, or adding a classifier all keep the fragile text-interpretation approach and introduce new failure modes. Using \"tool_use\" vs \"end_turn\" is deterministic and requires no interpretation."
  },
  {
    id: "d1-005",
    domain: "d1",
    task: "1.1",
    scenario: "s4",
    question: "A teammate proposes replacing your agent's tool selection with a hard-coded sequence for every request: Glob, then Grep, then Read the top three matches, then answer. Requests range from \"where is this error message thrown\" to \"explain how the plugin system loads modules\". What is the best assessment?",
    options: [
      "Adopt it, because a fixed sequence is more predictable and easier to test than model-driven choices",
      "Adopt it, but add a second fixed sequence for explanation-style questions",
      "Keep model-driven selection, letting Claude pick each next tool from prior results",
      "Keep model-driven selection, but force Glob as the first call of every request via tool_choice"
    ],
    answer: [2],
    explanation: "Agentic loops are valuable because Claude reasons about which tool to call next based on the context it has accumulated, which suits varied, open-ended exploration requests. A pre-configured decision tree cannot adapt when a Grep hit points to an unexpected module or when no file name pattern is relevant. Forcing a first tool for every request adds rigidity without a business reason; deterministic sequencing should be reserved for steps that genuinely must happen in a fixed order."
  },
  {
    id: "d1-006",
    domain: "d1",
    task: "1.1",
    scenario: "s6",
    question: "You are reviewing the agentic loop that drives your extraction agent (it calls fetch_document, extract_fields and validate_record tools). Which TWO statements describe correct loop behavior? (Select 2)",
    options: [
      "When stop_reason is \"tool_use\", execute every requested tool and send the results back as tool_result blocks matched to their tool_use IDs",
      "When stop_reason is \"end_turn\", treat the response as the agent's final output and exit the loop",
      "When the response contains any text content, treat it as the final answer even if tool calls are also present",
      "Send tool results by rewriting the system prompt with the latest values before the next request",
      "Exit the loop after a fixed number of tool calls per document, regardless of stop_reason"
    ],
    answer: [0, 1],
    explanation: "The loop continues on \"tool_use\" by executing the requested tools and returning their results (linked by tool_use_id) in the conversation, and terminates on \"end_turn\". Treating text content as completion is an anti-pattern because text often accompanies tool calls. Tool results belong in the conversation history, not in a rewritten system prompt, and a fixed call count is an arbitrary stopping mechanism."
  },
  {
    id: "d1-007",
    domain: "d1",
    task: "1.1",
    scenario: "s1",
    question: "Claude sometimes returns two tool_use blocks in one response (get_customer and lookup_order). Your loop executes only the first block and sends back a single tool_result, after which requests start failing or the agent re-requests the missing data. What is the correct handling?",
    options: [
      "Execute only the first tool_use block per turn and let Claude re-request the second one",
      "Add a system prompt rule telling Claude to request exactly one tool per response",
      "Merge both tool outputs into one text block and return it as the result of the first call",
      "Execute every tool_use block and return all matching tool_result blocks together"
    ],
    answer: [3],
    explanation: "Each tool_use block in a response must receive a matching tool_result (identified by its tool_use_id) in the next user message, so the loop must iterate over all requested calls. Executing only one leaves an unanswered call, which breaks the conversation contract. Prompting for one tool per turn sacrifices efficiency to paper over a loop bug, and merging outputs under one ID loses the correspondence between calls and results."
  },
  {
    id: "d1-008",
    domain: "d1",
    task: "1.1",
    scenario: "s3",
    question: "Some generated reports end mid-sentence. Logs show those responses had stop_reason \"max_tokens\", and your loop treats any stop_reason other than \"tool_use\" as successful completion. What is the most appropriate change?",
    options: [
      "Treat only \"end_turn\" as completion and handle \"max_tokens\" as truncation",
      "Append \"Keep your answer short\" to the report subagent's prompt so it never reaches the limit",
      "Detect truncation by checking whether the final character of the text is a period",
      "Treat \"max_tokens\" the same as \"tool_use\" so the loop sends an empty tool result and continues"
    ],
    answer: [0],
    explanation: "Loop control should key off specific stop_reason values: \"end_turn\" signals the model finished, while \"max_tokens\" means output was cut off and needs explicit handling (for example a higher limit or requesting continuation). Treating every non-tool_use value as success hides truncation. Shortening the prompt degrades report quality, punctuation checks are a fragile text heuristic, and sending a fake tool result when no tool was requested is invalid."
  },
  {
    id: "d1-009",
    domain: "d1",
    task: "1.1",
    scenario: "s4",
    question: "When a Bash command run by your productivity agent exits with an error, your loop raises an exception and abandons the task, even though the agent could often recover by adjusting the command. How should the loop handle tool execution failures?",
    options: [
      "Retry the identical command up to three times before abandoning the task",
      "Return the failure to Claude as an error tool_result so it can adapt",
      "Swallow the error and return an empty successful result so the loop keeps running",
      "Stop the loop and ask the engineer to rerun the request with a corrected command"
    ],
    answer: [1],
    explanation: "Tool outcomes, including failures, should be returned to the model as tool results (with the error flagged) so Claude can reason about the next action, such as fixing a path or trying a different approach. Retrying an identical failing command wastes iterations, and hiding the error as an empty success misleads the model into acting on false information. Aborting the task discards the main benefit of an agentic loop, which is adapting to intermediate results."
  },

  // ---------- 1.2 Coordinator-subagent orchestration ----------
  {
    id: "d1-010",
    domain: "d1",
    task: "1.2",
    scenario: "s3",
    question: "After running the system on the topic \"impact of AI on creative industries,\" you observe that each subagent completes successfully: the web search agent finds relevant articles, the document analysis agent summarizes papers correctly, and the synthesis agent produces coherent output. However, the final reports cover only visual arts, completely missing music, writing, and film production. When you examine the coordinator's logs, you see it decomposed the topic into three subtasks: \"AI in digital art creation,\" \"AI in graphic design,\" and \"AI in photography.\" What is the most likely root cause?",
    options: [
      "The synthesis agent lacks instructions for identifying coverage gaps in the findings it receives from other agents.",
      "The coordinator agent's task decomposition is too narrow, resulting in subagent assignments that don't cover all relevant domains of the topic.",
      "The web search agent's queries are not comprehensive enough and need to be expanded to cover more creative industry sectors.",
      "The document analysis agent is filtering out sources related to non-visual creative industries due to overly restrictive relevance criteria."
    ],
    answer: [1],
    explanation: "The coordinator's logs reveal the root cause directly: it decomposed \"creative industries\" into only visual arts subtasks (digital art, graphic design, photography), completely omitting music, writing, and film. The subagents executed their assigned tasks correctly; the problem is what they were assigned. The other options incorrectly blame downstream agents that are working correctly within their assigned scope."
  },
  {
    id: "d1-011",
    domain: "d1",
    task: "1.2",
    scenario: "s3",
    question: "Users increasingly send narrow factual questions such as \"When was the EU AI Act adopted?\" Every query still runs web search, document analysis, synthesis, and report generation, taking several minutes and producing a multi-page report for a one-line answer. What is the best design change?",
    options: [
      "Build a separate lightweight agent and route users to it through a different UI entry point",
      "Instruct the report subagent to shorten its output when the question looks simple",
      "Run all four subagents in parallel instead of in sequence to reduce total latency",
      "Have the coordinator assess query complexity and invoke only the subagents needed"
    ],
    answer: [3],
    explanation: "A core coordinator responsibility is deciding which subagents to invoke based on query complexity, rather than always routing through the full pipeline. A simple factual query may need only a search pass. Shortening the report or parallelizing still pays for unnecessary work, and a separate entry point pushes the routing decision onto users instead of the coordinator."
  },
  {
    id: "d1-012",
    domain: "d1",
    task: "1.2",
    scenario: "s3",
    question: "You run two search subagents in parallel to speed up research on renewable energy policy. Logs show both repeatedly retrieve and summarize the same government reports and news articles, wasting tokens, while some relevant sources are never examined. What should the coordinator do differently?",
    options: [
      "Partition the scope so each subagent gets distinct subtopics or distinct source types",
      "Let the subagents share a results cache so the second one skips already-seen URLs",
      "Run the subagents sequentially so the second can see what the first already covered",
      "Ask the synthesis agent to deduplicate overlapping findings before writing the report"
    ],
    answer: [0],
    explanation: "Partitioning research scope across subagents (distinct subtopics or source types) minimizes duplication at the source while improving coverage. A shared cache only skips identical URLs after the duplicated effort of searching, and it couples subagents outside the coordinator. Sequential execution sacrifices parallelism, and deduplication at synthesis cleans up waste after it happens without fixing the missed sources."
  },
  {
    id: "d1-013",
    domain: "d1",
    task: "1.2",
    scenario: "s3",
    question: "To cut latency, an engineer wired the web search subagent to send its results directly to the synthesis subagent, bypassing the coordinator. Since then, failures are hard to trace, some search errors silently produce empty syntheses, and the coordinator cannot tell which findings reached the report. What is the best recommendation?",
    options: [
      "Keep the direct link but add logging inside each subagent to improve traceability",
      "Merge the search and synthesis subagents into one agent so no hand-off is needed",
      "Restore hub-and-spoke routing so all subagent messages pass through the coordinator",
      "Have the synthesis subagent poll the search subagent for errors before starting its work"
    ],
    answer: [2],
    explanation: "In a hub-and-spoke architecture the coordinator manages all inter-subagent communication, which provides observability, consistent error handling, and controlled information flow. Point-to-point links fragment error handling across agents, which is exactly what is producing silent empty syntheses. Extra logging or polling patches symptoms of the topology, and merging agents abandons specialization."
  },
  {
    id: "d1-014",
    domain: "d1",
    task: "1.2",
    scenario: "s3",
    question: "Reviewers report that syntheses on broad topics often contain obvious gaps, for example a report on battery supply chains with nothing on recycling. Each subagent performs its single pass correctly. Which orchestration pattern best addresses this?",
    options: [
      "Add an instruction to the synthesis prompt to list any topics it believes are missing from the report",
      "Have the coordinator check the synthesis for gaps and re-delegate targeted follow-up research",
      "Double the number of search results each search subagent retrieves on its first pass",
      "Run the entire pipeline twice and merge the two final reports into one"
    ],
    answer: [1],
    explanation: "An iterative refinement loop lets the coordinator inspect synthesis output for gaps and send targeted follow-up work to search and analysis before re-synthesizing. Merely asking synthesis to mention gaps documents the problem without filling it. Retrieving more results or rerunning the whole pipeline adds cost without targeting the specific missing areas."
  },
  {
    id: "d1-015",
    domain: "d1",
    task: "1.2",
    scenario: "s3",
    question: "You are documenting responsibilities in your hub-and-spoke research system. Which TWO responsibilities belong to the coordinator? (Select 2)",
    options: [
      "Decomposing the research question into subtasks and deciding which subagents to invoke",
      "Relying on subagents to read the coordinator's conversation history for their instructions",
      "Letting the synthesis subagent directly instruct the search subagent on follow-up queries",
      "Aggregating subagent results and handling subagent errors in one consistent place",
      "Having each subagent forward partial results to whichever peer it thinks needs them"
    ],
    answer: [0, 3],
    explanation: "The coordinator owns task decomposition, delegation, result aggregation, and error handling, and all inter-subagent communication flows through it. Subagents instructing or forwarding to peers bypasses the hub and loses observability and consistent error handling. Subagents also do not inherit the coordinator's conversation history; their context must be passed explicitly."
  },
  {
    id: "d1-016",
    domain: "d1",
    task: "1.2",
    scenario: "s1",
    question: "Your support coordinator verifies the customer with get_customer and then delegates a billing dispute to a billing subagent. The billing subagent keeps asking the customer to re-confirm their identity and account number, which frustrates users. What is the most likely cause?",
    options: [
      "Subagents have isolated context and never received the verified customer details",
      "The billing subagent's tool list is missing get_customer, so it cannot see the earlier call",
      "The coordinator's system prompt does not tell subagents to trust prior verification",
      "The billing subagent has a lower max_tokens limit, so earlier conversation turns are truncated"
    ],
    answer: [0],
    explanation: "Subagents do not automatically inherit the coordinator's conversation history, so anything they need, such as the verified customer ID and account details, must be passed explicitly in the delegation prompt. Giving the subagent get_customer would just repeat the lookup rather than share the result. Instructions in the coordinator's own system prompt are not visible to the subagent, and max_tokens governs output length, not inherited history."
  },
  {
    id: "d1-017",
    domain: "d1",
    task: "1.2",
    scenario: "s4",
    question: "An engineer asks your agent to \"document how feature flags are evaluated across the monorepo.\" The coordinator spawns subagents for the two services it noticed first, and the resulting document misses four other services that also evaluate flags. Which coordinator change most reliably prevents this?",
    options: [
      "Have the coordinator ask the engineer to list every relevant service before starting",
      "Increase each subagent's tool budget so it can wander into neighboring services",
      "Add a final subagent that scans the whole repository for anything the others missed",
      "Have the coordinator map the full scope first, then derive covering subtasks"
    ],
    answer: [3],
    explanation: "This is an overly narrow decomposition: the coordinator assigned work based on the first things it saw. Mapping the full scope first (for example enumerating services that reference the flag library) and deriving subtasks that collectively cover it fixes the decomposition itself. Asking the user shifts the coordinator's job onto them, letting subagents wander blurs scope boundaries and causes duplication, and a catch-all scanner duplicates effort instead of planning coverage up front."
  },
  {
    id: "d1-018",
    domain: "d1",
    task: "1.2",
    scenario: "s3",
    question: "You added an iterative refinement loop. On some topics the coordinator keeps re-delegating and re-synthesizing for many rounds, with each round changing the report only marginally. What is the best way to make the loop end at the right time?",
    options: [
      "Allow exactly one refinement round for every topic regardless of the gaps found",
      "Let the synthesis subagent decide when to stop by including \"final\" in its output",
      "Stop once the coordinator confirms explicit coverage criteria are met",
      "Stop refining as soon as the report exceeds a target word count"
    ],
    answer: [2],
    explanation: "Refinement should continue \"until coverage is sufficient,\" which requires the coordinator to evaluate output against explicit, checkable coverage criteria (for example each required subtopic supported by independent sources). A fixed single round ignores whether gaps remain, a text marker from synthesis is a natural-language termination signal, and word count measures length rather than coverage."
  },
  {
    id: "d1-019",
    domain: "d1",
    task: "1.2",
    scenario: "s5",
    question: "Your CI review coordinator delegates to security, test-generation, and documentation subagents. For PRs that only change Markdown files, all three still run, and the security and test subagents post low-value comments. Which TWO changes best reflect good coordinator design? (Select 2)",
    options: [
      "Always run all subagents but hide their comments when the PR is documentation-only",
      "Give the coordinator criteria describing when each subagent adds value, rather than a fixed list",
      "Instruct every subagent to post a comment even when it has no findings, for consistency",
      "Let each subagent query the others to decide whether it should run",
      "Have the coordinator inspect the changed files and invoke only the subagents relevant to them"
    ],
    answer: [1, 4],
    explanation: "A coordinator should analyze the request (here, the changed files) and dynamically select which subagents to invoke, guided by criteria about when each one is useful, rather than always running the full pipeline. Forcing comments adds noise, and peer-to-peer negotiation bypasses the hub. Running everything and hiding output still wastes cost and only masks the routing problem."
  },

  // ---------- 1.3 Subagent invocation and context passing ----------
  {
    id: "d1-020",
    domain: "d1",
    task: "1.3",
    scenario: "s3",
    question: "You defined search, analysis, synthesis, and report subagents with AgentDefinitions, but in testing the coordinator never delegates. It performs all the research itself with its own tools and produces shallow reports. Which configuration issue is the most likely cause?",
    options: [
      "The subagent descriptions are written in the second person instead of the third person",
      "The coordinator's allowedTools does not include \"Task\", so it cannot spawn subagents",
      "The subagents' system prompts are longer than the coordinator's system prompt",
      "The coordinator is missing a PostToolUse hook that forwards results to subagents"
    ],
    answer: [1],
    explanation: "Subagents are spawned through the Task tool, so the coordinator's allowedTools must include \"Task\" for delegation to be possible at all. Without it, the coordinator can only use its own tools, which matches the observed behavior. Description phrasing and prompt length affect quality of routing, not whether spawning is possible, and PostToolUse hooks transform tool results rather than enabling delegation."
  },
  {
    id: "d1-021",
    domain: "d1",
    task: "1.3",
    scenario: "s3",
    question: "The coordinator invokes the synthesis subagent with the prompt \"Synthesize the findings we've gathered so far into key themes.\" The synthesis output is generic and sometimes cites sources that were never retrieved. What is the most effective fix?",
    options: [
      "Pass the complete search and analysis outputs directly in the synthesis prompt",
      "Give the synthesis subagent the web search tool so it can gather the findings itself",
      "Add an instruction to the synthesis prompt forbidding it from inventing sources",
      "Configure the synthesis subagent to share memory with the search subagent between invocations"
    ],
    answer: [0],
    explanation: "Subagents do not inherit the coordinator's context or share memory between invocations, so \"the findings we've gathered\" refers to nothing the synthesis subagent can see. The coordinator must pass the prior agents' complete findings in the prompt. Giving synthesis search tools duplicates work and violates role scoping, an anti-hallucination instruction does not supply the missing data, and shared memory between subagents is not how context flows."
  },
  {
    id: "d1-022",
    domain: "d1",
    task: "1.3",
    scenario: "s3",
    question: "Findings reach the synthesis subagent intact, but the final reports frequently attribute claims to the wrong source or omit page numbers. Currently the coordinator passes findings as free-form paragraphs with sources mentioned inline. What change best preserves attribution?",
    options: [
      "Ask the synthesis subagent to be especially careful about citations in its system prompt",
      "Append a numbered bibliography of all sources to the end of the synthesis prompt",
      "Pass findings as structured records separating each claim from its source metadata",
      "Have the report subagent re-search every claim to rediscover its source before publishing"
    ],
    answer: [2],
    explanation: "Using structured data that separates content from metadata (source URL, document name, page number) keeps each claim bound to its source as context moves between agents. A detached bibliography loses the claim-to-source mapping, and \"be careful\" instructions do not create the missing structure. Re-searching every claim is expensive and can attach claims to different sources than the ones actually used."
  },
  {
    id: "d1-023",
    domain: "d1",
    task: "1.3",
    scenario: "s3",
    question: "The coordinator needs results from four independent search subtopics. Traces show it emits one Task call, waits for the result, then emits the next, so total latency is the sum of all four. How should you get the subtopics researched concurrently?",
    options: [
      "Run four separate coordinator instances, each responsible for one subtopic",
      "Have the coordinator emit all four Task tool calls in a single response",
      "Have a single search subagent handle all four subtopics within one invocation",
      "Have the first search subagent spawn the remaining three before it starts searching"
    ],
    answer: [1],
    explanation: "Parallel subagents are spawned by emitting multiple Task tool calls in a single coordinator response rather than across separate turns. Separate coordinator instances fragment orchestration and aggregation, and a single subagent doing everything serializes the work inside one context. Having a subagent spawn peers breaks the hub-and-spoke pattern where the coordinator controls delegation."
  },
  {
    id: "d1-024",
    domain: "d1",
    task: "1.3",
    scenario: "s3",
    question: "The coordinator's prompts to the search subagent are procedural: \"Search for X, open the top 3 results, extract two quotes from each, then stop.\" When the top results are paywalled or off-topic, the subagent dutifully returns poor quotes. What is the best change to the coordinator's delegation prompts?",
    options: [
      "Add more procedural branches covering paywalls, off-topic pages, and empty results",
      "Raise the number of results to open from three to ten to increase the odds of quality sources",
      "Have the coordinator review each search result itself before the subagent extracts quotes",
      "State the research goal and source quality criteria, and let the subagent adapt"
    ],
    answer: [3],
    explanation: "Coordinator prompts should specify research goals and quality criteria rather than step-by-step procedures, so the subagent can adapt when results do not match expectations. Adding branches tries to anticipate every case and stays brittle, opening more results does not ensure relevance, and having the coordinator vet each result defeats the purpose of delegation."
  },
  {
    id: "d1-025",
    domain: "d1",
    task: "1.3",
    scenario: "s4",
    question: "You define three subagents with AgentDefinitions: \"helper1\" (description: \"Helps with code\"), \"helper2\" (\"Assists with tasks\"), and \"helper3\" (\"Code helper\"). The main agent routinely delegates test-file discovery to the dependency-tracing subagent and vice versa. What is the most effective first fix?",
    options: [
      "Rewrite each description to state the subagent's specialty and when it should be used",
      "Merge the three subagents into one general helper with all of their tools",
      "Add a routing table to the main agent's system prompt mapping keywords to subagent names",
      "Give every subagent the same full tool set so misrouting no longer matters"
    ],
    answer: [0],
    explanation: "The AgentDefinition description is what the delegating agent uses to decide which subagent fits a task, so vague, overlapping descriptions cause misrouting. Clear descriptions of each subagent's purpose and when to use it address the root cause. Merging loses specialization, a keyword table is brittle and duplicates what descriptions should convey, and giving every subagent all tools removes scoping without fixing routing."
  },
  {
    id: "d1-026",
    domain: "d1",
    task: "1.3",
    scenario: "s4",
    question: "You are adding a read-only \"legacy-explainer\" subagent that analyzes old modules and returns a summary to the main agent. Which TWO elements should its AgentDefinition specify? (Select 2)",
    options: [
      "A setting that lets it inherit the main agent's full conversation history automatically",
      "A tool restriction limiting it to Read, Grep, and Glob so it cannot modify files",
      "A description stating that it explains legacy modules and when the main agent should delegate to it",
      "\"Task\" in its tools so it can read the main agent's context when it needs more detail",
      "A shared memory store so later invocations remember what earlier invocations analyzed"
    ],
    answer: [1, 2],
    explanation: "An AgentDefinition configures a subagent's description, system prompt, and tool restrictions; a clear description drives delegation and a read-only tool set enforces its role. Subagents do not inherit the parent's history or share memory between invocations; needed context is passed explicitly in the prompt. The Task tool spawns subagents and does not provide access to a parent's context."
  },
  {
    id: "d1-027",
    domain: "d1",
    task: "1.3",
    scenario: "s1",
    question: "Your coordinator invokes a returns-policy subagent twice in one conversation: first to assess item A, later to assess item B from the same order. On the second invocation the subagent re-derives facts it established the first time and occasionally contradicts its earlier conclusion. What explains this and how should you address it?",
    options: [
      "The subagent's context window filled up; switch it to a model with a larger context window",
      "Invocations do not share memory; pass the relevant prior conclusions in the second prompt",
      "The subagent is non-deterministic; lower its temperature so both invocations reach the same answer",
      "The second invocation ran in parallel with another; serialize all subagent calls"
    ],
    answer: [1],
    explanation: "Each subagent invocation starts with only what is in its prompt; nothing carries over automatically between invocations. If the second assessment depends on earlier conclusions, the coordinator must pass them explicitly. A larger context window cannot recover state that was never provided, lowering temperature does not supply missing facts, and serializing calls does not create shared memory."
  },
  {
    id: "d1-028",
    domain: "d1",
    task: "1.3",
    scenario: "s4",
    question: "After an agent spends a long session analyzing a payment module, the team wants to try two different refactoring designs without re-running the analysis, and without one design's exploratory edits polluting the other. Which approach fits best?",
    options: [
      "Continue in the same session and ask the agent to evaluate both designs one after the other",
      "Start two new sessions and paste the original task description into each",
      "Fork the session from the shared analysis baseline and explore one design in each branch",
      "Ask the agent to write both designs into one file and compare them side by side"
    ],
    answer: [2],
    explanation: "Fork-based session management creates independent branches from a shared analysis baseline, so each design builds on the same understanding without cross-contamination. Exploring both in one session lets the first design's context bias the second. Fresh sessions with only the task description throw away the expensive analysis, and writing both designs into one file is a comparison artifact rather than isolated exploration."
  },
  {
    id: "d1-029",
    domain: "d1",
    task: "1.3",
    scenario: "s3",
    question: "You are designing what the coordinator passes to the synthesis subagent after search and analysis finish. Which TWO practices are correct? (Select 2)",
    options: [
      "Include the complete findings from the search and analysis subagents directly in the prompt",
      "Represent each finding with separate fields for the claim and for its source metadata",
      "Pass only a one-paragraph summary written by the coordinator to save tokens",
      "Pass a reference to the coordinator's session so synthesis can look up findings itself",
      "Rely on the synthesis subagent remembering findings from its previous invocation"
    ],
    answer: [0, 1],
    explanation: "The synthesis subagent only knows what is in its prompt, so complete findings from prior agents must be included, in a structured form that keeps claims separate from metadata such as URLs and page numbers to preserve attribution. A coordinator-written summary drops detail and source mappings. Subagents cannot browse the parent's session or remember earlier invocations."
  },

  // ---------- 1.4 Enforcement and handoff ----------
  {
    id: "d1-030",
    domain: "d1",
    task: "1.4",
    scenario: "s1",
    question: "Production data shows that in 12% of cases, your agent skips get_customer entirely and calls lookup_order using only the customer's stated name, occasionally leading to misidentified accounts and incorrect refunds. What change would most effectively address this reliability issue?",
    options: [
      "Add a programmatic prerequisite that blocks lookup_order and process_refund calls until get_customer has returned a verified customer ID.",
      "Enhance the system prompt to state that customer verification via get_customer is mandatory before any order operations.",
      "Add few-shot examples showing the agent always calling get_customer first, even when customers volunteer order details.",
      "Implement a routing classifier that analyzes each request and enables only the subset of tools appropriate for that request type."
    ],
    answer: [0],
    explanation: "When a specific tool sequence is required for critical business logic (like verifying customer identity before processing refunds), programmatic enforcement provides deterministic guarantees that prompt-based approaches cannot. Strengthening the system prompt or adding few-shot examples relies on probabilistic LLM compliance, which is insufficient when errors have financial consequences. A routing classifier addresses tool availability rather than tool ordering, which is not the actual problem."
  },
  {
    id: "d1-031",
    domain: "d1",
    task: "1.4",
    scenario: "s1",
    question: "After extensive prompt tuning, your agent verifies identity before processing refunds in 99.6% of conversations. Compliance requires identity verification before every financial operation, without exception. What is the most appropriate next step?",
    options: [
      "Keep tuning the prompt and add more examples until the measured rate reaches 100%",
      "Accept the 0.4% gap and have a human audit a weekly sample of refunds",
      "Have the agent restate the verification rule to itself at the start of every turn",
      "Add a programmatic gate rejecting process_refund without a verified customer ID"
    ],
    answer: [3],
    explanation: "Prompt instructions alone always carry a non-zero failure rate, so when deterministic compliance is required the rule must be enforced in code, for example a prerequisite gate on process_refund. More prompt tuning or self-reminders can only push the probability closer to 100% without guaranteeing it. Auditing after the fact detects violations but does not prevent unauthorized refunds."
  },
  {
    id: "d1-032",
    domain: "d1",
    task: "1.4",
    scenario: "s1",
    question: "When the agent escalates, the human agent receives only the message \"Customer needs help with a refund.\" Human agents cannot see the conversation transcript and spend several minutes re-asking questions the AI already resolved. What is the best improvement?",
    options: [
      "Give human agents access to the complete raw transcript and all tool logs for each escalated case",
      "Have escalate_to_human send a structured summary: customer ID, root cause, amount, next step",
      "Ask the customer to summarize their issue again just before the handoff happens",
      "Instruct the agent to write a longer, more detailed free-text message when escalating"
    ],
    answer: [1],
    explanation: "Human agents who lack the transcript need a structured handoff that captures the essentials: who the customer is, what was found, what is at stake, and what the AI recommends. Dumping raw transcripts and tool logs forces humans to dig for those facts, and re-asking the customer is exactly the friction to eliminate. A longer free-text message is better than nothing but is inconsistent and easy to omit key fields from."
  },
  {
    id: "d1-033",
    domain: "d1",
    task: "1.4",
    scenario: "s1",
    question: "A customer writes: \"My blender from order #4471 arrived cracked, I was charged twice for order #4502, and I'd like to update my shipping address.\" The agent currently addresses only the first issue and ends the turn. How should the agent handle messages like this?",
    options: [
      "Ask the customer to submit a separate request for each of the three issues",
      "Address the issues strictly one per turn, waiting for confirmation before moving on",
      "Split it into distinct items, investigate each with shared context, then resolve together",
      "Escalate any message containing more than one issue, since multi-issue cases are inherently complex"
    ],
    answer: [2],
    explanation: "Multi-concern requests should be decomposed into distinct items, each investigated (in parallel where possible) using the shared customer context, and then synthesized into a single coherent resolution. Making the customer resubmit or confirm each issue separately hurts first-contact resolution. Escalating merely because there are multiple issues confuses quantity with complexity; each item here is routine."
  },
  {
    id: "d1-034",
    domain: "d1",
    task: "1.4",
    scenario: "s1",
    question: "You are defining the handoff payload that escalate_to_human sends to the human queue. Human agents do not see the conversation. Which TWO items should the payload include? (Select 2)",
    options: [
      "The verified customer ID and the order or account identifiers involved",
      "A copy of the system prompt so the human understands the agent's instructions",
      "The complete raw JSON output of every tool call made during the conversation",
      "The agent's self-reported confidence score for its diagnosis on a 1-10 scale",
      "The root cause the agent identified and its recommended action, such as a specific refund amount"
    ],
    answer: [0, 4],
    explanation: "A structured handoff should let a human act without the transcript: identify the customer and affected orders, understand the root cause, and see the recommended action and amounts. Raw tool output buries the key facts in noise, self-reported confidence is poorly calibrated and does not help the human act, and the system prompt is irrelevant to resolving the case."
  },
  {
    id: "d1-035",
    domain: "d1",
    task: "1.4",
    scenario: "s6",
    question: "Your extraction agent has tools extract_invoice, validate_invoice, and post_to_erp. Downstream finance discovered several ERP records that never passed validation; logs show the agent occasionally calls post_to_erp right after extraction when the data \"looked clean.\" What is the most reliable fix?",
    options: [
      "Block post_to_erp in code until validate_invoice has passed for that same invoice",
      "Rename post_to_erp to post_validated_invoice_to_erp so its name implies the prerequisite",
      "Add a system prompt section explaining that validation is mandatory before posting",
      "Remove validate_invoice and perform validation inside the ERP system after posting"
    ],
    answer: [0],
    explanation: "Posting unvalidated financial records is a high-stakes ordering violation, so it should be enforced with a programmatic prerequisite that blocks the downstream call until the validation step has succeeded for that document. Renaming the tool or strengthening the prompt still depends on probabilistic compliance. Moving validation after posting lets bad data reach the ERP, which is the very failure you are trying to prevent."
  },
  {
    id: "d1-036",
    domain: "d1",
    task: "1.4",
    scenario: "s4",
    question: "Your codebase exploration agent sometimes jumps straight into Grep without first reading the repository's ARCHITECTURE.md, which the team prefers but which does not affect correctness; the agent still finds what it needs. A teammate proposes a hook that blocks Grep until ARCHITECTURE.md has been read. What is the best assessment?",
    options: [
      "Build the hook, because every preferred workflow ordering should be enforced deterministically",
      "Build the hook, but make it block all tools rather than only Grep for consistency",
      "Remove ARCHITECTURE.md from the repository so the agent cannot skip it",
      "Use prompt guidance; programmatic gates are for orderings where deviations cause real harm"
    ],
    answer: [3],
    explanation: "Programmatic enforcement is warranted when deterministic compliance is required, such as identity verification before financial operations. For a soft preference whose occasional violation is harmless, prompt-based guidance is proportionate and keeps the agent free to adapt. Blocking tools here adds rigidity and maintenance cost without a corresponding risk, and deleting the document removes useful context."
  },
  {
    id: "d1-037",
    domain: "d1",
    task: "1.4",
    scenario: "s1",
    question: "You implemented a gate that blocks lookup_order until get_customer has returned a verified customer ID. When the gate blocks a call, what should it return to the agent?",
    options: [
      "Nothing; silently drop the call so the agent's loop simply continues",
      "An error result stating a verified customer is required first, so the agent calls get_customer",
      "A generic \"Operation failed\" error, to avoid exposing internal workflow rules or policies to the model",
      "A message that ends the conversation and routes the customer to a human agent"
    ],
    answer: [1],
    explanation: "A blocked call should return a clear, specific error explaining which prerequisite is missing so the agent can recover by verifying the customer and retrying. Silently dropping the call leaves the agent without a result and confused about state. A generic failure gives the agent nothing to act on, and ending the conversation turns a recoverable ordering slip into an unnecessary escalation."
  },
  {
    id: "d1-038",
    domain: "d1",
    task: "1.4",
    scenario: "s1",
    question: "A customer raises three issues: a late delivery credit and a wrong-size exchange, both clearly covered by policy, plus a request to waive a restocking fee that policy does not address. What is the best way for the agent to handle this conversation?",
    options: [
      "Escalate the entire conversation, since one of the three issues needs a human",
      "Resolve all three autonomously, applying the closest matching policy to the restocking fee waiver",
      "Resolve the two covered issues and escalate only the fee waiver with a structured handoff",
      "Ask the customer to choose which single issue they want handled in this conversation"
    ],
    answer: [2],
    explanation: "Decomposing the request lets the agent resolve the routine items within its capability while escalating only the item that falls into a policy gap, with a structured handoff describing that item. Escalating everything sacrifices first-contact resolution on easy items, and inventing a policy interpretation for the gap risks an unauthorized decision. Making the customer pick one issue creates avoidable repeat contacts."
  },

  // ---------- 1.5 Hooks ----------
  {
    id: "d1-039",
    domain: "d1",
    task: "1.5",
    scenario: "s1",
    question: "get_customer returns account creation dates as Unix timestamps, lookup_order returns ISO 8601 strings, and a legacy shipping tool returns numeric status codes (e.g., 3 for \"delivered\"). The agent sometimes miscalculates whether an order is within the 30-day return window. What is the most reliable fix?",
    options: [
      "Add a system prompt section explaining how to convert each date format and status code",
      "Normalize dates and status codes in a PostToolUse hook before the model sees them",
      "Add few-shot examples showing the agent correctly comparing Unix and ISO dates",
      "Ask the agent to restate every date in ISO 8601 format before reasoning about it"
    ],
    answer: [1],
    explanation: "PostToolUse hooks intercept tool results and can transform heterogeneous formats into one consistent representation deterministically before the model reasons about them. Prompt explanations, few-shot examples, and self-conversion all rely on the model performing conversions correctly every time, which is exactly what is failing. Normalizing in code removes the error source rather than coaching around it."
  },
  {
    id: "d1-040",
    domain: "d1",
    task: "1.5",
    scenario: "s1",
    question: "Policy requires refunds above $500 to be approved by a human. The system prompt states this clearly, yet audits find the agent occasionally processes refunds of $600-$800 when customers are persuasive. What is the most effective control?",
    options: [
      "Rewrite the policy statement in the system prompt in capital letters and repeat it at the end",
      "Lower the refund limit stated in the prompt to $400 to create a safety margin",
      "Use a hook on process_refund that blocks amounts over $500 and routes to escalation",
      "Add a post-conversation review job that flags refunds over $500 for reversal"
    ],
    answer: [2],
    explanation: "A tool call interception hook enforces the threshold deterministically: any process_refund above $500 is blocked and routed to the human escalation workflow. Emphasis or a lower stated limit are still prompt-based and remain probabilistic under customer pressure. After-the-fact review detects violations only once money has moved, which is what the policy is meant to prevent."
  },
  {
    id: "d1-041",
    domain: "d1",
    task: "1.5",
    scenario: "s4",
    question: "Your agent uses a community Jira MCP server and a community CI MCP server. Jira returns status as strings (\"Done\"), CI returns build status as integers, and both use different timestamp formats. The agent's weekly summaries mislabel failed builds as passing. You do not maintain either server. Where is the best place to fix this?",
    options: [
      "Fork both community servers and change their output formats to match each other",
      "Document the CI integer codes in CLAUDE.md so the agent can look them up when needed",
      "Ask the agent to call each tool twice and compare results before summarizing",
      "Add a PostToolUse hook mapping both servers' outputs to one consistent format"
    ],
    answer: [3],
    explanation: "A PostToolUse hook normalizes heterogeneous tool outputs in your own agent before the model processes them, without taking ownership of third-party servers. Forking community servers creates ongoing maintenance burden for a presentation concern. Documenting codes still relies on the model applying them correctly every time, and repeated calls return the same confusing format."
  },
  {
    id: "d1-042",
    domain: "d1",
    task: "1.5",
    scenario: "s4",
    question: "Your developer productivity agent runs Bash and integrates internal MCP servers. Which TWO requirements should be implemented with hooks rather than prompt instructions? (Select 2)",
    options: [
      "Never execute Bash commands that delete files outside the project workspace",
      "Prefer Grep over Read when first locating where a function is defined",
      "Redact API keys and secrets from every tool result before the model sees it",
      "Keep explanations of legacy code concise and avoid unnecessary jargon",
      "Mention the relevant file path when describing where a bug is located"
    ],
    answer: [0, 2],
    explanation: "Hooks are the right tool when a rule needs a deterministic guarantee: blocking destructive commands requires intercepting outgoing tool calls, and redacting secrets requires transforming tool results before the model processes them. Tool preferences, explanation style, and citation habits are guidance where occasional deviation is acceptable, so prompt instructions are proportionate."
  },
  {
    id: "d1-043",
    domain: "d1",
    task: "1.5",
    scenario: "s1",
    question: "Your hook now blocks process_refund calls above $500. In testing, after a block the agent tells the customer \"Something went wrong, please try again later,\" and the case is never escalated. What should the hook return when it blocks a call?",
    options: [
      "A reason saying the amount exceeds the limit and the case should go to escalate_to_human",
      "A silent success response so the customer conversation is not disrupted by the block",
      "A generic error code, since the model does not need to know the business rule",
      "An automatic refund of exactly $500, with the remainder left for the customer to request later"
    ],
    answer: [0],
    explanation: "Interception hooks should not just block policy-violating actions but redirect to the alternative workflow, so the result should tell the agent why the call was blocked and what to do instead. A fake success misleads the agent and the customer, and a generic error is what produced the dead-end response. Partially refunding unilaterally changes the outcome without human approval."
  },
  {
    id: "d1-044",
    domain: "d1",
    task: "1.5",
    scenario: "s6",
    question: "Your extraction agent calls an OCR MCP tool that returns monetary amounts in mixed locale formats (\"1.234,56\" in some documents and \"1,234.56\" in others). Downstream validation frequently fails because totals are misread. Prompt instructions to \"interpret locale correctly\" reduced but did not eliminate errors. What is the most robust next step?",
    options: [
      "Add many more few-shot examples of European and US number formats to the extraction prompt",
      "Retry the extraction whenever validation fails, appending the validation error message",
      "Use a PostToolUse hook to normalize amounts to one canonical format using the document's detected locale",
      "Ask the model to output both interpretations of every amount and let downstream choose"
    ],
    answer: [2],
    explanation: "When a tool returns heterogeneous formats, normalizing them deterministically in a PostToolUse hook before the model processes them removes the ambiguity at its source. More examples and retries still rely on probabilistic interpretation and add cost. Emitting both interpretations pushes the ambiguity onto downstream systems that are even less equipped to resolve it."
  },
  {
    id: "d1-045",
    domain: "d1",
    task: "1.5",
    scenario: "s3",
    question: "Your legal team maintains a list of domains that must never be used as sources (known content farms). The web search subagent's prompt lists them, but some reports still cite those domains. What is the most effective change?",
    options: [
      "Move the domain list to the top of the subagent's system prompt and mark it as critical",
      "Ask the synthesis subagent to drop any citations from listed domains during synthesis",
      "Add few-shot examples showing the search subagent skipping results from listed domains",
      "Use a hook that intercepts fetch tool calls and blocks requests to listed domains"
    ],
    answer: [3],
    explanation: "When a business rule requires guaranteed compliance, a hook that intercepts outgoing tool calls and blocks disallowed domains enforces it deterministically. Reordering the prompt or adding examples keeps compliance probabilistic. Filtering at synthesis is another prompt-dependent step and lets content from banned sources influence findings before removal."
  },
  {
    id: "d1-046",
    domain: "d1",
    task: "1.5",
    scenario: "s2",
    question: "Your team's CLAUDE.md says \"Never modify files in db/migrations/; create a new migration instead.\" A few times per month Claude Code still edits an existing migration while fixing a bug, which breaks deployed environments. What is the most effective way to guarantee this rule?",
    options: [
      "Configure a PreToolUse hook that blocks Edit and Write calls targeting db/migrations/",
      "Move the rule from CLAUDE.md into each developer's ~/.claude/CLAUDE.md",
      "Repeat the rule in a path-specific rule file so it loads when migration files are open",
      "Require developers to review every diff that Claude Code produces in the migrations folder"
    ],
    answer: [0],
    explanation: "Instructions in CLAUDE.md or rule files are prompt-based guidance with a non-zero failure rate; a hook that intercepts tool calls before execution can block edits to protected paths deterministically. Moving the rule to user-level config only makes it less consistently shared. Manual review helps catch violations but relies on people noticing, rather than preventing the edit."
  },

  // ---------- 1.6 Task decomposition ----------
  {
    id: "d1-048",
    domain: "d1",
    task: "1.6",
    scenario: "s4",
    question: "An engineer asks the agent to \"add comprehensive tests to this legacy billing service,\" which has 200+ files and almost no existing tests. Which decomposition approach is most effective?",
    options: [
      "Generate tests file by file in alphabetical order until every file in the service has at least one test",
      "Map structure, find high-impact areas, then follow a prioritized plan that adapts as you go",
      "Ask the engineer to write a detailed per-file test plan before the agent starts",
      "Write one large integration test that exercises the service end to end"
    ],
    answer: [1],
    explanation: "Open-ended tasks like this benefit from adaptive decomposition: understand the structure first, focus on the highest-impact code, and revise the plan as dependencies and test seams are discovered. Alphabetical coverage spends effort evenly regardless of risk and ignores dependencies. Pushing planning to the engineer defeats the purpose, and a single end-to-end test is not comprehensive coverage."
  },
  {
    id: "d1-049",
    domain: "d1",
    task: "1.6",
    scenario: "s5",
    question: "Every PR in your pipeline must be checked for the same aspects: security issues, error handling, and test coverage of changed code. Results must be consistent from one PR to the next. Which decomposition pattern fits best?",
    options: [
      "A dynamic plan where the agent decides at runtime which aspects seem worth checking",
      "A single prompt asking for all aspects at once, with the aspects listed as bullet points",
      "A fixed sequential pipeline (prompt chaining) with a focused step per aspect",
      "An open-ended investigation that follows whichever issue it notices first"
    ],
    answer: [2],
    explanation: "Prompt chaining suits predictable, multi-aspect reviews: each step is focused on one aspect and every aspect always runs, which yields consistent results. Dynamic or open-ended decomposition is valuable for exploratory tasks but can skip required checks. A single combined prompt dilutes attention across aspects and tends to produce uneven depth."
  },
  {
    id: "d1-050",
    domain: "d1",
    task: "1.6",
    scenario: "s4",
    question: "An engineer asks the agent to find out why a nightly data job intermittently fails, with no clear error pattern. Which decomposition strategy is most appropriate?",
    options: [
      "A fixed chain that always inspects logs, then config, then code, then dependencies, regardless of findings",
      "A single pass that reads every file in the job's directory before forming any hypothesis",
      "A predefined checklist of the ten most common causes of job failures, checked in order",
      "An adaptive investigation that generates the next subtasks based on what each step reveals"
    ],
    answer: [3],
    explanation: "Open-ended investigations benefit from dynamic decomposition where each discovery shapes the next subtasks, for example a timeout in logs leading to an upstream dependency. Fixed chains and checklists spend effort on steps that intermediate findings have already ruled out. Reading every file up front wastes context instead of building understanding incrementally."
  },
  {
    id: "d1-051",
    domain: "d1",
    task: "1.6",
    scenario: "s6",
    question: "Which TWO workloads in your extraction platform are best suited to a fixed sequential pipeline (prompt chaining) rather than dynamic decomposition? (Select 2)",
    options: [
      "Exploring an unfamiliar archive of scanned documents to discover what kinds of data it contains",
      "For every contract: classify contract type, then extract clauses for that type, then summarize obligations",
      "Investigating why extraction accuracy dropped last week across an unknown mix of new document sources",
      "For every invoice: extract line items, then validate totals, then map fields to the ERP format",
      "Diagnosing why one customer's purchase orders produce null fields that other customers' do not"
    ],
    answer: [1, 3],
    explanation: "Prompt chaining fits predictable, repeatable workflows where the same ordered steps apply to every item, like the invoice and contract pipelines. Investigating an accuracy drop, exploring an unknown archive, and diagnosing a customer-specific anomaly are open-ended tasks where the next step depends on what is found, so adaptive decomposition is more effective."
  },
  {
    id: "d1-052",
    domain: "d1",
    task: "1.6",
    scenario: "s3",
    question: "For the topic \"barriers to heat pump adoption,\" the coordinator drafts five subtasks up front and executes them without revision. Early search results reveal that installer workforce shortages are a dominant barrier, but no subtask covers it, so the report barely mentions it. What should change?",
    options: [
      "Let the coordinator revise or add subtasks based on intermediate findings",
      "Have the coordinator draft ten subtasks up front instead of five to cover more ground",
      "Instruct the search subagent to stay strictly within its assigned subtask",
      "Ask the report subagent to add a section on any important theme it notices"
    ],
    answer: [0],
    explanation: "Open-ended research benefits from adaptive investigation plans that generate new subtasks as discoveries are made. A larger fixed plan still cannot anticipate unexpected findings. Constraining the search subagent further suppresses the very signal that should reshape the plan, and asking the report subagent to fill gaps happens too late, without supporting research."
  },
  {
    id: "d1-053",
    domain: "d1",
    task: "1.6",
    scenario: "s5",
    question: "To make reviews \"smarter,\" your team replaced a fixed review chain (security, then error handling, then tests) with a single agent that decides what to check for each PR. Now some PRs that touch authentication code get no security analysis. What is the best course of action?",
    options: [
      "Keep the dynamic agent and add a prompt line saying security is always important",
      "Return to a fixed chain for the required aspects, since each must run on every PR",
      "Keep the dynamic agent but run it three times and union the findings",
      "Switch to a larger model so the dynamic agent makes better decisions about what to check"
    ],
    answer: [1],
    explanation: "When every PR must be checked for a known set of aspects, a fixed sequential pipeline guarantees each aspect runs and produces consistent results; dynamic decomposition is for open-ended investigation. A prompt reminder keeps coverage probabilistic, repeated runs add cost without guaranteeing the check happens, and a larger model does not change the decomposition pattern's mismatch with the task."
  },

  // ---------- 1.7 Sessions, resumption, forking ----------
  {
    id: "d1-054",
    domain: "d1",
    task: "1.7",
    scenario: "s2",
    question: "You spent Monday afternoon in Claude Code investigating a memory leak in the caching layer, naming the session \"cache-leak\". On Tuesday nothing in the repository has changed and you want to continue exactly where you left off. What should you do?",
    options: [
      "Start a new session and ask Claude to re-investigate the caching layer from scratch",
      "Paste Monday's final message into a new session as the opening prompt",
      "Resume the named session with --resume cache-leak and continue the investigation",
      "Run /compact in a new session to load the previous session's context"
    ],
    answer: [2],
    explanation: "Named session resumption with --resume continues a specific prior conversation with its context intact, which is ideal when that context is still valid. Starting over wastes the prior investigation, and pasting the last message captures only a fraction of what was learned. /compact summarizes the current session's context; it does not load a different session."
  },
  {
    id: "d1-055",
    domain: "d1",
    task: "1.7",
    scenario: "s4",
    question: "Your agent has completed a thorough analysis of a legacy order service. The team wants to compare two testing strategies, characterization tests versus contract tests, each built on that same analysis and explored independently. What is the best approach?",
    options: [
      "Use fork_session to branch from the analysis baseline, one branch per strategy",
      "Ask the agent to explore both strategies in the same session and compare at the end",
      "Run the analysis again in two fresh sessions so each strategy starts clean",
      "Explore one strategy now and resume the session later to try the other one"
    ],
    answer: [0],
    explanation: "fork_session creates independent branches from a shared baseline, so both strategies benefit from the completed analysis without influencing each other. Exploring both in one session lets the first strategy's decisions bleed into the second. Re-running the analysis is wasteful, and resuming the same session after exploring one strategy carries that exploration into the second."
  },
  {
    id: "d1-056",
    domain: "d1",
    task: "1.7",
    scenario: "s2",
    question: "You are resuming a named Claude Code session in which Claude analyzed the authentication module. Since then, a teammate merged changes to two files in that module (token_refresh.py and session_store.py); everything else is unchanged. What is the most effective way to proceed?",
    options: [
      "Resume and continue as before, since Claude will notice the changes when it next reads files",
      "Discard the session and start a fresh full exploration of the authentication module",
      "Resume and ask Claude to re-read every file in the authentication module before continuing",
      "Resume and tell Claude exactly which two files changed so it re-analyzes just those"
    ],
    answer: [3],
    explanation: "When prior context is mostly valid, resuming and informing the agent about the specific changed files enables targeted re-analysis without full re-exploration. Without that notice, Claude may keep reasoning from stale tool results for those files. Starting fresh or re-reading the whole module discards or redoes analysis that is still accurate."
  },
  {
    id: "d1-057",
    domain: "d1",
    task: "1.7",
    scenario: "s4",
    question: "Three weeks ago an agent session mapped the data access layer of a service. Since then a large refactor rewrote most of those files and renamed several modules. An engineer wants to continue that work. What is the most reliable way to start?",
    options: [
      "Resume the old session and ask the agent to be careful about outdated information",
      "Start a new session seeded with a structured summary, then re-explore the changed code",
      "Resume the old session and list every changed file so the agent can re-read them one by one",
      "Fork the old session so the stale context is kept separate from new work"
    ],
    answer: [1],
    explanation: "When most prior tool results are stale, starting fresh with an injected structured summary is more reliable than resuming, because the old session's context is full of outdated file contents the model may keep trusting. Cautioning the agent does not remove the stale data. Listing changes works when changes are few, not after a sweeping refactor, and forking still inherits the same stale baseline."
  },
  {
    id: "d1-058",
    domain: "d1",
    task: "1.7",
    scenario: "s2",
    question: "Which TWO situations are better served by starting a new Claude Code session with an injected summary than by resuming the prior session? (Select 2)",
    options: [
      "You want to pick up yesterday's named investigation and nothing has been committed since",
      "The database schema the prior session inspected has since been migrated to a new design",
      "You paused for a lunch break and no files in the repository changed",
      "A large merge rewrote most of the files the prior session had read and analyzed",
      "One helper file was renamed and you can tell Claude the old and new names"
    ],
    answer: [1, 3],
    explanation: "Starting fresh with a structured summary is more reliable when the prior session's tool results are largely stale, as after a sweeping merge or a schema migration. When nothing has changed, resuming keeps valid context at no cost. A single rename is a small, specific change best handled by resuming and informing the session about it."
  },
  {
    id: "d1-059",
    domain: "d1",
    task: "1.7",
    scenario: "s3",
    question: "The coordinator has finished a costly literature analysis on urban flood resilience. Stakeholders want two report variants built on that analysis: one emphasizing infrastructure investment, the other nature-based solutions, each developed independently. Which approach best fits?",
    options: [
      "Run the full research pipeline twice with different emphasis instructions",
      "Fork the session after the analysis so each variant develops independently",
      "Generate both variants sequentially in the same session, the second after the first",
      "Generate one combined report and ask a human editor to split it into two variants"
    ],
    answer: [1],
    explanation: "Forking from a shared analysis baseline lets both variants reuse the expensive research while keeping their development independent. Re-running the pipeline duplicates cost and may yield different underlying findings for each variant. Generating sequentially in one session lets the first variant's framing influence the second, and manual splitting does not produce two independently developed reports."
  },
  {
    id: "d1-060",
    domain: "d1",
    task: "1.7",
    scenario: "s1",
    question: "A customer returns two days after a conversation in which the agent looked up three orders and started a replacement. Since then, one order shipped and a refund on another was completed by a human. Your system can either resume the old agent session or start a new one. What is the most reliable approach?",
    options: [
      "Resume the old session as-is so the agent has the full history of the earlier lookups",
      "Resume the old session and instruct the agent to assume order statuses may have changed",
      "Start a new session with no history and ask the customer to explain everything again",
      "Start a new session with a structured case summary and re-query current order state"
    ],
    answer: [3],
    explanation: "The old session's lookup_order results are stale, so resuming risks the agent acting on outdated statuses. A new session injected with a structured summary (customer ID, issues, actions already taken) preserves what matters while the agent fetches fresh data. A vague caution does not identify which facts are stale, and starting with no history forces the customer to repeat themselves."
  }
]);
