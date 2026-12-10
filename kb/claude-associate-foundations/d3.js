KB.add("claude-associate-foundations", [
  // ---------------- 3.1 Capability Selection ----------------
  {
    id: "d3-001",
    domain: "d3",
    task: "3.1",
    scenario: "s1",
    question: "A logistics operations analyst has an export of 40,000 shipment records and needs the exact average delivery time per region, plus a chart for Monday's leadership slide. Which approach best fits the task?",
    options: [
      "Paste a sample of rows into chat and ask Claude to estimate the regional averages from the sample",
      "Upload the file and use code-executed analysis to compute the averages and generate the chart",
      "Run a research query for industry delivery benchmarks and use those figures for each region",
      "Ask Claude in chat to read the whole file and describe the regional trends in prose"
    ],
    answer: [1],
    explanation: "The task needs exact computation over a large dataset and a chart, which is what code-executed analysis is for: the numbers come from running calculations, not from the model's reading of the text. Estimating from a pasted sample gives approximate figures that cannot be presented as exact. Industry benchmarks from research describe other companies, not this data. A prose description of trends does not produce the exact averages or the chart the slide requires."
  },
  {
    id: "d3-002",
    domain: "d3",
    task: "3.1",
    scenario: "s1",
    question: "A product manager must brief her team on how a regulation announced last month affects their roadmap, with sources the legal team can check. Which Claude capability should she start with?",
    options: [
      "A plain chat asking Claude what it knows about the regulation, since it was widely covered",
      "Her existing Product Roadmap Project, since its knowledge files describe the current roadmap",
      "Memory, so that Claude can recall the regulation details from her earlier conversations",
      "Research, so Claude gathers current public sources and cites them for the legal team to verify"
    ],
    answer: [3],
    explanation: "The regulation is recent and the legal team needs checkable sources, so research with cited sources is the right starting point, followed by her own verification of the citations. A plain chat relies on what the model already knows, which may not cover something announced last month and gives no sources to check. The roadmap Project holds internal context but not the new regulation. Memory only holds what came up in past conversations and is not a source of authoritative, current facts."
  },
  {
    id: "d3-003",
    domain: "d3",
    task: "3.1",
    scenario: "s1",
    question: "A communications lead wants a draft internal FAQ about an office move that she will refine over several rounds of edits and then copy into the intranet. Which capability best supports this?",
    options: [
      "An Artifact, so the FAQ lives as a standalone document she can revise in place across rounds",
      "Code-executed analysis, so each revision is computed exactly and no wording drifts",
      "A connector to the intranet, so Claude can publish each draft directly as it is written",
      "Research, so each FAQ answer is supported by public sources about office relocations"
    ],
    answer: [0],
    explanation: "An Artifact suits a substantial, standalone piece of content that is iterated on and reused outside the chat, which is exactly an FAQ that goes through several rounds before being copied out. Code execution is for computation, not prose drafting. Publishing each draft straight to the intranet skips the human review she intends to do and is not what she needs. Public research sources do not know her company's office move details."
  },
  {
    id: "d3-004",
    domain: "d3",
    task: "3.1",
    scenario: "s1",
    question: "An HR coordinator prepares an onboarding pack for new hires every month. Each time she re-uploads the same benefits guide and handbook and re-types the same tone and structure instructions. What is the best change?",
    options: [
      "Save the instructions in a text file and paste them at the top of a new chat each month",
      "Rely on memory to remember the benefits guide and handbook between monthly sessions",
      "Create a Project holding the guide, handbook, and standing instructions, then work inside it",
      "Ask Claude to research public onboarding templates so the documents are not needed"
    ],
    answer: [2],
    explanation: "A Project persists the reference documents and standing instructions across sessions, which removes the repeated uploads and keeps output consistent month to month. Pasting saved instructions still leaves her re-uploading documents each time. Memory holds learned context from conversations, not a reliable copy of reference documents. Public templates do not contain her company's specific benefits and policies, which the pack must reflect."
  },
  {
    id: "d3-005",
    domain: "d3",
    task: "3.1",
    scenario: "s1",
    question: "A marketing coordinator regularly produces client one-pagers that must follow the agency's approved layout and section structure. The agency has published an approved custom Skill that produces documents in that format. Which approach should she use?",
    options: [
      "Describe the layout from memory in each prompt and fix formatting differences by hand afterward",
      "Ask Claude to research examples of good one-pagers and imitate the most common structure",
      "Invoke the approved Skill for each one-pager and supply the client-specific content",
      "Build a personal Project with her own interpretation of the layout and use that instead"
    ],
    answer: [2],
    explanation: "An approved Skill packages the agency's procedure and format so the output is consistent across runs and users, which is the reason it was published. Re-describing the layout each time invites drift and manual cleanup. Imitating public examples ignores the agency's required format. A personal Project built on her own interpretation duplicates the approved Skill and risks diverging from the standard everyone else uses."
  },
  {
    id: "d3-006",
    domain: "d3",
    task: "3.1",
    scenario: "s1",
    question: "A management consultant needs to summarize a long email thread with a client and draft a status update. The thread is in her work Gmail, which her organization has approved as a connector. What is the most effective approach?",
    options: [
      "Use the Gmail connector so Claude can read the thread directly, then review the draft update",
      "Copy each email into chat by hand, removing headers, so that Claude sees only the message bodies",
      "Describe the thread to Claude from memory and let it fill in the likely details of each email",
      "Use research so Claude can locate the client's public statements and infer the thread's content"
    ],
    answer: [0],
    explanation: "An approved connector lets Claude work from the actual source content without manual copying, and she still reviews the draft before sending. Copying emails by hand is slow and error-prone and offers no benefit when an approved connector exists. Describing the thread from memory invites Claude to invent details. Public statements found through research are not the content of a private email thread."
  },
  {
    id: "d3-007",
    domain: "d3",
    task: "3.1",
    scenario: "s1",
    question: "A high school teacher wants Claude to reword a single paragraph of a parent newsletter so it sounds warmer. A colleague suggests setting up a Project with the school style guide and a connector to the shared drive first. What should the teacher do?",
    options: [
      "Set up the Project and connector first, since every task benefits from maximum context",
      "Use research to find examples of warm school newsletters before rewording the paragraph",
      "Build a reusable Skill for paragraph rewording so the same request is standardized later",
      "Paste the paragraph into a plain chat with a short description of the tone she wants"
    ],
    answer: [3],
    explanation: "This is a quick, one-off edit, so a plain chat with a clear description of the desired tone is the proportionate choice. Setting up a Project and connector adds effort without improving a single-paragraph rewrite. Researching example newsletters is unnecessary for a tone adjustment she can describe directly. Building a Skill makes sense for a recurring, standardized procedure, not a single request."
  },
  {
    id: "d3-008",
    domain: "d3",
    task: "3.1",
    scenario: "s1",
    question: "A procurement operations lead is preparing a quarterly vendor review. The vendor contracts live in a Google Drive folder, and spend data is in an exported ledger file where totals must be exact. Which capabilities should she combine? Select 2.",
    options: [
      "Research, to look up each vendor's published pricing and estimate quarterly spend",
      "The Google Drive connector, to bring the contracts into the conversation from their source",
      "Memory, to store the contract terms so they are available in next quarter's review",
      "Code-executed analysis on the uploaded ledger, to compute exact spend totals per vendor",
      "An Artifact, to calculate the spend totals while presenting the review as a document"
    ],
    answer: [1, 3],
    explanation: "The contracts are already in Google Drive, so the connector brings them in from the source, and exact totals over a ledger call for code-executed analysis. Public pricing from research does not reflect the company's actual spend. Memory is not a reliable store for contract documents. An Artifact is a way to present content, not a calculation engine, so it does not guarantee exact totals."
  },
  {
    id: "d3-009",
    domain: "d3",
    task: "3.1",
    scenario: "s1",
    question: "An executive assistant wants a one-page prep brief each morning listing the day's meetings, their attendees, and any recent email exchanges with those attendees. Her organization approves the calendar and Gmail connectors. Which setup best fits?",
    options: [
      "Use research each morning to find public information about every attendee on the schedule",
      "Use the calendar and Gmail connectors so Claude reads the schedule and related threads directly",
      "Type the day's meetings into chat each morning and ask Claude to guess the likely topics",
      "Store the week's schedule in memory on Monday so Claude can recall it for each morning brief"
    ],
    answer: [1],
    explanation: "The brief depends on her actual schedule and email history, which the approved calendar and Gmail connectors make available from the source. Public research about attendees does not reveal the meetings or the internal email context. Typing meetings and asking Claude to guess topics invites invented content. A schedule stored in memory on Monday goes stale as meetings change during the week."
  },
  {
    id: "d3-010",
    domain: "d3",
    task: "3.1",
    scenario: "s1",
    question: "A customer support operations manager asked Claude's research feature to compare ticket volumes across her company's four support teams for the last two quarters. The result cited industry articles and gave no team-level figures. What is the best next step?",
    options: [
      "Rerun research with a more detailed prompt naming each of the four teams explicitly",
      "Ask Claude in chat to estimate each team's volume from the industry figures it found",
      "Raise the effort level so the research feature searches more thoroughly for the data",
      "Export the ticket data and use code-executed analysis on the uploaded file instead"
    ],
    answer: [3],
    explanation: "Research gathers public sources, and her internal ticket data is not public, so the capability was mismatched to the task. Uploading the export and using code-executed analysis works from the real data and computes exact figures. A more detailed research prompt or higher effort still cannot find data that is not publicly available. Estimating team volumes from industry figures produces invented numbers."
  },
  {
    id: "d3-011",
    domain: "d3",
    task: "3.1",
    scenario: "s1",
    question: "A learning and development lead wants every course designer in the department to produce learner feedback in the same rubric-based structure, regardless of which Project or chat they are working in. Which capability best achieves this?",
    options: [
      "An approved Skill that packages the rubric procedure and output format for everyone to use",
      "A long message each designer pastes into their chats describing the rubric and the format",
      "Each designer's memory, trained by repeatedly correcting feedback until it matches the rubric",
      "A single shared chat where all designers post their learner submissions for feedback"
    ],
    answer: [0],
    explanation: "A Skill packages a repeatable procedure and format so it produces consistent results across runs, users, and contexts, which is what a department-wide standard needs. A pasted message is easy to alter or forget, so consistency degrades. Memory is personal and implicit, so it will not reliably enforce the same structure for everyone. A single shared chat mixes unrelated submissions into one long context and does not scale."
  },
  {
    id: "d3-012",
    domain: "d3",
    task: "3.1",
    scenario: "s1",
    question: "A nonprofit program director has been relying on Claude's memory to keep the organization's grant eligibility rules available. Two colleagues now need Claude to apply the same rules in their own work. What is the best change?",
    options: [
      "Ask each colleague to repeat the rules in their chats until their memory learns them too",
      "Turn off memory so that Claude stops applying the rules inconsistently across the team",
      "Put the eligibility rules document into a shared Project that all three work inside",
      "Use research so Claude can look up the eligibility rules from the funder each time"
    ],
    answer: [2],
    explanation: "Shared, authoritative reference material belongs in a Project, where everyone works from the same documented source. Memory is personal and implicit, so training each colleague's memory separately is unreliable and hard to keep in sync. Turning off memory removes the director's convenience without giving the colleagues the rules. The rules are the organization's own, so public research may not find or match them."
  },
  {
    id: "d3-013",
    domain: "d3",
    task: "3.1",
    scenario: "s1",
    question: "A grant writer is drafting a proposal that must align with a foundation's newly published funding priorities and reuse language from the organization's past successful proposals. Which combination best fits?",
    options: [
      "A plain chat for everything, since Claude can recall both the priorities and the past proposals",
      "Research for the foundation's current priorities, plus a Project holding past proposals",
      "Memory for the past proposals, plus code-executed analysis to score alignment with priorities",
      "An Artifact for the draft, with Claude asked to infer the new priorities from older grants"
    ],
    answer: [1],
    explanation: "The newly published priorities are current public information that research can gather with sources, and the past proposals are internal reference material that a Project keeps available. A plain chat has neither the internal proposals nor reliable knowledge of new priorities. Memory is not a store for reference documents, and scoring alignment with code is not what the task needs. Inferring new priorities from old grants is guesswork."
  },
  {
    id: "d3-014",
    domain: "d3",
    task: "3.1",
    scenario: "s1",
    question: "A social media specialist asked Claude in chat for the character count of 30 draft posts so she could confirm each fits the platform limit. Spot checks show several counts are off by a few characters. What should she do?",
    options: [
      "Ask Claude to recount each post more carefully and to double-check its own numbers",
      "Switch to a more capable model tier, since counting errors indicate weak reasoning",
      "Shorten every post by ten characters to leave a safety margin against counting errors",
      "Use code-executed analysis to compute the counts so they are exact rather than estimated"
    ],
    answer: [3],
    explanation: "Character counts must be exact, and code execution produces them by running a calculation rather than by the model reading and estimating. Asking for a careful recount still relies on the same estimation and is not independent checking. A different tier does not turn estimation into exact computation. Trimming every post works around the problem at the cost of the content instead of fixing it."
  },
  {
    id: "d3-015",
    domain: "d3",
    task: "3.1",
    scenario: "s1",
    question: "A PMO lead wants a weekly status digest built from project update documents that teams save in a Google Drive folder, always in the same format and tone. Which setup best fits?",
    options: [
      "A Project with standing format instructions and the approved Google Drive connector",
      "A new chat each week where she pastes the updates and describes the format again",
      "Research each week, so Claude finds the latest project information automatically",
      "Memory, so Claude learns the format and recalls last week's updates on its own"
    ],
    answer: [0],
    explanation: "The task recurs, draws on documents in Drive, and needs a consistent format, so a Project with standing instructions plus the approved Drive connector covers all three. A fresh chat each week means repeated pasting and re-describing, which invites drift. Research gathers public sources, not internal Drive documents. Memory is implicit and personal, so it is not a dependable way to enforce a format or supply current updates."
  },

  // ---------------- 3.2 Model and Effort Selection ----------------
  {
    id: "d3-016",
    domain: "d3",
    task: "3.2",
    scenario: "s1",
    question: "A support team lead needs 200 short customer comments sorted into five clearly defined categories by end of day. A colleague will spot-check the results, and mistakes are easy to correct. Which model choice is most appropriate?",
    options: [
      "The most capable tier at the highest effort, since classification errors reflect on the team",
      "The most capable tier, run twice, so the two sets of labels can be compared for agreement",
      "A faster, lower-cost tier, since the task is simple, low stakes, and reviewed afterward",
      "Whichever tier is selected by default, since model choice makes no difference for labeling"
    ],
    answer: [2],
    explanation: "Sorting short comments into clear categories is a simple, low-stakes task with human review, so a faster, lower-cost tier meets the quality bar while saving time and cost. The most capable tier at highest effort spends extra time and cost on a task that does not need it, and running it twice doubles that cost. Model choice does matter, so ignoring it is not a defensible selection."
  },
  {
    id: "d3-017",
    domain: "d3",
    task: "3.2",
    scenario: "s1",
    question: "A strategy consultant is drafting a board recommendation on whether to exit a market. It must weigh conflicting financial, regulatory, and customer evidence from several uploaded reports. Which model choice fits best?",
    options: [
      "A more capable tier with higher effort, since the reasoning is complex and the stakes are high",
      "A faster, lower-cost tier, since the consultant will carefully review the draft before the board ever sees it",
      "A faster tier with lower effort, then ask it to add more nuance if the draft seems thin",
      "Any tier, since the uploaded reports already contain all the reasoning the draft needs"
    ],
    answer: [0],
    explanation: "Weighing conflicting evidence across several sources for a high-stakes board decision is complex reasoning, which is where a more capable tier and higher effort pay off. Human review is still essential but does not make up for weaker reasoning in the draft. Starting low and asking for more nuance trades quality for speed on a task where quality matters most. The reports contain evidence, not the synthesis, so tier choice still matters."
  },
  {
    id: "d3-018",
    domain: "d3",
    task: "3.2",
    scenario: "s1",
    question: "A department head asks an operations analyst why she used a faster, lower-cost tier to tidy up weekly meeting notes instead of the most capable one. Which justification is strongest?",
    options: [
      "Faster tiers are generally more accurate than capable tiers on short documents",
      "The cheapest option should always be chosen first, regardless of the task",
      "The most capable tier tends to invent more content, so it is the riskier choice for meeting notes",
      "The task is routine, output met the quality bar, and she reviews it anyway"
    ],
    answer: [3],
    explanation: "A sound defense ties the selection to the task: routine work, demonstrated adequate quality, and a review step that catches issues, so the extra time and cost of a more capable tier buys nothing. Claiming faster tiers are more accurate, or that capable tiers invent more, are unsupported generalizations. Always choosing the cheapest option ignores task complexity and stakes, which is the opposite of deliberate selection."
  },
  {
    id: "d3-019",
    domain: "d3",
    task: "3.2",
    scenario: "s1",
    question: "A paralegal-turned-compliance analyst gives a faster tier a well-structured prompt and six supplier contracts, asking which termination clauses interact with each other. The output handles each contract alone but misses the cross-contract interactions. What is the best next step?",
    options: [
      "Split the request into six separate chats so the faster tier handles one contract at a time",
      "Switch to a more capable tier and higher effort, since the task needs multi-document reasoning",
      "Keep the faster tier and add 'think about interactions' in capital letters to the prompt",
      "Ask the faster tier to rate its confidence and accept the answer if the rating is high"
    ],
    answer: [1],
    explanation: "The prompt is already well specified and the gap is reasoning across documents, which is the kind of complexity a more capable tier and higher effort handle better. Splitting into six chats removes the very cross-document view the task requires. Emphasis in capital letters does not add reasoning capacity. A self-rated confidence score is not independent verification and does not fix the missing analysis."
  },
  {
    id: "d3-020",
    domain: "d3",
    task: "3.2",
    scenario: "s1",
    question: "A retail merchandising assistant set Claude to the most capable tier at the highest effort and uses it all day to convert product bullet lists into title case. Responses are slow. What should he change?",
    options: [
      "Keep the settings, since the most capable tier guarantees the fewest formatting errors",
      "Keep the tier but break each list into smaller pieces so responses come back faster",
      "Switch to a faster, lower-cost tier with lower effort, since the task is simple formatting",
      "Move the work into a Project so the most capable tier responds more quickly"
    ],
    answer: [2],
    explanation: "Mechanical reformatting is simple and low stakes, so a faster, lower-cost tier at lower effort delivers the same result with less waiting and cost. No tier guarantees zero errors, and the capability is not needed here. Splitting lists into smaller pieces adds work without addressing the mismatch. A Project organizes context but does not change how fast a given tier responds."
  },
  {
    id: "d3-021",
    domain: "d3",
    task: "3.2",
    scenario: "s1",
    question: "A sales operations manager notices that proposals drafted in the team Project keep quoting a discount policy that was replaced last month. A colleague suggests moving to a more capable tier at higher effort. What is the better response?",
    options: [
      "Update the Project knowledge with the current policy; tier and effort cannot fix a stale source",
      "Raise the effort level only, since deeper reasoning will eventually notice that the policy is out of date",
      "Switch to the more capable tier, since it will know the newer discount policy on its own",
      "Ask Claude at the start of each proposal to ignore anything that seems out of date"
    ],
    answer: [0],
    explanation: "Quoting a replaced policy points to stale knowledge in the Project, so the fix is to update the source. Model tier and effort affect reasoning quality, not whether the Project is grounded in current material. A more capable tier has no way to know the company's internal policy changed. Asking Claude to ignore outdated content gives it no basis for knowing which content is outdated."
  },
  {
    id: "d3-022",
    domain: "d3",
    task: "3.2",
    scenario: "s1",
    question: "A marketing operations lead is writing team guidance on when the faster, lower-cost tier is a good default. Which tasks fit that tier well? Select 2.",
    options: [
      "Converting a list of 50 product names to a consistent capitalization style",
      "Drafting a sensitive layoff announcement that legal and HR must approve",
      "Generating 20 email subject line variants that the team will review and test",
      "Synthesizing three years of financial results into an investor narrative",
      "Reconciling conflicting interpretations of a new privacy regulation for counsel"
    ],
    answer: [0, 2],
    explanation: "Mechanical capitalization and generating reviewed subject line variants are simple, low-stakes, and easy to check, so the faster, lower-cost tier fits them well. A sensitive layoff announcement and an investor narrative are high stakes and demand careful judgment, so a more capable tier is the better match. Reconciling conflicting regulatory interpretations is complex reasoning with significant consequences, which also calls for a more capable tier and higher effort."
  },
  {
    id: "d3-023",
    domain: "d3",
    task: "3.2",
    scenario: "s1",
    question: "An events manager asks Claude to build a three-day conference schedule that satisfies dozens of speaker, room, and timing constraints. The first attempt violated several constraints. Assuming the constraints were stated clearly, which adjustment is most likely to help?",
    options: [
      "Lower the effort level so Claude answers faster and can retry many more times in a row",
      "Switch to a faster tier, since scheduling is a routine administrative task",
      "Remove half the constraints so the schedule is easier for Claude to satisfy",
      "Raise effort so Claude reasons more deliberately through each constraint"
    ],
    answer: [3],
    explanation: "Satisfying many interacting constraints is demanding reasoning, and higher effort trades some speed for more deliberate work through the problem. Lowering effort to retry quickly repeats shallow attempts. Treating it as routine and moving to a faster tier ignores the complexity the failure revealed. Dropping constraints changes the requirements instead of meeting them."
  },
  {
    id: "d3-024",
    domain: "d3",
    task: "3.2",
    scenario: "s1",
    question: "A school district communications officer must adapt an emergency closure notice for families, where any ambiguity could cause confusion about student pickup. Which approach fits the stakes?",
    options: [
      "Use a faster tier, since the notice is short and families will ask questions if unclear",
      "Use a more capable tier and still have a staff member review it before sending",
      "Use the most capable tier at highest effort and send the result without review",
      "Use any tier, but ask Claude to state that the notice has been verified for accuracy"
    ],
    answer: [1],
    explanation: "A public safety notice is high stakes, so a more capable tier reduces the risk of ambiguity, and human review remains required because the officer is accountable for what is sent. Relying on families to ask questions accepts confusion in an emergency. No tier removes the need for review. A statement from Claude that the notice is verified is not independent verification."
  },
  {
    id: "d3-025",
    domain: "d3",
    task: "3.2",
    scenario: "s1",
    question: "A brand strategist is running a rapid back-and-forth brainstorm of campaign themes, then plans to turn the best three into a carefully reasoned recommendation for the CMO. How should she approach model selection?",
    options: [
      "Use the most capable tier at highest effort for every turn, so nothing is missed",
      "Use the faster tier throughout, since brainstorming and recommendations are similar kinds of work",
      "Use a faster tier for the brainstorm, then a more capable tier for the final recommendation",
      "Use a more capable tier for the brainstorm, then a faster tier to write the recommendation"
    ],
    answer: [2],
    explanation: "Quick ideation benefits from speed and low cost, while the CMO recommendation needs careful reasoning, so matching tier to each phase gives the best balance. Using the most capable tier at highest effort for every turn slows the brainstorm without benefit. Using the faster tier throughout underserves the high-stakes recommendation. Reversing the pairing spends capability where it matters least and saves it where it matters most."
  },
  {
    id: "d3-026",
    domain: "d3",
    task: "3.2",
    scenario: "s1",
    question: "An operations director is writing model-selection guidance for a 40-person team that uses Claude for everything from inbox triage to vendor risk assessments. Which guidance is most defensible?",
    options: [
      "Default to a faster tier for routine work; use a more capable tier for complex or high-stakes work",
      "Always use the most capable tier, since consistency matters more than speed or cost",
      "Always use the faster tier, and ask colleagues to work harder on their prompts whenever output quality drops",
      "Let each person choose freely, since model selection is a personal preference"
    ],
    answer: [0],
    explanation: "Matching tier to task complexity and stakes balances quality, speed, and cost across a varied workload. Always using the most capable tier wastes time and cost on routine tasks. Always using the faster tier and blaming prompts ignores tasks that genuinely need deeper reasoning. Leaving it to personal preference gives the team no basis for consistent, defensible choices."
  },
  {
    id: "d3-027",
    domain: "d3",
    task: "3.2",
    scenario: "s1",
    question: "A finance business partner tells a colleague that because he used the most capable tier at high effort for a budget variance memo, it does not need checking before it goes to the CFO. How should the colleague respond?",
    options: [
      "Agree, since high effort means Claude has already verified each figure in the memo against the ledger",
      "Agree, but suggest asking Claude to append a note confirming its figures were all checked",
      "Suggest rerunning the memo on a faster tier and sending it only if both match",
      "Explain that tier and effort improve reasoning but do not replace his own verification"
    ],
    answer: [3],
    explanation: "A more capable tier and higher effort raise the quality of reasoning, but the author stays accountable and must verify figures before a CFO deliverable goes out. Higher effort is not the same as verification against source data. A note from Claude saying it checked itself is not independent confirmation. Agreement between two model runs does not establish that the figures are correct."
  },
  {
    id: "d3-028",
    domain: "d3",
    task: "3.2",
    scenario: "s1",
    question: "A customer insights manager is about to set the model for a recurring weekly survey-summary workflow her team will run for the next year. What is the best way to choose?",
    options: [
      "Pick the most capable tier, since a year-long workflow should start with the best option",
      "Run a few real past surveys through each tier, compare quality against her bar, then decide",
      "Pick the faster tier, since anything recurring should be as cheap as possible",
      "Ask Claude which tier it recommends and adopt that answer for the workflow"
    ],
    answer: [1],
    explanation: "Testing tiers on representative real inputs against a defined quality bar gives evidence for a choice that will be repeated many times. Defaulting to the most capable tier may pay for capability the task does not need over a whole year. Defaulting to the cheapest ignores whether it meets the bar. Adopting Claude's own recommendation without testing skips the evaluation she is responsible for."
  },
  {
    id: "d3-029",
    domain: "d3",
    task: "3.2",
    scenario: "s1",
    question: "During a live client call, an account manager wants Claude to pull quick, simple answers from an uploaded product sheet, such as dimensions and warranty terms. Which setup suits this best?",
    options: [
      "A faster tier at lower effort, since the lookups are simple and responsiveness matters",
      "The most capable tier at highest effort, since the client is watching the answers",
      "Research mode, so each answer arrives with external sources that the client can check later on",
      "A new Project created during the call, so the product sheet is properly organized first"
    ],
    answer: [0],
    explanation: "Simple lookups from a provided document do not need deep reasoning, and a live call puts a premium on speed, so a faster tier at lower effort fits. The most capable tier at highest effort adds delay without improving simple lookups. External research is unnecessary when the answers are in the uploaded sheet. Setting up a Project mid-call costs time and does nothing for a one-off lookup."
  },
  {
    id: "d3-030",
    domain: "d3",
    task: "3.2",
    scenario: "s1",
    question: "An e-commerce content team drafts hundreds of product descriptions each week. A two-week pilot on a faster, lower-cost tier passed editorial review at the required standard. A new manager wants to switch to the most capable tier 'to be safe.' What is the best recommendation?",
    options: [
      "Switch to the most capable tier, since higher capability is always safer for content that is published under the brand name",
      "Switch to the most capable tier at highest effort, and drop editorial review to offset the cost",
      "Keep the faster tier based on the pilot evidence, keep spot-check review, and escalate edge cases",
      "Keep the faster tier and stop editorial review, since the pilot proved the output is reliable"
    ],
    answer: [2],
    explanation: "The pilot showed the faster tier meets the standard, so keeping it is defensible on evidence, while ongoing spot checks and escalating unusual items manage the remaining risk. Switching for safety alone adds cost without a demonstrated quality gap. Dropping editorial review to offset cost removes the safeguard. Ending review entirely because of a short pilot over-trusts the output."
  },

  // ---------------- 3.3 Context and Memory Management ----------------
  {
    id: "d3-031",
    domain: "d3",
    task: "3.3",
    scenario: "s1",
    question: "A business analyst has been working with Claude in one chat for most of the day on a requirements document. Claude has started dropping constraints agreed hours earlier. What is the most effective next step?",
    options: [
      "Keep going in the same chat and restate each constraint whenever Claude drops one",
      "Have Claude summarize agreed decisions and constraints, then continue in a new chat from that summary",
      "Switch to a more capable tier in the same chat so it can hold onto the earlier constraints",
      "Delete the oldest messages from the chat so Claude focuses only on the most recent part of the discussion today"
    ],
    answer: [1],
    explanation: "When a long conversation starts losing earlier decisions, summarizing what matters and restarting gives Claude a clean, compact context with the constraints stated up front. Restating constraints piecemeal keeps the cluttered context that caused the problem. A different tier does not fix a long, noisy context. Removing old messages would discard the very constraints that were agreed early on."
  },
  {
    id: "d3-032",
    domain: "d3",
    task: "3.3",
    scenario: "s1",
    question: "A change management consultant will work on a client's reorganization over eight weeks, returning several times a week with the same org charts, interview notes, and engagement goals. How should she manage context?",
    options: [
      "Keep one ongoing chat for the full eight weeks so the whole history is always available to Claude",
      "Rely on memory to retain the org charts and interview notes between sessions",
      "Start fresh chats and re-upload all the materials at the beginning of every working session",
      "Persist the materials and engagement goals in a Project and start focused chats inside it"
    ],
    answer: [3],
    explanation: "Multi-session work on the same materials is what a Project is for: the reference material and goals persist while each chat stays focused. A single chat for eight weeks grows long and noisy and loses earlier details. Memory is not a reliable store for documents. Re-uploading everything each session is repetitive and invites missing or outdated files."
  },
  {
    id: "d3-033",
    domain: "d3",
    task: "3.3",
    scenario: "s1",
    question: "A project manager moved from the marketing team to the finance team three months ago. Claude still frames her answers around campaign planning. What should she do?",
    options: [
      "Review her memory and edit or delete the entries that describe her old marketing role",
      "Add 'I now work in finance' to the start of every new chat she opens",
      "Turn off memory permanently so that her old marketing role can never influence answers again",
      "Use incognito chats for all of her finance work so the old marketing context is never applied to it"
    ],
    answer: [0],
    explanation: "The symptom points to outdated memory, so reviewing it and editing or deleting the stale entries fixes the source while keeping memory useful. Restating her role in every chat works around the problem without correcting it. Turning memory off permanently discards its benefits to fix one stale entry. Moving all work to incognito gives up memory and history entirely rather than maintaining their quality."
  },
  {
    id: "d3-034",
    domain: "d3",
    task: "3.3",
    scenario: "s1",
    question: "An HR manager wants to explore a one-off hypothetical about how she might restructure her personal schedule for a sabbatical. She does not want this exploration to shape Claude's future responses in her work chats. What should she use?",
    options: [
      "Her HR Project, so the conversation stays organized alongside her other work",
      "A normal chat, then ask Claude at the end to forget everything that was discussed in it",
      "An incognito chat, so the exploration stays out of conversation history and memory",
      "A normal chat, then delete her entire memory afterward to remove any trace of the sabbatical topic"
    ],
    answer: [2],
    explanation: "Incognito chats are excluded from conversation history and memory, which is exactly what she needs for a one-off exploration that should not influence future work. Putting it in her HR Project mixes unrelated personal content into work context. Asking Claude to forget is not a reliable memory control. Deleting her entire memory afterward wipes useful context to remove one conversation."
  },
  {
    id: "d3-035",
    domain: "d3",
    task: "3.3",
    scenario: "s1",
    question: "A marketing analyst just finished a long chat producing a Q3 performance report. She now wants help planning an unrelated product launch campaign. What is the best way to proceed?",
    options: [
      "Continue in the same chat, since Claude already knows her writing style from the report",
      "Ask Claude to forget the report first, then continue in the same chat with the campaign",
      "Switch to a more capable tier in the same chat to handle both topics without confusion",
      "Start a new chat for the campaign, bringing only the context it actually needs"
    ],
    answer: [3],
    explanation: "An unrelated task deserves a clean context, so starting a new chat with only the relevant information prevents report details from leaking into the campaign work. Continuing in the same chat carries a long, irrelevant history. Asking Claude to forget does not remove the earlier content from the conversation. A different tier does not solve the problem of mixed, unrelated context."
  },
  {
    id: "d3-036",
    domain: "d3",
    task: "3.3",
    scenario: "s1",
    question: "A customer success team lead notices that only she gets answers reflecting the team's escalation rules, because Claude's memory picked them up from her past chats. Her teammates get generic answers. What is the best fix?",
    options: [
      "Document the escalation rules in a shared team Project so everyone works from the same source",
      "Ask each teammate to discuss the escalation rules with Claude until their own memory captures them all",
      "Share her personal memory entries with the team by copying them into a group email",
      "Turn off her memory so that her answers match the generic ones her teammates currently receive"
    ],
    answer: [0],
    explanation: "Team-wide rules are shared reference knowledge and belong in a Project, which gives everyone the same explicit source. Memory is personal and implicit, so building it up separately per teammate is unreliable. Emailing memory entries does not make Claude use them. Turning off her memory makes everyone equally uninformed rather than equally informed."
  },
  {
    id: "d3-037",
    domain: "d3",
    task: "3.3",
    scenario: "s1",
    question: "An independent consultant serves two competing retail clients. Recently, drafts for one client have used product names and terminology from the other. Which actions address the cause? Select 2.",
    options: [
      "Raise the effort level so Claude takes more care to separate the two clients",
      "Keep each client's materials and work in its own separate Project",
      "Combine both clients into one long chat so Claude can see the difference clearly",
      "Add 'do not mention the other client' to the end of each prompt for both clients",
      "Review memory and delete entries that carry one client's details into the other's work"
    ],
    answer: [1, 4],
    explanation: "Cross-client leakage comes from mixed context, so separate Projects keep each client's materials apart, and deleting memory entries that carry one client's details removes the other source of contamination. Higher effort does not change which context Claude draws on. Combining both clients in one chat makes the mixing worse. A reminder in each prompt does not remove the underlying contaminated context and relies on the model to know what belongs to whom."
  },
  {
    id: "d3-038",
    domain: "d3",
    task: "3.3",
    scenario: "s1",
    question: "A curriculum designer is about to restart a long chat about a new course. She asks Claude to write a summary to carry into the new chat. What should the summary mainly contain?",
    options: [
      "The full transcript of the conversation, lightly edited for readability",
      "Only the latest draft, since earlier decisions are already reflected in it",
      "Decisions, constraints, open questions, and the current draft state",
      "A list of every idea discussed, including those that were rejected along the way"
    ],
    answer: [2],
    explanation: "A good restart summary carries forward what the next session needs to act on: decisions, constraints, open questions, and where the draft stands. The full transcript recreates the long, noisy context she is trying to leave behind. The draft alone loses the reasoning and constraints that are not visible in it. Listing every idea, including rejected ones, invites Claude to revisit options already ruled out."
  },
  {
    id: "d3-039",
    domain: "d3",
    task: "3.3",
    scenario: "s1",
    question: "An instructional coach once told Claude she likes playful emoji in casual notes. Now playful touches show up in her formal reports to the district office, while the rest of what memory knows about her is accurate and useful. What should she do?",
    options: [
      "Turn off memory entirely so no stored preference can affect formal reports",
      "Edit or delete the specific memory entry about playful style and keep the rest",
      "Do all formal report writing in incognito chats from now on so memory is not applied",
      "Add a line to each formal report request asking Claude to be more professional"
    ],
    answer: [1],
    explanation: "Only one memory entry is causing the problem, so editing or deleting that entry fixes it while preserving the accurate, useful context. Turning off memory entirely throws away the good along with the bad. Moving formal work to incognito gives up history and memory for that work without fixing the stale entry. Adding a reminder to every request works around the problem rather than correcting it."
  },
  {
    id: "d3-040",
    domain: "d3",
    task: "3.3",
    scenario: "s1",
    question: "A public relations manager wants Claude to consistently remember that she prefers executive summaries of three bullets at the top of any long answer, in every chat she has. Which approach fits this kind of preference best?",
    options: [
      "A shared team Project, so the preference is stored with the team's reference documents",
      "A Skill, so the three-bullet format is packaged as a reusable organization-wide procedure",
      "An incognito chat, so the preference is applied without being recorded in history",
      "Memory, since this is a stable personal preference that should apply across her chats"
    ],
    answer: [3],
    explanation: "A stable personal preference that should carry across all her conversations is a good fit for memory, which she can review and edit if it changes. A shared team Project would impose her personal preference on colleagues and only applies inside that Project. A Skill is for packaging a procedure for broader, repeatable use, which is heavier than this need. Incognito chats are excluded from memory, so they work against retaining the preference."
  },
  {
    id: "d3-041",
    domain: "d3",
    task: "3.3",
    scenario: "s1",
    question: "A product marketing manager has changed the target audience for a launch brief three times within one long chat. Claude's latest draft blends elements of all three audiences. What is the best way forward?",
    options: [
      "Start a new chat with a concise statement of the current audience and requirements only",
      "Stay in the same chat and ask Claude to use only the most recent audience definition from now on",
      "Raise the effort level so Claude works out for itself which audience is the intended one",
      "Ask Claude to list the three audiences and choose the one it thinks fits best"
    ],
    answer: [0],
    explanation: "Contradictory instructions accumulated in one chat compete with each other, so restarting with a single, current set of requirements removes the conflict. Asking Claude to use the latest audience leaves the conflicting earlier instructions in context. Higher effort does not resolve which instruction is authoritative. Letting Claude choose the audience delegates a decision that belongs to the manager."
  },
  {
    id: "d3-042",
    domain: "d3",
    task: "3.3",
    scenario: "s1",
    question: "A facilities operations lead's Project contains both the current building safety procedures and the version they replaced. Answers sometimes mix the two. What should he do?",
    options: [
      "Add a Project instruction telling Claude to prefer whichever document seems more recent",
      "Switch to a more capable tier so it can tell which procedure version is authoritative",
      "Remove the superseded procedures so only the current version remains",
      "Rename the old file with 'OLD' in the title and leave both documents in the Project"
    ],
    answer: [2],
    explanation: "Keeping the Project's context clean means removing material that has been superseded, so Claude can only draw on the current procedures. An instruction to prefer the more recent-seeming document still leaves both in context and relies on the model guessing. A more capable tier still sees both versions. Renaming the old file is a weak signal that does not prevent it from being used."
  },
  {
    id: "d3-043",
    domain: "d3",
    task: "3.3",
    scenario: "s1",
    question: "A training coordinator wants to teach colleagues when a long chat has degraded enough that they should summarize and restart. Which signs indicate that? Select 2.",
    options: [
      "Claude's responses are arriving more quickly than they did earlier in the chat",
      "The colleague has asked several follow-up questions on the same topic",
      "Claude starts proposing options that were already considered and rejected",
      "Claude contradicts a constraint that was agreed earlier in the conversation",
      "Claude has produced an Artifact as part of its response to a request"
    ],
    answer: [2, 3],
    explanation: "Reintroducing rejected options and contradicting earlier agreed constraints are signs that the conversation's context is no longer being used well, so a summary and restart are warranted. Faster responses say nothing about lost context. Asking several follow-up questions is normal iterative work, not degradation. Producing an Artifact is an ordinary output format, not a warning sign."
  },
  {
    id: "d3-044",
    domain: "d3",
    task: "3.3",
    scenario: "s1",
    question: "A payroll specialist says she can paste confidential employee salary data into Claude, which her policy does not allow, as long as she uses an incognito chat. How should a colleague respond?",
    options: [
      "Agree, since incognito chats are deleted afterward and the data leaves no lasting record",
      "Explain that incognito controls history and memory but does not change what is disclosed",
      "Agree, provided she also turns off memory in her settings before starting the incognito chat",
      "Suggest she use a private Project instead, since only she can see its contents"
    ],
    answer: [1],
    explanation: "Incognito chats keep a conversation out of history and memory, but the data is still shared with Claude, so policy on what may be disclosed still applies. Treating incognito as permission to share prohibited data misunderstands what it controls. Turning off memory as well does not change disclosure either. A private Project limits who sees the content but still uploads data the policy forbids."
  },
  {
    id: "d3-045",
    domain: "d3",
    task: "3.3",
    scenario: "s1",
    question: "A research operations lead is going on leave and handing a month-long vendor evaluation to a colleague. All the work so far lives in several of her personal chats. What is the best way to hand over context?",
    options: [
      "Send the colleague links to her chats and suggest reading them from start to finish",
      "Ask the colleague to rely on Claude's memory to recall what was discussed",
      "Let the colleague start over from scratch so the evaluation is not biased by her work",
      "Summarize findings, decisions, and open items, and set up a shared Project with the materials"
    ],
    answer: [3],
    explanation: "A handoff needs a concise record of where things stand plus a durable shared home for the materials, which a summary and a shared Project provide. Long personal chats are hard to follow and may not be accessible or clear to someone else. Memory is personal to her, so it will not carry her work to the colleague. Starting over wastes a month of work rather than transferring it."
  }
]);
