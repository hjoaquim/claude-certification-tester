KB.add("claude-associate-foundations", [
  // ---------------- 1.1 Prompt Construction ----------------
  {
    id: "d1-001",
    domain: "d1",
    task: "1.1",
    scenario: "s1",
    question: "An operations lead types \"Write an update about the warehouse migration\" into a new chat. The result is a generic two-paragraph note that could apply to any company. She needs a status update for the executive team covering schedule slippage, budget impact and the decision she needs from them by Friday. Which revision of the prompt will most likely produce a fit-for-purpose first draft?",
    options: [
      "Ask Claude to make the update \"more specific and professional\" and to use a confident executive tone throughout",
      "State the audience, the purpose, the facts for each topic, the decision due Friday, and the length and format",
      "Switch to the most capable model in the model selector and resend the original one-line prompt unchanged",
      "Paste three previous executive update emails from other company projects and ask Claude to write something similar in style and length for the migration"
    ],
    answer: [1],
    explanation: "A fit-for-purpose first draft depends on Description: audience, purpose, content facts, the ask, and format. Supplying those closes the gap that produced generic output. Asking for \"more specific\" text does not give Claude the specifics it lacks. A stronger model cannot invent facts about her migration that were never provided. Example emails from other projects show style but still leave out the schedule, budget and decision details that make this update useful."
  },
  {
    id: "d1-002",
    domain: "d1",
    task: "1.1",
    scenario: "s1",
    question: "A high-school curriculum coordinator asks Claude to draft a reading-comprehension quiz on a short story she uploads. She knows her students read below grade level, the quiz must fit a 20-minute class block, and the department requires a mix of recall and inference questions. Which element is most important to add to her prompt that Claude cannot infer from the uploaded story alone?",
    options: [
      "A request that Claude carefully read the entire uploaded story before writing any quiz questions",
      "An instruction to format the quiz in a clean, attractive layout suitable for printing and copying",
      "A role statement asking Claude to act as an award-winning high-school English teacher with decades of classroom experience",
      "The students' reading level, the 20-minute limit, and the recall-versus-inference mix"
    ],
    answer: [3],
    explanation: "Claude can read the story, but it has no way of knowing the class context: reading level, time limit and department rules are exactly the context Claude does not have by default. Asking Claude to read the story carefully adds nothing it would not already do. Layout preferences matter less than content constraints. A role statement can help tone, but an impressive persona does not supply the specific constraints that make the quiz usable for this class."
  },
  {
    id: "d1-003",
    domain: "d1",
    task: "1.1",
    scenario: "s1",
    question: "A marketing manager wants Claude to produce product descriptions that her team will paste directly into an e-commerce spreadsheet with columns for title, short description (under 160 characters) and three bullet features. Which prompt addition best ensures the output can be used without reformatting?",
    options: [
      "Specify the exact structure: one row per product, the three named fields, the limit, and a sample row",
      "Ask Claude to write the descriptions in a persuasive style that matches the brand's established tone of voice",
      "Tell Claude that the descriptions will be used on a website so it should keep them reasonably short",
      "Request that Claude produce detailed long-form descriptions first so the team can trim each one down to the required length by hand"
    ],
    answer: [0],
    explanation: "When output feeds a downstream system, the output format is part of the specification. Naming the fields, the limit and showing an example row produces paste-ready output. Brand tone is useful but does not control structure. \"Reasonably short\" is ambiguous and will not reliably hit 160 characters. Asking for long text and trimming manually creates the rework the manager wants to avoid."
  },
  {
    id: "d1-004",
    domain: "d1",
    task: "1.1",
    scenario: "s1",
    question: "An HR generalist is drafting a policy FAQ about a new hybrid-work policy. She uploads the official policy PDF and asks Claude to write answers to 12 common employee questions. Her main concern is that Claude might fill gaps with general hybrid-work practices that differ from her company's rules. Which instruction best addresses that concern?",
    options: [
      "Ask Claude to use its broad knowledge of hybrid-work best practices to make the answers as helpful as possible",
      "Tell Claude to write in a warm, reassuring tone so that employees feel supported by the new policy",
      "Tell Claude to answer only from the uploaded policy and flag questions it does not cover",
      "Ask Claude to keep every answer under 50 words so that there is less room for unsupported content"
    ],
    answer: [2],
    explanation: "Grounding the task in the source material and asking Claude to flag gaps is the constraint that keeps answers tied to the company's actual rules and surfaces where HR must decide. Inviting general best practices does the opposite. Tone does not affect factual grounding. A word limit shortens answers but does nothing to stop a short answer from being based on generic practice instead of the policy."
  },
  {
    id: "d1-005",
    domain: "d1",
    task: "1.1",
    scenario: "s1",
    question: "A management consultant is preparing interview questions for a client's supply-chain staff. She asks Claude for \"good interview questions about supply chain.\" She actually needs questions that uncover reasons for late supplier deliveries, for frontline staff who may be wary of consultants, in a 30-minute session. What is the main weakness of her original prompt?",
    options: [
      "It does not tell Claude to act as a senior supply-chain consultant before generating the question list",
      "It omits the objective, the audience and its sensitivities, and the time constraint that shape which questions fit",
      "It is too short, and longer prompts generally produce more detailed and higher-quality results from Claude",
      "It should have been written as a structured, numbered list of separate instructions rather than as a single conversational sentence"
    ],
    answer: [1],
    explanation: "The prompt is missing the business objective (late deliveries), the audience (wary frontline staff) and the constraint (30 minutes), which is what makes the output generic. A role statement alone would not supply those facts. Length is not the issue in itself; a long prompt missing the same facts would fail the same way. Formatting the request as a list changes presentation, not the missing specification."
  },
  {
    id: "d1-006",
    domain: "d1",
    task: "1.1",
    scenario: "s1",
    question: "A communications specialist needs a press-release draft announcing a partnership. Legal has approved specific wording for the partner's name, two quotes, and a list of claims that must not be made, such as \"industry-leading.\" Where should this information go to get a usable first draft?",
    options: [
      "In the prompt itself: the approved names and quotes verbatim, plus the prohibited claims as constraints",
      "Nowhere in the prompt, since it is faster to let Claude draft freely first and then apply all of legal's required edits manually afterward",
      "In a follow-up message after the first draft, so Claude has a baseline before it receives restrictions",
      "In a brief mention that the release should be \"legally safe,\" leaving Claude to judge which claims are risky"
    ],
    answer: [0],
    explanation: "Approved wording and prohibited claims are constraints Claude cannot know by default, so they belong in the initial prompt. That produces a first draft that already respects them. Drafting freely and fixing later wastes effort and risks missed edits. Holding constraints back until a follow-up produces a draft that has to be rewritten. \"Legally safe\" is ambiguous and leaves Claude guessing at a list legal has already written."
  },
  {
    id: "d1-007",
    domain: "d1",
    task: "1.1",
    scenario: "s1",
    question: "A nonprofit program manager asks Claude to summarize a 40-page grant report she uploads. She needs the summary for the board, who care mostly about outcomes against targets and any risks to next year's funding. Which prompt is most likely to produce a useful summary on the first try?",
    options: [
      "\"Summarize this report thoroughly, making sure to cover every section so that nothing important is left out.\"",
      "\"Summarize this report in under one page using clear, plain language that anyone can easily understand.\"",
      "\"You are an expert summarizer. Read the attached report and produce the best possible executive summary.\"",
      "\"Summarize this report for our board: outcomes versus targets first, then funding risks, one page, plain language.\""
    ],
    answer: [3],
    explanation: "Naming the audience and what it cares about tells Claude what to prioritize, and the order, length and register make the output fit for purpose. A section-by-section summary treats every part as equally important and buries what the board needs. A length and plain-language request without priorities still leaves Claude to guess what matters. An expert role with \"best possible\" adds no information about this board's needs."
  },
  {
    id: "d1-008",
    domain: "d1",
    task: "1.1",
    scenario: "s1",
    question: "A project manager wants Claude to write a risk register entry for a delayed vendor integration. He gives Claude the vendor name and the delay length. He has not mentioned that the delay blocks a regulatory filing due next month. How should he think about this omitted fact when writing the prompt?",
    options: [
      "Leave it out, because Claude can usually infer downstream impacts of a vendor delay from general project knowledge",
      "Leave it out for now and add it only if the first risk entry rates the impact lower than he expects",
      "Include it, because the filing dependency sets the severity and urgency of the entry",
      "Include it only as a side note at the end of the prompt, since the vendor and delay are the core facts"
    ],
    answer: [2],
    explanation: "The regulatory dependency is context specific to his project that Claude cannot infer, and it is what drives the severity rating and urgency. Assuming Claude will infer it confuses general knowledge with knowledge of this project. Waiting to see if the rating is wrong spends an iteration on a gap he already knows about. Treating the most consequential fact as a side note undercuts it; it is core to the entry."
  },
  {
    id: "d1-009",
    domain: "d1",
    task: "1.1",
    scenario: "s1",
    question: "A training coordinator at a hospital system is asking Claude to draft a one-page onboarding guide for new administrative staff (not clinical staff). She has uploaded the full employee handbook. Which two additions to her prompt would most improve the first draft? Select 2.",
    options: [
      "State that the readers are new administrative staff in their first week and what they need to do in that week",
      "Ask Claude to include every policy from the handbook so the guide is complete and nothing is missed",
      "Tell Claude to rely on general hospital onboarding practices where the handbook seems unclear or dated",
      "Specify the one-page limit and the structure she wants, such as a first-day checklist followed by key contacts",
      "Ask Claude to write the guide in a formal academic register to match the tone of the employee handbook"
    ],
    answer: [0, 3],
    explanation: "Defining the audience and their immediate needs tells Claude what to select from a large handbook, and specifying length and structure makes the output usable. Including every policy contradicts the one-page purpose. Filling gaps with general practices risks content that conflicts with the organization's rules; gaps should be flagged, not invented. Matching the handbook's formal academic tone is wrong for a practical first-week guide for new staff."
  },
  {
    id: "d1-010",
    domain: "d1",
    task: "1.1",
    scenario: "s1",
    question: "A sales enablement lead asks Claude to rewrite a technical product sheet for small-business owners. The first draft keeps much of the original jargon. Before sending a revised prompt, she considers what she could add. Which addition gives Claude the most useful guidance about the audience?",
    options: [
      "\"Make it simpler and less technical than the original version.\"",
      "\"Readers run shops of under 20 staff, have no IT team, and care about setup time and monthly cost.\"",
      "\"Write it the way a top marketing agency would write it for a big client.\"",
      "\"Avoid all technical terms completely, even if a product feature cannot be explained without one.\""
    ],
    answer: [1],
    explanation: "Describing who the readers are and what they care about lets Claude judge which terms to drop, which to explain, and what to emphasize. \"Simpler\" is a relative, ambiguous instruction. Invoking a top agency describes a style aspiration, not the audience. An absolute ban on technical terms is an over-constraint that can make some features impossible to describe accurately."
  },
  {
    id: "d1-011",
    domain: "d1",
    task: "1.1",
    scenario: "s1",
    question: "A finance business partner wants Claude to draft commentary for a monthly variance report. He pastes the variance table and writes, \"Explain the variances.\" The draft explains every line, including tiny ones, and speculates on causes. He knows the real causes of the three largest variances. What is the best way to construct the prompt?",
    options: [
      "Ask Claude to explain only variances it considers important and to keep its speculation about causes brief",
      "Ask Claude to explain every variance in more depth so that the board has a complete picture of performance",
      "Provide the materiality threshold, the known causes for the three largest items, and ask Claude to flag unexplained ones",
      "Ask Claude to research recent industry trends that may explain each of the variances and cite those external sources in the commentary"
    ],
    answer: [2],
    explanation: "A materiality threshold defines scope, supplying the known causes gives Claude context it cannot have, and flagging unexplained items keeps speculation out of a finance document. Letting Claude decide what is important leaves the threshold ambiguous and still permits speculation. More depth on every line worsens the noise. Industry research would offer generic explanations in place of the actual causes he already knows."
  },
  {
    id: "d1-012",
    domain: "d1",
    task: "1.1",
    scenario: "s1",
    question: "A university admissions officer asks Claude to draft a reply to a prospective student who wrote an upset email about a delayed decision. The officer wants the reply to acknowledge the frustration, give the actual expected decision date, and avoid promising an outcome. Which prompt best sets Claude up for an appropriate draft?",
    options: [
      "Paste the student's email, state the real decision date, and specify: acknowledge frustration, give the date, make no outcome promises",
      "Paste the student's email and ask Claude to write a warm, empathetic reply that will make the student feel much better about the long delay",
      "Ask Claude to write a standard, professional delay notification that the office could reuse with any applicant",
      "Paste the student's email and ask Claude to reply with the most likely decision date based on typical cycles"
    ],
    answer: [0],
    explanation: "This prompt supplies the source material, the fact only the officer knows, and the constraints that matter. Asking Claude to make the student feel better invites reassurance that may slide into implied promises. A generic template ignores the student's specific concerns. Asking Claude to estimate a date from typical cycles invites an invented specific when the officer has the real date."
  },
  {
    id: "d1-013",
    domain: "d1",
    task: "1.1",
    scenario: "s1",
    question: "A retail operations analyst asks Claude for \"ideas to reduce checkout wait times.\" She gets a familiar list: add staff, self-checkout, mobile payment. Her stores already use all three, and her budget this quarter allows only scheduling and process changes. What should she have included in the original prompt?",
    options: [
      "A request for a larger number of ideas, so that the useful ones are more likely to appear in the list",
      "An instruction to be creative and think outside the box instead of suggesting obvious solutions",
      "A request that Claude rank all of its ideas by how innovative they are when compared with current industry standard practice",
      "What the stores already do, the scheduling-and-process-only budget, and wait-time data"
    ],
    answer: [3],
    explanation: "The output was generic because Claude did not know the current state or the constraint. Stating what is already in place, the allowed solution space and the data focuses ideas on what she can act on. More ideas or a creativity instruction still leave Claude unaware of what is ruled out. Ranking by innovation optimizes for novelty rather than feasibility within her budget."
  },
  {
    id: "d1-014",
    domain: "d1",
    task: "1.1",
    scenario: "s1",
    question: "A people-operations manager wants Claude to draft a performance-review template for team leads. She has a strong example from another department that her VP liked. How should she use the example in her prompt?",
    options: [
      "Leave the example out entirely, because Claude tends to produce more original work when it is not shown any examples at all",
      "Attach the example, say which qualities to keep, such as its section structure, and what to change for her team",
      "Attach the example and ask Claude to reproduce it as closely as possible for her department",
      "Describe the example from memory instead of attaching it, so Claude does not copy its wording"
    ],
    answer: [1],
    explanation: "An example is valuable context, and saying which qualities to emulate and what to adapt prevents Claude from either ignoring it or copying details that do not fit. Withholding it removes the clearest signal of what the VP liked. Reproducing it closely imports another department's specifics. Describing it from memory is a lossy substitute for attaching it with clear guidance on how to use it."
  },
  {
    id: "d1-015",
    domain: "d1",
    task: "1.1",
    scenario: "s1",
    question: "An event planner asks Claude to draft a run-of-show for a 200-person client conference. She has a Project containing the venue contract, the agenda and speaker bios. In her prompt she writes only, \"Create the run-of-show.\" The result uses a format her AV crew cannot follow. What does this most likely indicate about her prompt?",
    options: [
      "The Project files were not read, so she should paste their contents directly into the chat instead",
      "The task needs a more capable model, because run-of-show documents are too complex for a default model",
      "She described the content source but not the required output format, such as the columns her AV crew uses",
      "The prompt was too detailed for Claude, which then struggled to prioritize among the uploaded documents"
    ],
    answer: [2],
    explanation: "The content was available through the Project; what was missing is the output format her crew needs, such as time, cue, owner and AV notes columns. Pasting files into the chat would not supply the missing format. A model change does not fix an unstated format requirement. Her prompt was a single sentence, so it was not too detailed."
  },

  // ---------------- 1.2 Task Decomposition and Sequencing ----------------
  {
    id: "d1-016",
    domain: "d1",
    task: "1.2",
    scenario: "s1",
    question: "A strategy analyst needs a market-entry recommendation for a new region. It requires research on competitors, an analysis of a pricing dataset, and a final slide-ready recommendation. She is considering asking for everything in one prompt. What is the best approach?",
    options: [
      "Stage it: sourced research, then data analysis, then synthesis, reviewing each output before moving on",
      "Use one long, detailed prompt listing all three parts, since Claude handles complex requests best when it can see the whole picture at once",
      "Ask for the final recommendation first, then ask Claude to generate research and data that support it",
      "Run all three parts in separate unrelated chats and combine the three outputs herself at the end without review"
    ],
    answer: [0],
    explanation: "A multifaceted deliverable benefits from staged prompts with validation checkpoints, so errors in research or analysis are caught before they flow into the recommendation. A single giant prompt mixes task types and makes errors hard to spot. Starting from the conclusion and generating support reverses sound reasoning. Separate chats with no checkpoints lose shared context and skip the review that decomposition is meant to enable."
  },
  {
    id: "d1-017",
    domain: "d1",
    task: "1.2",
    scenario: "s1",
    question: "A product manager is using Claude to turn 60 customer interview transcripts into a feature-priority memo. In step one Claude extracts themes; in step two it ranks them; in step three it drafts the memo. Where is a human validation checkpoint most valuable?",
    options: [
      "Only after the final memo is drafted, since reviewing intermediate steps slows the process too much",
      "Before step one, by reading all 60 transcripts herself so that she can confirm Claude's work later",
      "Only after step two, because the ranking is the step most likely to reflect Claude's own preferences rather than the customers' views",
      "After step one, checking extracted themes against a sample of transcripts before they feed the ranking and memo"
    ],
    answer: [3],
    explanation: "Theme extraction is the foundation for everything after it, so checking it against a sample of transcripts catches misreadings before they compound. Reviewing only the final memo makes it hard to trace an error back to its source. Reading all 60 transcripts first defeats the purpose of delegating. The ranking deserves review too, but if the themes are wrong, the ranking is wrong regardless."
  },
  {
    id: "d1-018",
    domain: "d1",
    task: "1.2",
    scenario: "s1",
    question: "An L&D manager is building a six-module training course with Claude over several weeks. Each module must follow the same learning objectives, tone and assessment style. Which setup best supports this multi-session decomposition?",
    options: [
      "Start a new standalone chat for each module and paste a short reminder of the course goals and tone at the top of each one",
      "Create a Project with the outline, objectives and style guide, then draft one module per session in it",
      "Draft all six modules in a single very long chat so that Claude can see every earlier module as it writes",
      "Ask Claude to draft all six modules at once and then refine the whole course in follow-up messages"
    ],
    answer: [1],
    explanation: "A Project gives every session the same persistent context, which keeps modules consistent while letting each one be drafted and reviewed as its own stage. Short reminders in separate chats tend to drift and omit details. One very long chat becomes unwieldy and harder to manage across weeks. Drafting all six modules at once removes the per-module checkpoints that catch problems early."
  },
  {
    id: "d1-019",
    domain: "d1",
    task: "1.2",
    scenario: "s1",
    question: "A communications director needs a crisis-response package: a holding statement, an internal FAQ and a social post. All three must reflect the same verified facts. What is the most sensible sequence?",
    options: [
      "Draft the social post first, since it is the shortest piece, then expand it into the FAQ and statement",
      "Ask Claude for all three pieces in parallel in separate chats to save time, then reconcile them at the end",
      "First confirm a sheet of verified facts, then draft each piece from that sheet",
      "Draft the FAQ first in full detail and let Claude decide which facts are safe to use in public pieces"
    ],
    answer: [2],
    explanation: "Establishing and confirming a single fact sheet first creates a validated foundation that all three pieces share, keeping them consistent. Expanding from the shortest piece risks carrying over oversimplifications. Separate parallel chats invite inconsistent facts that must be reconciled later. Letting Claude decide which facts are safe for public use hands off a judgment the director should retain."
  },
  {
    id: "d1-020",
    domain: "d1",
    task: "1.2",
    scenario: "s1",
    question: "An operations analyst asks Claude to clean a messy vendor-spend spreadsheet, compute spend by category, and write a cost-saving narrative for leadership. Which two practices best fit how these different task types should be handled? Select 2.",
    options: [
      "Ask Claude to estimate the category totals in prose, then reuse those estimates in the leadership narrative",
      "Use code-executed analysis for the cleaning and the category totals so the computed figures are exact",
      "Combine the cleaning, calculation and narrative into one prompt so that the narrative reflects the latest data",
      "Skip reviewing the cleaned data, since any cleaning errors will become obvious once the narrative is written",
      "Check the cleaned data and totals before asking for the narrative, then ground the narrative in those verified figures"
    ],
    answer: [1, 4],
    explanation: "Calculation tasks call for code-executed analysis so the figures are exact, and a checkpoint between computation and narrative ensures the story rests on verified numbers. Prose estimates of totals are the wrong strategy for computation. One combined prompt removes the checkpoint between task types. Assuming cleaning errors will show up in the narrative is unreliable, since a persuasive narrative can hide wrong numbers."
  },
  {
    id: "d1-021",
    domain: "d1",
    task: "1.2",
    scenario: "s1",
    question: "A consultant is preparing a 30-page client report with Claude. After drafting the executive summary first, she notices that later sections she drafts contradict claims in that summary. Which change to her sequence would most reduce this problem?",
    options: [
      "Draft and validate the body first, then write the summary from those sections",
      "Keep the executive summary first but ask Claude to make every later section agree with it",
      "Draft all sections together in one long prompt, since splitting the report into parts is what is causing the contradictions",
      "Write the executive summary herself and let Claude draft only the body sections without seeing it"
    ],
    answer: [0],
    explanation: "A summary should be derived from validated content, so sequencing body sections first and summarizing last removes the contradictions at their source. Forcing later sections to agree with an untested summary can distort the findings to fit it. Abandoning decomposition loses the review points that help catch errors. Hiding the summary from the body drafts guarantees misalignment rather than preventing it."
  },
  {
    id: "d1-022",
    domain: "d1",
    task: "1.2",
    scenario: "s1",
    question: "An HR director wants Claude's help redesigning the company's parental-leave policy. The work involves comparing competitor policies, modeling cost scenarios from payroll data, and drafting policy language. Which step should she plan to keep the closest human review on before moving forward?",
    options: [
      "The comparison of competitor policies, because research summaries are always the least reliable output",
      "The formatting of the final policy document, since the layout is what employees notice first",
      "None of the steps, because a staged approach already includes enough internal consistency checks",
      "The cost scenarios, checked against payroll figures, since the policy language and approval depend on them"
    ],
    answer: [3],
    explanation: "Cost modeling is the step whose errors would most mislead the approval decision, so its figures need verification before drafting builds on them. Research still needs checking, but claiming it is always least reliable is an overgeneralization that misplaces the priority. Formatting is low consequence. Staging creates the opportunity for checkpoints; it does not perform them, so skipping review defeats its purpose."
  },
  {
    id: "d1-023",
    domain: "d1",
    task: "1.2",
    scenario: "s1",
    question: "A marketing lead is using Claude to create a campaign brief. She first asks for audience research, then messaging, then channel plan. After the messaging step, Claude's output is excellent but assumes a younger audience than her research step concluded. What should she do next?",
    options: [
      "Proceed to the channel plan, since the messaging quality is high and audience details can be adjusted later",
      "Restart the whole sequence in a new chat, since an inconsistency means the staged approach has failed",
      "Point out the mismatch, restate the validated audience from step one, and ask Claude to revise the messaging",
      "Skip the messaging step and ask Claude to build the channel plan directly from the audience research"
    ],
    answer: [2],
    explanation: "A checkpoint caught a drift between stages, so the right move is a targeted follow-up that re-anchors on the validated output and fixes this stage before the next one builds on it. Proceeding passes the error into the channel plan. Restarting throws away good work over a fixable inconsistency. Skipping messaging removes a needed component of the brief instead of correcting it."
  },
  {
    id: "d1-024",
    domain: "d1",
    task: "1.2",
    scenario: "s1",
    question: "A school principal asks Claude for help with two things in one afternoon: brainstorming creative themes for a spring fundraiser, and calculating per-classroom supply budgets from a spreadsheet. How should her prompting strategy differ between the two?",
    options: [
      "Use the same detailed, tightly constrained prompt for both tasks, since consistency produces better results",
      "Invite varied theme options; use code-executed analysis with exact rules for budgets",
      "Ask for a single best theme with no alternatives, and let Claude estimate the budgets conversationally",
      "Handle both through brainstorming, then pick the most reasonable-looking budget numbers from the list"
    ],
    answer: [1],
    explanation: "Task type shapes prompting strategy: open, divergent prompts suit creative brainstorming, while computation needs exact rules and code execution for accurate figures. One tightly constrained style for both stifles the brainstorm and is not by itself enough to make the math reliable. A single theme limits creative exploration, and conversational estimates are wrong for budgets. Brainstorming numbers treats a calculation like an idea-generation task."
  },
  {
    id: "d1-025",
    domain: "d1",
    task: "1.2",
    scenario: "s1",
    question: "A procurement manager needs to compare five vendor proposals, each 30 to 50 pages, and recommend one. Asking for the comparison in a single prompt produced a shallow table that missed key contract terms. Which decomposition is most likely to improve the result?",
    options: [
      "Extract the same set of defined criteria from each proposal in turn, verify the extractions, then compare and recommend",
      "Ask Claude for a much longer and more detailed comparison table covering every term in all five proposals in a single response",
      "Ask Claude to pick the best proposal first and then explain why the other four proposals fell short",
      "Summarize each proposal in one paragraph and base the final recommendation on those five paragraphs"
    ],
    answer: [0],
    explanation: "Extracting a consistent set of criteria per proposal, with verification, gives the comparison a reliable foundation and makes missing terms visible. Asking for a longer table in one pass repeats the overloaded approach. Picking a winner first invites post-hoc justification. One-paragraph summaries discard exactly the contract details the first attempt missed."
  },
  {
    id: "d1-026",
    domain: "d1",
    task: "1.2",
    scenario: "s1",
    question: "A program officer at a foundation uses Claude to draft a 10-page funding proposal in sections across several days. She wants each new section to build on what she has already approved without re-explaining everything. Which practice best supports this?",
    options: [
      "Keep every section in one continuous chat for the whole week so that Claude remembers prior sections automatically",
      "Rely on Claude's memory feature to recall the content of each approved section in future conversations",
      "Re-describe the earlier sections from memory at the start of each new chat, keeping the descriptions brief",
      "Add each approved section to a Project's knowledge and draft the next section within that Project"
    ],
    answer: [3],
    explanation: "Saving approved outputs into a Project makes them persistent, verified context for later stages, which is how a Project workflow supports staged work. One continuous chat grows unwieldy across days. Memory is for general context and preferences, not a reliable store of full approved drafts. Brief descriptions from memory lose detail and can introduce inconsistencies."
  },
  {
    id: "d1-027",
    domain: "d1",
    task: "1.2",
    scenario: "s1",
    question: "A business analyst is asked to produce a process-improvement plan for invoice handling. She plans to use Claude for interviewing notes synthesis, bottleneck analysis from a time-log export, and a draft plan. Which two signals indicate she should split the work into staged prompts rather than one request? Select 2.",
    options: [
      "The deliverable is a plan intended for a senior audience, which always requires a multi-step approach",
      "The analysis is quick to describe, so a single prompt would finish faster than several staged prompts",
      "The work mixes task types, including qualitative synthesis and quantitative analysis of an export",
      "Later steps depend on earlier results that she needs to verify before building the plan on them",
      "Claude cannot process an interview synthesis and a time-log export within the same conversation"
    ],
    answer: [2, 3],
    explanation: "Mixed task types call for different strategies, and dependencies on verifiable intermediate results call for checkpoints; both point to staged prompts. Audience seniority alone does not determine decomposition. Speed of a single prompt is irrelevant if its result cannot be validated. The claim that Claude cannot handle both inputs in one conversation is not the reason to decompose; the reason is quality control and task fit."
  },
  {
    id: "d1-028",
    domain: "d1",
    task: "1.2",
    scenario: "s1",
    question: "A newsletter editor at a professional association uses Claude to produce a monthly issue: pick five industry stories, summarize each, and write an editor's note. Last month a summary misstated a regulatory change. Which adjustment to her workflow targets the risk most directly?",
    options: [
      "Ask Claude to double-check its own summaries at the end and state that all content has been verified",
      "Add a checkpoint after the summaries where she verifies each factual claim against its source before writing the note",
      "Reduce the number of stories each month from five to three so that each remaining summary receives more careful attention from Claude",
      "Move the editor's note to the first step so that it sets the direction before the summaries are written"
    ],
    answer: [1],
    explanation: "The failure was a factual error in a summary, so a human verification checkpoint after that stage, against the sources, addresses it before it reaches readers or the note. Asking Claude to self-verify and label the content verified is not independent confirmation. Fewer stories does not guarantee accuracy. Reordering the note changes framing but does nothing about factual errors."
  },
  {
    id: "d1-029",
    domain: "d1",
    task: "1.2",
    scenario: "s1",
    question: "A regional sales manager wants Claude to help prepare quarterly business reviews for eight key accounts, using data from a shared Drive folder. Each review follows the same structure. After drafting the first one with several rounds of follow-ups, what is the best way to approach the remaining seven?",
    options: [
      "Ask Claude to draft all seven remaining reviews together in one long response, reusing the earlier follow-up feedback implicitly",
      "Start each of the remaining reviews from scratch with the same brief prompt he used for the first one",
      "Fold the follow-up lessons into a refined prompt or Project instructions, then check every account",
      "Copy the first review seven times and manually replace the account names and the headline figures"
    ],
    answer: [2],
    explanation: "Follow-up corrections on the first account reveal missing specification; capturing them in a refined prompt or Project instructions lets each later review start strong, with a per-account check. Drafting seven at once assumes feedback carries over implicitly and removes per-account checkpoints. Reusing the original brief prompt repeats the gaps he already fixed. Copying the first review risks carrying over account-specific content that does not apply."
  },
  {
    id: "d1-030",
    domain: "d1",
    task: "1.2",
    scenario: "s1",
    question: "A policy analyst at a city government uses Claude's research capability to gather evidence on congestion pricing, then asks for a policy brief. Before drafting the brief, what is the most valuable intermediate step?",
    options: [
      "Check the cited sources and key claims, keeping only what she can confirm",
      "Ask Claude to expand the research output with more sources so that the brief appears well supported",
      "Ask Claude to shorten the research into a single paragraph so the brief stays focused and readable",
      "Go straight to drafting the brief, since research outputs come with citations that already confirm each of the claims"
    ],
    answer: [0],
    explanation: "A validation checkpoint between research and synthesis means checking cited sources and claims, so the brief rests on confirmed evidence. More sources increases volume but not reliability. Shortening early discards detail before it has been assessed. Citations are a starting point for verification, not proof; skipping the check risks carrying fabricated or misread claims into a public brief."
  },

  // ---------------- 1.3 Prompt Diagnosis and Iteration ----------------
  {
    id: "d1-031",
    domain: "d1",
    task: "1.3",
    scenario: "s1",
    question: "A customer-success manager asked Claude to \"draft a renewal email for Acme.\" The draft is polite but mentions features Acme does not use and offers a discount the company never approved. What is the most accurate diagnosis?",
    options: [
      "The model is unsuitable for sales writing and should be switched to a more capable one",
      "The instruction was ambiguous about tone, so Claude defaulted to an overly promotional style",
      "Claude is hallucinating at random, so rerunning the same prompt will probably fix the issue",
      "Missing context and absent constraints: Claude had no account details and no limit on what to offer"
    ],
    answer: [3],
    explanation: "Claude filled gaps because it lacked Acme's usage details and had no constraint on offers, so the deficiency is a specification gap. A different model would face the same missing information. Tone is not the core problem; the content is wrong. Rerunning an underspecified prompt reproduces the same gaps in different words."
  },
  {
    id: "d1-032",
    domain: "d1",
    task: "1.3",
    scenario: "s1",
    question: "A recruiter asks Claude to \"shorten this job posting.\" Claude cuts it from 900 to 600 words, but she wanted under 250 words and for the benefits section to stay intact. Which category of specification gap best explains the result?",
    options: [
      "Wrong strategy for the task type, because editing tasks like this one should always be done with code-executed analysis instead",
      "Ambiguous instruction and absent constraint: \"shorten\" set no target length and did not protect the benefits section",
      "Missing context, because Claude did not know the name of the company that posted the job",
      "No gap at all, since Claude's output is a reasonable interpretation that she should accept as is"
    ],
    answer: [1],
    explanation: "\"Shorten\" is ambiguous about how much, and nothing told Claude the benefits section was off limits, so the gap is an ambiguous instruction plus an absent constraint. Editing prose does not call for code execution. The company name is irrelevant to the length problem. A reasonable interpretation that misses her requirements is still not fit for purpose."
  },
  {
    id: "d1-033",
    domain: "d1",
    task: "1.3",
    scenario: "s1",
    question: "A financial planner asked Claude in chat to calculate projected retirement savings for 40 years at varying contribution rates. The table looks plausible, but spot checks show several values are slightly off. Which diagnosis and fix fit best?",
    options: [
      "The prompt lacked a persona, so she should ask Claude to act as an experienced certified financial planner and then retry the request",
      "The prompt lacked context about the client, so she should add the client's full background and retry",
      "Wrong strategy for the task: exact computation needs code-executed analysis, not chat estimation",
      "The model is unreliable for finance work, so she should calculate the table by hand from now on"
    ],
    answer: [2],
    explanation: "Multi-step calculations that must be exact call for code-executed analysis; the error comes from using the wrong strategy for a computational task. A persona does not make arithmetic exact. More client background does not fix calculation errors. Abandoning Claude entirely overreacts when the right capability solves the problem."
  },
  {
    id: "d1-034",
    domain: "d1",
    task: "1.3",
    scenario: "s1",
    question: "A brand manager has iterated eight times in one chat on a tagline. Each round she adds a correction, and Claude's suggestions now mix rejected ideas with new ones and contradict earlier feedback. What is the best next step?",
    options: [
      "Start a fresh chat with one consolidated prompt that captures what she has learned about what works and what to avoid",
      "Keep iterating in the same chat but phrase each new correction more forcefully than the last",
      "Ask Claude to review the entire chat history and summarize which of her earlier instructions it misunderstood and why it did so",
      "Switch to a different model in the same chat and continue sending the same style of corrections"
    ],
    answer: [0],
    explanation: "When a long iterative thread has accumulated contradictions, restarting with a consolidated, clear specification is better than more patches. More forceful corrections add to the clutter. A self-diagnosis exercise spends effort without producing a clean specification. Switching models leaves the same muddled conversation history in place."
  },
  {
    id: "d1-035",
    domain: "d1",
    task: "1.3",
    scenario: "s1",
    question: "A grants administrator asks Claude to check a budget narrative \"for problems.\" Claude returns comments on wording and tone, but misses that two line items exceed the funder's 10% indirect-cost cap. What should she change in her next prompt?",
    options: [
      "Ask Claude to be more thorough and critical when it reviews the next budget narrative she provides",
      "Switch to a stronger model in the model selector, since a missed compliance issue shows the current model lacks the needed capability",
      "Ask Claude to list every possible problem it can find, no matter how small or unlikely",
      "State the review criteria, including the indirect-cost cap, and check each line against them"
    ],
    answer: [3],
    explanation: "\"Problems\" was ambiguous and Claude did not have the funder's rules, so it reviewed what it could judge: wording. Giving explicit criteria and the cap closes both the context and the instruction gap. \"Be more thorough\" still leaves the criteria unstated. A stronger model cannot apply a rule it was never given. Listing every possible problem buries the compliance issue in noise."
  },
  {
    id: "d1-036",
    domain: "d1",
    task: "1.3",
    scenario: "s1",
    question: "A teacher asks Claude to create a lesson plan for her ninth-grade class on photosynthesis. The output is well structured but pitched at university level. Which revision addresses the specific gap?",
    options: [
      "Ask Claude to simplify the existing plan without explaining who the students are or what they know",
      "Add the students' grade level, prior knowledge and the learning goal she wants them to reach by the end",
      "Ask Claude to regenerate the lesson plan several times and pick the simplest one from the results",
      "Upload a university biology textbook so that Claude has more accurate reference material to draw from"
    ],
    answer: [1],
    explanation: "The audience level was missing context; stating grade level, prior knowledge and goals lets Claude pitch the content correctly. \"Simplify\" without audience context is a guess at how much. Regenerating repeatedly gambles on random variation rather than fixing the specification. A university textbook pushes the content further in the wrong direction."
  },
  {
    id: "d1-037",
    domain: "d1",
    task: "1.3",
    scenario: "s1",
    question: "A logistics coordinator asked Claude to \"write a summary of this week's shipping delays\" and uploaded a delay log. The summary lists every delay chronologically, which is not what the regional director wanted. Which two pieces of missing specification most likely caused this? Select 2.",
    options: [
      "The purpose of the summary, for example identifying the root causes the director must act on",
      "A request that Claude carefully read the uploaded delay log line by line before summarizing",
      "The desired structure, such as grouping delays by cause or carrier with the largest impacts first",
      "A role statement telling Claude to act as an experienced logistics analyst for a large carrier",
      "A reminder that the summary should be accurate and should not contain any invented delays"
    ],
    answer: [0, 2],
    explanation: "Without a stated purpose or structure, a chronological list is a reasonable default; stating what the director needs and how to organize it fixes both gaps. Claude already reads uploaded files, so asking it to read carefully does not change the organization. A role statement does not tell Claude the director's purpose. Accuracy was not the problem; the summary was accurate but organized wrong."
  },
  {
    id: "d1-038",
    domain: "d1",
    task: "1.3",
    scenario: "s1",
    question: "A product marketer has a Project with detailed brand instructions. She asks for a launch blog post, and the result is on-brand but covers the wrong product tier: it describes the enterprise plan, not the new starter plan. The Project knowledge contains documentation for both. What is the most likely cause?",
    options: [
      "The Project instructions are faulty and need a complete rewrite before any further drafts are requested",
      "The model does not follow Project knowledge reliably, so the files should be pasted into each chat",
      "Her request never named the product tier, so Claude had to choose between the two",
      "The Project contains too much brand guidance, which crowded out the product details in the output"
    ],
    answer: [2],
    explanation: "Both tiers are documented, so the gap is an ambiguous request that did not name the starter plan; a one-line clarification fixes it. The brand instructions worked, so rewriting them is unnecessary. Pasting files would not resolve the ambiguity. Brand guidance did its job; it did not cause the tier mix-up."
  },
  {
    id: "d1-039",
    domain: "d1",
    task: "1.3",
    scenario: "s1",
    question: "An internal communications lead asks Claude to rewrite a CEO memo \"to sound more human.\" After three rounds, each version is different but none feels right, and she cannot say exactly why. What is the most productive next move?",
    options: [
      "Keep requesting new versions until one happens to match the feeling she is looking for",
      "Ask Claude to make the memo much more casual and add personal anecdotes from the CEO",
      "Accept the most recent version as final, since three repeated rounds show that the task is simply too subjective for Claude to handle",
      "Identify concrete qualities she wants, using a past memo staff responded well to as an example, and restate the request"
    ],
    answer: [3],
    explanation: "When iterations wander, the instruction is ambiguous; pinning down concrete qualities and anchoring them with an example converts a vague goal into a specification. Rerolling without a clearer target is luck, not iteration. Adding casualness and invented anecdotes guesses at the fix and risks fabricated content. Giving up ignores that the issue is a fixable specification gap."
  },
  {
    id: "d1-040",
    domain: "d1",
    task: "1.3",
    scenario: "s1",
    question: "A compliance officer asks Claude to draft a summary of a new data-retention regulation from memory, without uploading the regulation. The summary is fluent but includes provisions she cannot find in the official text. Which response best addresses the root cause?",
    options: [
      "Restart with the official regulation text uploaded and instruct Claude to summarize only from that source",
      "Ask Claude in the same chat to remove any provisions it is not fully confident about and resend",
      "Ask Claude to add citations to each provision in its existing summary so she can see where they came from",
      "Switch on research and ask Claude to find articles that confirm the provisions in its existing summary"
    ],
    answer: [0],
    explanation: "The root cause is missing source material: Claude was asked to summarize a specific text it was never given. Supplying the official text and grounding the task in it fixes that. Self-reported confidence is not a reliable filter for invented provisions. Adding citations after the fact may produce citations that do not support the claims. Searching for confirmation of an unverified summary inverts the process and can surface secondary sources that repeat errors."
  },
  {
    id: "d1-041",
    domain: "d1",
    task: "1.3",
    scenario: "s1",
    question: "A project coordinator gets a meeting-notes summary from Claude that is accurate and well organized, but uses bullet points while her team's template requires a narrative paragraph followed by an action table. What is the best way to handle this?",
    options: [
      "Start over in a new chat with a completely rewritten prompt, since the original prompt clearly failed",
      "Send a targeted follow-up asking Claude to convert the content into the narrative-plus-action-table format",
      "Reformat the summary by hand, since asking Claude for changes risks introducing new errors to the content",
      "Ask Claude to regenerate the summary from the original notes and hope the format comes out differently"
    ],
    answer: [1],
    explanation: "The content is right and only the format is off, so a targeted follow-up iteration is efficient and keeps what works. A full restart is warranted when a thread is muddled or the approach is wrong, not for a single format fix. Manual reformatting wastes effort when a clear follow-up does the job. Regenerating without stating the format is unlikely to change the result."
  },
  {
    id: "d1-042",
    domain: "d1",
    task: "1.3",
    scenario: "s1",
    question: "A market researcher asks Claude in a standard chat for \"the latest market-share figures for plant-based dairy brands in Europe.\" The answer gives specific percentages without sources, and some look outdated. What is the best diagnosis?",
    options: [
      "The prompt was too short, so adding more adjectives such as \"accurate,\" \"current\" and \"reliable\" will fix the output on the next attempt",
      "The model selector was set incorrectly, and a larger model would have known the latest figures",
      "Wrong strategy: current, sourced figures need research or provided data, followed by verification",
      "The question is inappropriate for Claude and market data should never be requested from an AI tool"
    ],
    answer: [2],
    explanation: "Current, citable figures require a strategy that draws on sources, such as the research capability or data she provides, followed by verification. Adjectives do not give Claude access to current data. A larger model has the same limitation without sources. Market research is a legitimate use; the issue is the approach, not the use case."
  },
  {
    id: "d1-043",
    domain: "d1",
    task: "1.3",
    scenario: "s1",
    question: "An HR analyst asks Claude to draft interview scorecards for a data-analyst role. The output includes criteria about leadership and public speaking that do not matter for this individual-contributor role. She plans her next prompt. Which revision targets the deficiency most directly?",
    options: [
      "Ask Claude to make the scorecard shorter so that fewer irrelevant criteria have room to appear",
      "Ask Claude to act as a senior HR business partner with extensive hiring experience",
      "Ask Claude to produce three scorecard versions so she can compare them and pick one",
      "Add the role's responsibilities and the competencies that matter, and state that leadership is not assessed"
    ],
    answer: [3],
    explanation: "Claude defaulted to generic criteria because the role's specifics were missing and nothing excluded leadership. Adding the responsibilities and an explicit exclusion closes the context gap and the constraint gap. Shortening the scorecard may still keep the wrong criteria. A persona does not supply the role details. Multiple versions built from the same gaps share the same problem."
  },
  {
    id: "d1-044",
    domain: "d1",
    task: "1.3",
    scenario: "s1",
    question: "A consultant has spent an hour refining a prompt that asks Claude to produce a polished 40-slide strategy deck in a single response. Each attempt fixes one area but breaks another. What should she conclude?",
    options: [
      "The approach does not fit the task size: split the deck into sections and review each",
      "The prompt needs more detail, so she should keep adding instructions to the same prompt until every single slide is covered",
      "The model is not capable of strategy work, so she should stop using Claude for the deck entirely",
      "The iterations are working as intended, and she should continue refining the same single prompt"
    ],
    answer: [0],
    explanation: "When fixes in one area keep breaking another, the deliverable is too large for one request; changing approach to staged sections with checkpoints is the right call. Piling more instructions onto an overloaded prompt tends to worsen the problem. Abandoning Claude ignores that the failure lies in the strategy. Continuing the same loop when it is not converging is the signal to change approach, not persist."
  },
  {
    id: "d1-045",
    domain: "d1",
    task: "1.3",
    scenario: "s1",
    question: "A healthcare administrator asks Claude to draft patient-facing instructions for a new appointment-booking portal. The draft is accurate, but written at a reading level that many patients will find difficult, and it uses internal terms like \"intake queue.\" Which prompt change best addresses both problems?",
    options: [
      "Ask Claude to proofread the draft carefully for any spelling and grammar mistakes before resending it",
      "Specify a plain-language reading level, describe the patient audience, and ask Claude to replace internal terms with everyday words",
      "Ask Claude to keep the draft as it is but add a glossary at the end that explains every internal term it currently uses, such as \"intake queue\"",
      "Switch to the fastest model available, since a simpler model will naturally produce simpler language"
    ],
    answer: [1],
    explanation: "The draft lacked audience context and a reading-level constraint; stating both and asking for everyday terms fixes the reading level and the jargon together. Proofreading addresses errors that are not present. A glossary keeps the jargon in the main text and adds work for patients. Model speed does not set reading level; the specification does."
  }
]);
