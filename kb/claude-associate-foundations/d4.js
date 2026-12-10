KB.add("claude-associate-foundations", [
  // ---------------- 4.1 End-to-End Deliverable Workflows ----------------
  {
    id: "d4-001",
    domain: "d4",
    task: "4.1",
    scenario: "s1",
    question: "A business analyst is asked to produce a market-entry recommendation for the leadership team in three weeks. The request arrived as a two-line email. She plans to use Claude for research, data analysis and the final plan. What should she do first?",
    options: [
      "Run a broad research query on the target market right away so the findings can show what the requirements ought to be",
      "Work with Claude to pin down the decision the recommendation must support, its audience, success criteria and scope before any research",
      "Ask Claude to write the complete recommendation in a single prompt, then trim the sections leadership turns out not to need",
      "Upload last year's market report and ask Claude to refresh its numbers so the new recommendation starts from a known baseline"
    ],
    answer: [1],
    explanation: "End-to-end deliverables start with requirements analysis: the decision, audience, criteria and scope determine what research and analysis are needed. Researching first lets the findings drive the scope instead of the business need. A one-shot full recommendation skips the stages and their checkpoints entirely. Refreshing an old report assumes last year's questions are this year's questions and invites Claude to update figures it cannot actually source."
  },
  {
    id: "d4-002",
    domain: "d4",
    task: "4.1",
    scenario: "s1",
    question: "An operations lead used Claude's research feature to map the vendor landscape for warehouse automation. The report is well organized and every claim carries a citation. She is about to ask Claude to turn it into a shortlist and procurement plan. What should she do before the synthesis step?",
    options: [
      "Proceed to synthesis, because research mode attaches a source to every claim and that is what makes the claims reliable",
      "Ask Claude in the same chat to rate the reliability of each of its own sources on a scale of one to five",
      "Open the sources behind the claims the plan relies on and confirm they support them",
      "Rerun the research with a different model and keep only the claims that appear in both of the resulting reports"
    ],
    answer: [2],
    explanation: "Citations make claims checkable, not correct. Before research feeds a plan, the claims the plan depends on should be confirmed against their sources, and unsupported ones removed or flagged. Assuming citations equal accuracy skips that Discernment step. Asking Claude to grade its own sources is not independent confirmation. Agreement between two model runs can repeat the same error and still never checks the sources themselves."
  },
  {
    id: "d4-003",
    domain: "d4",
    task: "4.1",
    scenario: "s1",
    question: "A project manager needs the median resolution time per ticket category from an 18-month export of support tickets. The figures will set targets in a service-improvement plan presented to the COO. How should she get the numbers?",
    options: [
      "Upload the export and have Claude compute the medians with code execution, then spot-check one category by hand",
      "Paste a summary of ticket counts into chat and ask Claude to estimate typical resolution times for each category",
      "Ask the research feature for industry benchmark resolution times and use those in place of the team's own data",
      "Have Claude read the export inline and describe the main trends it notices in prose, without running calculations"
    ],
    answer: [0],
    explanation: "Figures that set targets must be exact, which is what code-executed analysis provides, and a quick spot check confirms the data was read as intended. Estimating from a summary produces plausible but unverified numbers. Industry benchmarks answer a different question than the team's own performance. A prose description of trends gives no exact medians and leaves the plan resting on impressions."
  },
  {
    id: "d4-004",
    domain: "d4",
    task: "4.1",
    scenario: "s1",
    question: "An HR manager has finished the research and analysis stages for an onboarding redesign: cited findings on new-hire attrition drivers and code-computed 90-day retention by department. She now asks Claude to synthesize an actionable plan. Which request will best produce one?",
    options: [
      "Ask Claude to summarize all of the findings as thoroughly as possible so that nothing from the research is lost",
      "Ask Claude for a plan with the most aggressive timeline possible, to signal urgency to the leadership team",
      "Start a fresh chat with none of the earlier material so the plan is not biased by the research findings",
      "Ask for actions with owners, timing and dependencies, each tied to a finding, plus assumptions"
    ],
    answer: [3],
    explanation: "Synthesis turns evidence into action: owners, timing and dependencies make the plan executable, and tracing each action to a finding keeps it grounded while listed assumptions show what still needs confirming. A thorough summary restates the research rather than producing a plan. An arbitrarily aggressive timeline is not grounded in the analysis. Dropping the earlier material discards the evidence the plan is supposed to rest on."
  },
  {
    id: "d4-005",
    domain: "d4",
    task: "4.1",
    scenario: "s1",
    question: "A management consultant is running a two-week client benchmarking engagement with Claude: scoping, external research, analysis of the client's cost data, and a final recommendations report. How should she organize the work across these stages?",
    options: [
      "Run every stage in one long chat so that Claude can always see each earlier message when working on the next stage",
      "Open a standalone chat for each stage and re-explain the engagement from memory at the start of each one",
      "Use a Project that holds the agreed brief and each validated stage output, reviewing results before the next stage",
      "Ask Claude to complete all four stages autonomously in one request and review only the final report"
    ],
    answer: [2],
    explanation: "A Project keeps the brief and approved outputs available across sessions, and a review checkpoint between stages stops errors in research or analysis from flowing into the recommendations. One very long chat accumulates noise and gives no natural checkpoints. Re-explaining from memory each time loses detail and creates drift. Reviewing only the final report means errors from early stages are buried and hard to trace."
  },
  {
    id: "d4-006",
    domain: "d4",
    task: "4.1",
    scenario: "s1",
    question: "A marketing manager receives a one-line request from the CMO: \"Look into whether we should start a podcast.\" She wants to use Claude to help deliver a recommendation. What is the most useful thing Claude can do at the requirements stage?",
    options: [
      "Draft the questions and assumptions to confirm with the CMO, such as goals and budget",
      "Decide what the CMO most likely meant and proceed with research and analysis on that interpretation",
      "Skip requirements and run broad research on podcasting so the CMO can choose a direction afterward",
      "Write a full podcast launch plan straight away, since a concrete draft is the fastest way to surface the CMO's real requirements"
    ],
    answer: [0],
    explanation: "Claude is well suited to surfacing the open questions and hidden assumptions in a vague request, while the human confirms them with the requester. Letting Claude guess the CMO's intent delegates a judgment only the requester can make. Broad research without a defined question wastes effort and produces an unfocused deliverable. Jumping straight to a launch plan presumes the answer is yes before the question is even defined."
  },
  {
    id: "d4-007",
    domain: "d4",
    task: "4.1",
    scenario: "s1",
    question: "An education program coordinator is preparing a grant proposal on peer tutoring. A research report from Claude cites a striking effect size \"from a recent meta-analysis,\" but the linked source is a tutoring vendor's marketing page. What should she do with this figure?",
    options: [
      "Keep the figure, since the vendor page names the meta-analysis and that is enough attribution for a proposal",
      "Soften the wording to \"studies suggest\" and keep the figure in the proposal without any citation attached",
      "Ask Claude to rewrite the citation so that it points to the meta-analysis instead of the vendor page",
      "Find the meta-analysis itself and confirm the figure there, or flag it as unverified and leave it out"
    ],
    answer: [3],
    explanation: "A secondary, commercially motivated source is not evidence for the underlying claim; the figure must be confirmed in the primary study or excluded. Relying on the vendor's attribution accepts an unverified number in a funding document. Vaguer wording hides the problem rather than fixing it. Having Claude rewrite the citation creates a reference nobody has checked, which risks a fabricated citation."
  },
  {
    id: "d4-008",
    domain: "d4",
    task: "4.1",
    scenario: "s1",
    question: "An operations analyst uses code-executed analysis on a year of shipment records to plan next quarter's warehouse staffing. The output shows a sudden 40% drop in volume in March that nobody on the team remembers. What should he do before building the plan?",
    options: [
      "Build the staffing plan around the March drop, since code execution makes the computation exact",
      "Have Claude check March for missing or duplicated records and explain its handling",
      "Ask Claude to smooth March with the average of its neighboring months so it does not distort the staffing plan",
      "Remove March from the dataset and rerun the analysis without noting the exclusion in the plan"
    ],
    answer: [1],
    explanation: "Code execution makes the arithmetic exact, but it cannot fix problems in the input data; an unexpected anomaly calls for checking the data and the handling assumptions before acting. Treating the result as true because it was computed confuses exact calculation with correct data. Smoothing or silently dropping the month alters the evidence without understanding it, and the silent exclusion also hides a material choice from readers of the plan."
  },
  {
    id: "d4-009",
    domain: "d4",
    task: "4.1",
    scenario: "s1",
    question: "A project manager is designing how her team will use Claude to produce a quarterly business review: requirements, research, data analysis and a final plan. Which two practices most improve the reliability of the finished deliverable? Select 2.",
    options: [
      "Let Claude fill any gaps in the data with plausible values so the analysis stage is never blocked",
      "Place a human review checkpoint after research and after analysis, before outputs feed the next stage",
      "Merge requirements, research and synthesis into a single prompt to keep the context consistent",
      "Treat research citations as verified once they appear in a well-formatted artifact",
      "Use code execution for figures that must be exact rather than having Claude estimate them in prose"
    ],
    answer: [1, 4],
    explanation: "Checkpoints between stages catch errors before they compound, and code execution makes figures that must be exact actually exact. Filling data gaps with plausible values invents evidence. Collapsing every stage into one prompt removes the checkpoints and makes problems hard to locate. Formatting has no bearing on whether citations support the claims; that still has to be checked."
  },
  {
    id: "d4-010",
    domain: "d4",
    task: "4.1",
    scenario: "s1",
    question: "A strategy planning lead is halfway through a Claude-supported expansion plan scoped to North America when the sponsor adds EMEA to the scope. Research and analysis for North America are complete and reviewed. What is the best way to handle the change?",
    options: [
      "Ask Claude to add an EMEA section to the final plan using what it generally knows about the region",
      "Keep the original scope and add a note in the appendix stating that EMEA was out of scope",
      "Update the requirements brief, then run research and analysis for EMEA before revising the synthesis",
      "Restart the whole deliverable from scratch in a new Project with none of the reviewed material"
    ],
    answer: [2],
    explanation: "A scope change belongs at the requirements stage, and the affected downstream stages must then be run for the new region so the plan stays evidence-based, while the reviewed North America work is kept. Patching the plan from general knowledge skips research and analysis for EMEA. Ignoring the sponsor's change fails the requirement. Starting over throws away reviewed work that is still valid."
  },
  {
    id: "d4-011",
    domain: "d4",
    task: "4.1",
    scenario: "s1",
    question: "A business analyst reviews Claude's synthesized plan for reducing customer onboarding time. One recommendation is to hire two additional implementation specialists, but none of the research or analysis looked at headcount or capacity. What should she do?",
    options: [
      "Have Claude map each recommendation to its supporting finding; cut or label the rest",
      "Keep the hiring recommendation, since adding people is a reasonable fix for slow onboarding in general",
      "Ask Claude to add several more recommendations so the hiring item is less prominent in the plan",
      "Switch to a more capable model and regenerate the plan until the hiring recommendation no longer appears in it"
    ],
    answer: [0],
    explanation: "Synthesis should only recommend what the evidence supports; tracing each recommendation to a finding exposes unsupported items, which can then be removed or labeled as assumptions needing further work. Keeping it because it sounds reasonable is exactly the unsupported content Discernment should catch. Diluting it does not remove it. Regenerating until it disappears hides the symptom without checking the rest of the plan for the same problem."
  },
  {
    id: "d4-012",
    domain: "d4",
    task: "4.1",
    scenario: "s1",
    question: "A consultant is preparing a pricing review that needs both the client's internal sales history, stored in Google Drive, and external context on competitor pricing. How should she bring these sources into the workflow?",
    options: [
      "Use the research feature for everything, since it can search the web and should find the client's sales figures there too",
      "Rely on Claude's built-in knowledge for the market context so there are no citations to check later",
      "Paste the internal figures into a research request and ask it to validate them against public sources",
      "Pull internal files through the Google Drive connector, use research for external context, and label each"
    ],
    answer: [3],
    explanation: "Each source type has a fitting capability: a connector brings in the client's own files and research gathers cited external context, and keeping them labeled lets reviewers see which claims rest on internal data and which on public sources. Internal sales history is not on the public web. Built-in knowledge offers no sources and may be out of date. Public sources cannot validate private internal figures."
  },
  {
    id: "d4-013",
    domain: "d4",
    task: "4.1",
    scenario: "s1",
    question: "A nonprofit program manager used Claude at every stage of a community needs assessment that will go to the board for a funding vote. Each stage used the same Project instructions. She is considering sending the final plan straight to the board. What should she do?",
    options: [
      "Send it as is, because each stage was produced by Claude with the same consistent instructions",
      "Review it as the accountable author, rechecking key figures, sources and recommendations before it goes out",
      "Add a statement that the plan was AI-generated, which shifts responsibility for any errors to the tool",
      "Ask Claude to perform a final self-review and send the plan to the board if it reports no issues"
    ],
    answer: [1],
    explanation: "The human who delivers the work remains accountable for it, and a board funding decision is high stakes, so key figures, sources and recommendations should be rechecked. Consistent instructions do not guarantee correct content. Disclosure of AI use is good practice but does not transfer accountability. A self-review by Claude is not independent verification."
  },

  // ---------------- 4.2 Delegation and Workflow Redesign ----------------
  {
    id: "d4-014",
    domain: "d4",
    task: "4.2",
    scenario: "s1",
    question: "A talent acquisition team is redesigning how it notifies candidates who were not selected. Early-stage applicants get a standard note; final-round candidates have usually met the team several times. Which allocation best reflects Delegation criteria?",
    options: [
      "Claude drafts and sends every rejection message, including final-round ones, to keep turnaround fast",
      "Recruiters write every message by hand, since any AI involvement in hiring communication is inappropriate",
      "Claude decides which finalists to reject from the interview notes, and recruiters send the messages",
      "Claude drafts the standard early-stage notes for recruiter review; recruiters personally handle final-round conversations"
    ],
    answer: [3],
    explanation: "Routine, low-stakes notes are good candidates for AI drafting with review, while final-round rejections call for empathy and a personal relationship, so they stay with a person. Sending everything automatically over-delegates the sensitive cases. Banning AI entirely ignores the low-risk steps it can safely support. Letting Claude decide who is rejected hands over a consequential judgment about people that the hiring team must own."
  },
  {
    id: "d4-015",
    domain: "d4",
    task: "4.2",
    scenario: "s1",
    question: "A procurement team is redesigning how it notifies suppliers of changed payment terms. Claude can draft each notice from the contract summary. Which factor most strongly argues that a person must review every notice before it is sent?",
    options: [
      "The notices are external, hard to retract once sent, and contractually binding",
      "The notices follow a repetitive structure that changes very little from one supplier's contract to the next",
      "Drafting each notice by hand currently takes the team several hours of work every single week",
      "Some members of the team have only recently started using Claude for any kind of drafting work"
    ],
    answer: [0],
    explanation: "Low reversibility, external delivery and contractual stakes are the Delegation criteria that call for human review. A repetitive structure actually argues for more delegation, not less. Time spent drafting is a reason to involve Claude, not a reason for review. Team inexperience may justify training but does not by itself determine the review level of the step."
  },
  {
    id: "d4-016",
    domain: "d4",
    task: "4.2",
    scenario: "s1",
    question: "A sales operations manager has Claude score and rank account managers for the annual bonus pool using CRM exports, and plans to publish the ranking to the team unchanged. What is the core problem with this workflow?",
    options: [
      "Model choice: a more capable model would be needed to produce a fair and defensible ranking",
      "Format: the ranking should be delivered as an artifact rather than as an inline chat response",
      "Over-delegation: Claude can compile metrics, but the manager must own the ranking",
      "Nothing, provided the CRM data is complete and the scoring prompt is written precisely enough to be fair"
    ],
    answer: [2],
    explanation: "Compensation decisions about people are high stakes, require context and judgment, and need a clearly accountable human, so Claude should support the analysis while the manager decides. A better model does not change who must be accountable. Output format is irrelevant to the delegation issue. Complete data and a precise prompt still leave a consequential people decision with no human judgment applied."
  },
  {
    id: "d4-017",
    domain: "d4",
    task: "4.2",
    scenario: "s1",
    question: "A customer success lead is redesigning churn-risk outreach. The steps are: summarize account health from usage data, draft a check-in email, decide whether to offer a retention discount, and call customers who are visibly upset. Which allocation is best?",
    options: [
      "AI-executed: health summary and discount decision; human-reviewed: email; human-retained: the call",
      "AI-executed: health summary; human-reviewed: email; human-retained: discount and call",
      "Human-reviewed: every step, since no step of customer outreach should ever run without a person checking it",
      "AI-executed: health summary, email and call script; human-retained: nothing beyond a final approval"
    ],
    answer: [1],
    explanation: "An internal summary is low stakes and easy to correct, the customer email is external so it gets review, and the discount commits company money while the call requires empathy, so both stay with a person. Letting Claude decide discounts delegates a financial commitment. Reviewing every step adds cost to the low-risk summary without benefit. Scripting the call and keeping only a final approval removes the human judgment the sensitive steps need."
  },
  {
    id: "d4-018",
    domain: "d4",
    task: "4.2",
    scenario: "s1",
    question: "In a communications team, a coordinator retypes raw meeting notes into a standard internal template, and a senior manager then checks each formatted note line by line before it is filed. The notes are internal and easy to correct. How should the workflow be redesigned?",
    options: [
      "Keep the current process, because every AI-produced document needs a senior manager's line-by-line check",
      "Have Claude format the notes and also decide which action items are assigned to which colleagues",
      "Stop producing the formatted notes entirely, since they are internal and the stakes are low anyway",
      "Let Claude format the notes from the raw text, with the coordinator doing a quick read before filing"
    ],
    answer: [3],
    explanation: "Low stakes and easy reversibility support delegating the formatting with light review by the person who took the notes. Requiring senior line-by-line review over-invests in a low-risk step. Having Claude assign action items extends delegation into decisions about people's work that the team should make. Dropping the notes removes a deliverable the team presumably still needs."
  },
  {
    id: "d4-019",
    domain: "d4",
    task: "4.2",
    scenario: "s1",
    question: "An HR team wants Claude to draft answers for a new intranet FAQ about the parental leave policy. Employees will use the answers to plan their leave. Which workflow keeps accountability correctly placed?",
    options: [
      "Claude drafts and publishes the answers directly, and employees report any errors they come across",
      "Claude drafts the answers and checks them against the handbook itself, which serves as the review step",
      "Claude drafts answers from the handbook, and the HR policy owner approves each one before publication",
      "HR writes every answer by hand, since policy content should not involve Claude at any stage of the work"
    ],
    answer: [2],
    explanation: "Employees will act on these answers, so a named policy owner must approve them, while Claude can still do the drafting. Publishing directly makes employees the error detectors after harm may have occurred. A self-check by Claude is not independent review and assigns no accountable person. Excluding Claude entirely gives up a safe efficiency gain when review already controls the risk."
  },
  {
    id: "d4-020",
    domain: "d4",
    task: "4.2",
    scenario: "s1",
    question: "A school counseling office receives a high volume of parent emails, ranging from scheduling questions to concerns about a child's wellbeing. The head counselor wants to use Claude to reduce the load. Which design is most appropriate?",
    options: [
      "Use Claude to sort emails and draft logistical replies, while counselors personally answer wellbeing concerns",
      "Use Claude to draft every reply, including wellbeing concerns, and send each one under the counselor's name after a quick skim",
      "Avoid Claude entirely, since any communication with parents depends on empathy and professional judgment",
      "Have Claude write the wellbeing replies too, and add a line to each one noting that it was generated by AI"
    ],
    answer: [0],
    explanation: "Sorting and scheduling replies are routine and low stakes, while wellbeing concerns need empathy and professional judgment, so those stay with counselors. Drafting sensitive replies and sending them after a skim is over-delegation with only nominal review. Excluding Claude from the logistical work wastes a safe gain. A disclosure line does not supply the empathy and judgment the sensitive messages require."
  },
  {
    id: "d4-021",
    domain: "d4",
    task: "4.2",
    scenario: "s1",
    question: "An operations lead is mapping a vendor onboarding workflow to decide where Claude fits. Which two signals indicate that a step is a good candidate to be AI-executed with minimal review? Select 2.",
    options: [
      "The step commits the company to a contractual obligation with the vendor",
      "The step requires judging a vendor's trustworthiness from a sensitive conversation",
      "The output stays internal and is easy to correct if it turns out to be wrong",
      "The step is the one that currently consumes the most staff time each month",
      "The output follows a defined format that can be checked against clear criteria"
    ],
    answer: [2, 4],
    explanation: "Internal, easily reversible outputs with clear, checkable criteria are the profile of steps that can be AI-executed with light review. Contractual commitments are high stakes and hard to reverse. Judging trustworthiness from a sensitive conversation needs human judgment. Time consumption shows where Claude might help, but says nothing about how much review the step needs."
  },
  {
    id: "d4-022",
    domain: "d4",
    task: "4.2",
    scenario: "s1",
    question: "Six months ago a PMO introduced Claude-drafted weekly status reports for executives, with each project manager reviewing before sending. Review time has since dropped to seconds, and two reports recently went out with incorrect risk ratings. What is the best diagnosis and response?",
    options: [
      "Claude's quality has degraded over time, so the team should switch to a different model",
      "Review has decayed into rubber-stamping; reinstate a focused check of the risk ratings before sending",
      "The reviews are unnecessary overhead; remove them and let executives flag any errors they notice",
      "Ask Claude to stop assigning risk ratings and leave that column blank in every weekly report"
    ],
    answer: [1],
    explanation: "A human-reviewed step that is no longer actually reviewed has quietly become over-delegated; restoring a targeted check on the high-stakes field fixes the gap. Nothing points to model degradation, since the reviews that would have caught errors stopped happening. Removing review entirely makes executives the safety net. Blanking the risk column discards information executives need instead of fixing the oversight."
  },
  {
    id: "d4-023",
    domain: "d4",
    task: "4.2",
    scenario: "s1",
    question: "A localization lead uses Claude to translate two kinds of content: the internal employee newsletter and customer-facing product safety notices. How should review effort be allocated?",
    options: [
      "Treat both the same way with light review, because the underlying translation task is identical",
      "Have qualified reviewers check both line by line, because any translation error is equally serious",
      "Avoid Claude for both, because translation quality cannot be judged without native speakers of each language present",
      "Lightly review the newsletter, and have a qualified reviewer check each safety notice in full before release"
    ],
    answer: [3],
    explanation: "Delegation depends on stakes, not just task type: an internal newsletter error is minor and fixable, while a safety notice error can harm customers. Light review for both under-protects the safety notice. Full review for both spends expert time where it adds little. Avoiding Claude entirely ignores that a qualified reviewer can control the risk on the high-stakes content."
  },
  {
    id: "d4-024",
    domain: "d4",
    task: "4.2",
    scenario: "s1",
    question: "An operations analyst is asked to bring Claude into an eight-step monthly reporting process that combines data pulls, commentary, variance explanations and sign-off. What is the best approach to redesigning the workflow?",
    options: [
      "Hand the whole process to Claude and keep a person only for the final sign-off at the end",
      "List each step, assess its stakes, reversibility and judgment needs, then assign it as AI-executed, human-reviewed or human-retained",
      "Automate only the slowest step, since that is where most of the time savings will be concentrated",
      "Ask Claude to redesign the reporting process and adopt its proposed version without any changes"
    ],
    answer: [1],
    explanation: "Workflow redesign means evaluating each step against Delegation criteria and assigning it a mode, so effort and oversight go where they matter. Handing everything over with only a final sign-off risks over-delegating the judgment-heavy steps. Picking a step only by duration ignores risk. Claude can propose a redesign, but adopting it unreviewed hands over a decision the process owner must make."
  },
  {
    id: "d4-025",
    domain: "d4",
    task: "4.2",
    scenario: "s1",
    question: "At a marketing agency, a client found a wrong conversion figure in a Claude-drafted campaign performance summary. When asked, the account manager said, \"Claude made the mistake.\" How should the agency redesign this workflow?",
    options: [
      "Name an owner for each summary who checks the figures against the source data",
      "Add a footer to every summary stating that the figures were AI-generated and may contain errors",
      "Stop using Claude for performance summaries, since it has now been shown to be unreliable",
      "Ask Claude to double-check all its figures in the same chat before each summary goes out to the agency's client"
    ],
    answer: [0],
    explanation: "Accountability stays with people: a named owner who verifies figures against the source closes the gap that let the error through. A disclaimer pushes the burden onto the client without fixing anything. Dropping Claude overreacts to a missing review step rather than adding one. A same-chat self-check is not independent verification and still leaves no accountable person."
  },
  {
    id: "d4-026",
    domain: "d4",
    task: "4.2",
    scenario: "s1",
    question: "A family foundation's grants team is adding Claude to its application screening process. Which proposed step is an example of over-delegation?",
    options: [
      "Claude checks each application for missing required attachments and lists any gaps it finds",
      "Claude summarizes each application against the published criteria for the committee to read",
      "Claude drafts acknowledgement emails to applicants that staff review before sending",
      "Claude declines applications it scores below a threshold so the committee never sees them"
    ],
    answer: [3],
    explanation: "Silently rejecting applications hands a consequential, hard-to-reverse funding decision to Claude with no human judgment or accountable reviewer. Checking for missing attachments is a clear, checkable task. Criteria-based summaries support the committee's judgment rather than replacing it. Acknowledgement drafts with staff review are low stakes and already human-reviewed."
  },

  // ---------------- 4.3 Repeatable Workflow Design ----------------
  {
    id: "d4-027",
    domain: "d4",
    task: "4.3",
    scenario: "s1",
    question: "A marketing coordinator writes a weekly customer newsletter with Claude. Every week she opens a new chat, pastes the brand guide and three past issues as examples, and retypes the section structure. What is the best way to make this repeatable?",
    options: [
      "Set up a Project with the brand guide and examples as knowledge and the section structure in its instructions",
      "Save the long prompt in a notes app and paste it, together with the brand guide, into a fresh chat every week",
      "Rely on memory to recall the brand guide and examples from her previous weekly newsletter chats",
      "Use a different model each week and keep whichever newsletter draft reads best to the team"
    ],
    answer: [0],
    explanation: "A Project holds the stable reference material and instructions so each week's request only supplies what is new, giving consistent results with less effort. Pasting a saved prompt is still manual and error-prone. Memory is not a reliable or curated store for a brand guide and full example issues. Rotating models adds variation rather than removing it."
  },
  {
    id: "d4-028",
    domain: "d4",
    task: "4.3",
    scenario: "s1",
    question: "Five analysts at a consulting firm each use Claude to produce client-ready engagement summaries in the firm's standard document format. Clients have started noticing that the documents look and read differently depending on who prepared them. What is the best fix?",
    options: [
      "Ask each analyst to write a longer, more detailed prompt in their own words before starting every summary",
      "Have one analyst produce every summary so that the format stays consistent from client to client",
      "Package the format and production steps as an approved Skill that every analyst uses for the summaries",
      "Tell analysts to copy the format from whichever summary was most recently approved by a partner"
    ],
    answer: [2],
    explanation: "A shared, approved Skill encodes the procedure and format once, so every analyst gets the same output regardless of how they phrase requests. Longer individual prompts still vary by author. Routing everything through one person creates a bottleneck instead of a workflow. Copying the latest approved summary propagates whatever variation that document happens to have."
  },
  {
    id: "d4-029",
    domain: "d4",
    task: "4.3",
    scenario: "s1",
    question: "Every Monday an operations lead downloads the latest inventory and order files from a Google Drive folder, uploads them to Claude, and asks for a weekly status report. Sometimes she grabs an outdated file by mistake. How should she redesign this?",
    options: [
      "Keep downloading and uploading, because uploaded files are always more reliable than any connected source can be",
      "Upload the entire shared drive to the Project once so that every file is permanently available",
      "Ask colleagues to paste the key figures into the chat each Monday instead of sharing files",
      "Use the Google Drive connector to pull the current files each week, scoped to the folders the report needs"
    ],
    answer: [3],
    explanation: "A connector reads the current version from the source, removing the manual step that causes stale files, and scoping it to the relevant folders keeps irrelevant content out. Manual uploads are exactly what produces the error. A one-time bulk upload goes stale immediately and adds noise. Pasted figures reintroduce manual transcription and its errors."
  },
  {
    id: "d4-030",
    domain: "d4",
    task: "4.3",
    scenario: "s1",
    question: "An HR operations analyst asks Claude each month to calculate turnover rates by department from a de-identified HR system export. Leadership has noticed that the method seems to shift from month to month, making trends unreliable. What change makes the workflow repeatable?",
    options: [
      "Ask Claude to be more careful with its arithmetic in the monthly prompt and to show its working",
      "Run the calculation through code execution using a fixed, documented formula every month",
      "Switch to the fastest available model, since the turnover calculation itself is simple",
      "Compute the turnover figures by hand and ask Claude only to write the narrative around them"
    ],
    answer: [1],
    explanation: "A code-executed step with a fixed, documented definition produces exact, comparable figures every run. Asking for more care does not fix an inconsistent method. Model speed has nothing to do with method consistency. Manual calculation can work but reintroduces the manual effort and its own inconsistency that a repeatable workflow should remove."
  },
  {
    id: "d4-031",
    domain: "d4",
    task: "4.3",
    scenario: "s1",
    question: "A project manager built a Claude Project that produces sprint retrospective summaries. She is going on extended leave, and a colleague will own the workflow from now on. What is the best handoff?",
    options: [
      "Share the Project link and tell the colleague the workflow runs itself without any upkeep",
      "Export the last few summaries so the colleague can imitate their style when writing new ones by hand",
      "Write a runbook of inputs, steps, checks and known issues; run one cycle together",
      "Keep ownership herself and ask the colleague to message her whenever outputs look wrong"
    ],
    answer: [2],
    explanation: "A workflow handed to a new owner needs its inputs, steps, review checks and known failure modes made explicit, and running a cycle together confirms the colleague can operate it. Saying it runs itself hides the review and maintenance it needs. Exporting outputs abandons the workflow rather than transferring it. Retaining ownership while on leave defeats the purpose of the handoff."
  },
  {
    id: "d4-032",
    domain: "d4",
    task: "4.3",
    scenario: "s1",
    question: "A team lead is designing a Claude workflow for client onboarding packs that six account managers will use. Which three design choices most improve consistency across runs and users? Select 3.",
    options: [
      "Let each account manager rewrite the instructions to suit their own style",
      "Put the shared structure and tone rules in the Project instructions",
      "Store the current templates and policy documents as Project knowledge",
      "Rely on each account manager's personal memory to carry the formatting rules",
      "Include a review checklist the account manager applies before sending"
    ],
    answer: [1, 2, 4],
    explanation: "Shared instructions, shared knowledge and a common review checklist give every user the same starting point and the same quality bar. Letting each person rewrite the instructions reintroduces the variation the workflow should remove. Personal memory differs between users and is not a controlled, shared configuration."
  },
  {
    id: "d4-033",
    domain: "d4",
    task: "4.3",
    scenario: "s1",
    question: "A corporate training coordinator follows the same procedure to turn subject-matter expert notes into a course outline in a fixed format. She runs separate Claude Projects for each course, and the procedure is needed in all of them. What is the best design?",
    options: [
      "Copy the full procedure into the instructions of every course Project and edit each copy as needed",
      "Merge all courses into one large Project so the procedure only has to be written once",
      "Describe the procedure to memory so that Claude applies it in every chat she opens",
      "Package the procedure as a Skill that each of the course Projects can use"
    ],
    answer: [3],
    explanation: "A Skill captures a reusable procedure once and can be applied across Projects, while each course keeps its own isolated context. Copies in every Project drift apart as they are edited. Merging all courses mixes unrelated knowledge and loses isolation. Memory is not a dependable or maintainable place for a multi-step procedure."
  },
  {
    id: "d4-034",
    domain: "d4",
    task: "4.3",
    scenario: "s1",
    question: "An accounts payable lead has built a Claude workflow that summarizes invoice discrepancies for the team. Before rolling it out to eight colleagues, what should she do?",
    options: [
      "Roll it out immediately and gather feedback from colleagues over the first month of use",
      "Run it on a sample of past cases with known outcomes, compare the results, and refine it",
      "Ask Claude whether the workflow is ready for the team to use in day-to-day production",
      "Test it on one invented example to confirm that the output format looks correct"
    ],
    answer: [1],
    explanation: "Testing on real past cases with known answers shows whether the workflow is accurate and consistent before others depend on it. Launching untested turns colleagues into testers on live work. Claude cannot certify its own readiness. A single invented example checks the format but not accuracy on the variety of real discrepancies."
  },
  {
    id: "d4-035",
    domain: "d4",
    task: "4.3",
    scenario: "s1",
    question: "A recruiting coordinator wants to invest time in building one repeatable Claude workflow. Which of her tasks is the strongest candidate?",
    options: [
      "The weekly pipeline summary, built from the same structure and sources each time",
      "A one-time plan for next year's leadership offsite, which will not happen again for a year",
      "A sensitive conversation with a candidate who withdrew after a difficult interview experience",
      "An ad hoc question about a new labor regulation that came up once in a team meeting"
    ],
    answer: [0],
    explanation: "Repeatable-workflow design pays off on recurring tasks with a stable structure and inputs, which describes the weekly pipeline summary. A one-time plan does not recur often enough to justify the setup. The sensitive conversation needs human empathy rather than a templated workflow. A one-off question is best answered in a regular chat."
  },
  {
    id: "d4-036",
    domain: "d4",
    task: "4.3",
    scenario: "s1",
    question: "A communications officer produces a monthly stakeholder update in a Claude Project. The audience, tone, sections and approval rules are the same every month, but the highlights and figures change. How should the workflow divide this information?",
    options: [
      "Put everything, including the month's highlights, in the Project instructions and rewrite those instructions monthly",
      "Put nothing in the instructions and write out the full specification in every month's request",
      "Keep audience, tone, sections and approval rules in the instructions; give highlights and figures per request",
      "Store the monthly highlights in memory and restate the tone rules in each month's request"
    ],
    answer: [2],
    explanation: "Stable requirements belong in persistent instructions and changing content belongs in the per-run request, which keeps output consistent while making each run easy. Rewriting the instructions monthly makes the stable layer unstable. Respecifying everything each month is the unstructured prompting the Project should replace. Memory is not a controlled channel for monthly content, and repeating tone rules each time defeats persistence."
  },
  {
    id: "d4-037",
    domain: "d4",
    task: "4.3",
    scenario: "s1",
    question: "A marketing operations team runs a weekly competitor price scan in Claude using research and code-executed analysis, and the results go to the pricing committee. Where should human review sit in this recurring workflow?",
    options: [
      "Nowhere, once the workflow has produced correct results for the first few weeks in a row",
      "Only on the first run of each quarter, since the steps of the workflow do not change",
      "Add a second Claude prompt that reviews the first one's output, replacing the need for a separate human check",
      "A person checks sources and odd price swings before results go to the committee"
    ],
    answer: [3],
    explanation: "Repeatability makes the process consistent, but each week's inputs are new, and the committee acts on the results, so a recurring human check of sources and anomalies remains necessary. A few good weeks do not guarantee future runs. Quarterly review misses errors in the other weeks. A second Claude prompt is not independent human oversight."
  },
  {
    id: "d4-038",
    domain: "d4",
    task: "4.3",
    scenario: "s1",
    question: "A consultant's proposal workflow produces drafts with the firm's preferred framing. When a colleague takes over the workflow, the drafts lose that framing. It turns out the framing was never in the Project; Claude had picked it up from the consultant's personal memory. What is the best fix?",
    options: [
      "Write the framing rules into the Project instructions so they stop depending on memory",
      "Have the colleague hold several chats with Claude until their own memory picks up the same preferred framing",
      "Have the original consultant keep running the workflow on the colleague's behalf",
      "Turn off memory for both users and accept that the preferred framing will be lost"
    ],
    answer: [0],
    explanation: "A workflow meant to be handed off must keep its requirements in shared configuration such as Project instructions, not in an individual's memory. Training the colleague's memory is slow, unreliable and repeats the same fragility. Keeping the original consultant in the loop means the handoff never happens. Accepting the loss abandons a requirement that is easy to capture properly."
  },

  // ---------------- 4.4 Capability Communication ----------------
  {
    id: "d4-039",
    domain: "d4",
    task: "4.4",
    scenario: "s1",
    question: "A retail company's COO, who has little experience with AI, asks the customer operations lead: \"Can Claude just handle our refund decisions?\" Which response best communicates Claude's capability?",
    options: [
      "Yes, Claude can make the refund decisions reliably as long as we give it the refund policy",
      "Claude can recommend outcomes per policy for faster triage; an agent approves each refund",
      "No, AI tools are not able to work with customer service information of any kind",
      "Claude can handle the decisions, but we should not tell customers that AI is involved"
    ],
    answer: [1],
    explanation: "A good capability statement says what Claude can do, what oversight remains, and what outcome to expect. Claiming Claude can decide reliably overstates it and removes accountability for financial decisions. Saying it cannot help at all understates a real capability. Concealing AI involvement is a transparency failure and does not answer the question."
  },
  {
    id: "d4-040",
    domain: "d4",
    task: "4.4",
    scenario: "s1",
    question: "An HR director describes Claude as \"basically a chatbot for writing emails\" and is skeptical of a proposal to use code-executed analysis on the de-identified employee engagement survey. How should the HR analyst respond?",
    options: [
      "Agree that Claude is mainly an email tool and withdraw the proposal for the survey analysis",
      "Say that Claude can analyze the survey and tell HR exactly why engagement has fallen this year",
      "Say that Claude's analysis will be more objective than the HR team's own interpretation",
      "Explain that Claude can compute exact results from the de-identified file, while HR interprets what the patterns mean"
    ],
    answer: [3],
    explanation: "This corrects an understatement accurately: code execution produces exact computations on the uploaded data, while explaining causes and deciding what to do remain human judgments. Agreeing with the director understates the capability. Claiming Claude can say exactly why engagement fell overstates what data analysis can establish. Calling it more objective than HR overstates it and misplaces interpretive responsibility."
  },
  {
    id: "d4-041",
    domain: "d4",
    task: "4.4",
    scenario: "s1",
    question: "A consultant is pitching a three-month pilot of Claude-assisted proposal writing to the partners of an engineering firm. Which statement of expected outcomes is most appropriate?",
    options: [
      "We expect faster first drafts that still need expert review, and we will measure time saved and edit rates",
      "Claude will write winning proposals on its own, so the proposal team can be reduced once the pilot has ended",
      "We cannot predict anything about the outcome, so we will not set any expectations for the pilot",
      "Claude will cut proposal effort by the same fixed percentage across every type of proposal"
    ],
    answer: [0],
    explanation: "Realistic expectations name the likely benefit, the oversight retained, and how results will be measured. Promising winning proposals and staff cuts overstates capability and ignores expert review. Refusing to set any expectations understates what is known and gives the partners nothing to evaluate. A single fixed percentage across all proposal types claims a precision nobody can support before the pilot."
  },
  {
    id: "d4-042",
    domain: "d4",
    task: "4.4",
    scenario: "s1",
    question: "A board member reviewing a Claude-assisted market study asks the strategy manager: \"Every claim has a citation, so this is all accurate, right?\" Which answer is best?",
    options: [
      "Yes, the research feature only cites sources that fully support the claims it makes",
      "No, the citations are usually invented and should be ignored when reading the study",
      "Citations make claims checkable, and we verified the ones the recommendation relies on",
      "The citations matter less than the overall conclusion, which reads consistently from start to finish"
    ],
    answer: [2],
    explanation: "Citations make claims traceable but do not guarantee accuracy; stating that the claims the recommendation relies on were verified conveys both the capability and the oversight. Saying citations guarantee support overstates the feature. Saying they are usually invented understates it and discards useful traceability. Dismissing citations in favor of a smooth conclusion confuses fluency with accuracy."
  },
  {
    id: "d4-043",
    domain: "d4",
    task: "4.4",
    scenario: "s1",
    question: "A communications manager at a public agency is writing a one-page explainer for staff about a new Claude-supported workflow for triaging press inquiries. Which two statements belong in the explainer? Select 2.",
    options: [
      "Claude sorts incoming inquiries and drafts holding replies that a press officer reviews before sending",
      "Claude understands the agency's reputational risks as well as a senior press officer does",
      "Because Claude handles the triage step, the accuracy of every response is guaranteed",
      "Press officers remain responsible for every statement released to journalists",
      "Claude cannot be trusted with any part of press work, so it is limited to spell-checking"
    ],
    answer: [0, 3],
    explanation: "The explainer should state clearly what Claude does and what human oversight and accountability remain. Claiming Claude matches a senior officer's risk judgment overstates it. Guaranteeing accuracy is an overstatement that undermines review. Restricting it to spell-checking understates the role the workflow actually gives it."
  },
  {
    id: "d4-044",
    domain: "d4",
    task: "4.4",
    scenario: "s1",
    question: "The director of a teacher education program asks an instructional designer whether Claude can grade student essays for a large introductory course. Which response is most accurate?",
    options: [
      "Claude can assign the final grades, since it applies a rubric more consistently than people do",
      "It can draft rubric feedback, but it misreads nuance, so instructors set grades",
      "Claude cannot evaluate writing in any meaningful way, so it should be kept out of grading entirely",
      "Claude can grade the essays accurately as long as students are not told that AI was involved"
    ],
    answer: [1],
    explanation: "This states the real capability, its limitation and the oversight retained. Letting Claude assign final grades overstates its reliability and removes accountability for a consequential judgment about students. Saying it cannot evaluate writing understates a useful capability. Concealing AI involvement does not affect accuracy and is a transparency failure."
  },
  {
    id: "d4-045",
    domain: "d4",
    task: "4.4",
    scenario: "s1",
    question: "A marketing lead's deck for the leadership team includes the line: \"Claude will eliminate errors in our campaign reporting.\" Which rewrite communicates the capability most accurately?",
    options: [
      "Claude will remove the need for anyone on the team to check the campaign reports",
      "Claude makes reporting errors impossible once it is connected to our data sources",
      "Claude is experimental, and its outputs should not be relied on for any reporting",
      "Claude will speed up report drafting, with figures computed in code and a reviewer checking before distribution"
    ],
    answer: [3],
    explanation: "The rewrite gives a realistic benefit and names the mechanisms that protect accuracy, including human review. Removing all checks and claiming errors become impossible both overstate capability. Calling it unreliable for any reporting understates it and would block a legitimate use."
  },
  {
    id: "d4-046",
    domain: "d4",
    task: "4.4",
    scenario: "s1",
    question: "A finance VP with limited AI exposure asks an operations consultant: \"If my team uses Claude, will it remember confidential client details?\" Which response is best?",
    options: [
      "Tell the VP not to worry, because AI tools never retain anything between conversations",
      "Tell the VP that memory cannot be controlled, so confidential work should never go near Claude",
      "Explain the memory review and delete controls, incognito chats, and the team's data policy",
      "Avoid the question and steer the conversation toward the productivity gains of the rollout"
    ],
    answer: [2],
    explanation: "Accurate capability communication explains the controls that exist and the policy that governs use. Claiming nothing is ever retained is false reassurance. Saying memory cannot be controlled understates the available controls. Dodging the question leaves a legitimate concern unaddressed and erodes trust."
  },
  {
    id: "d4-047",
    domain: "d4",
    task: "4.4",
    scenario: "s1",
    question: "A hospital's patient services office uses Claude to draft appointment reminder letters. The compliance officer, who has never used Claude, asks what oversight exists. How should the office manager answer?",
    options: [
      "Describe which steps Claude performs, who reviews the letters, and what they check before letters go out",
      "Say that the AI is highly accurate in general, so human oversight of the reminder letters can be kept to a minimum",
      "Say that a person is involved somewhere in the process, without specifying where or how",
      "Offer to share the prompt text so the compliance officer can judge the letters' accuracy alone"
    ],
    answer: [0],
    explanation: "Stakeholders need a concrete picture of the human oversight retained: who reviews, at which step, and against what. A general claim of accuracy overstates reliability and minimizes oversight. Vague assurances do not let compliance evaluate the control. The prompt text shows inputs, not how outputs are checked."
  },
  {
    id: "d4-048",
    domain: "d4",
    task: "4.4",
    scenario: "s1",
    question: "A claims team lead at an insurer is introducing a Claude-supported drafting workflow. Several frontline staff are anxious that the tool will replace them. How should she describe the change?",
    options: [
      "Tell them nothing about their work will change, so there is no need to learn the new workflow",
      "Explain which drafting tasks Claude takes on and which judgment and customer work stays theirs",
      "Tell them Claude will eventually do the whole job, so they should start preparing for that now",
      "Show only the most impressive demo outputs so they can see the full potential of the tool"
    ],
    answer: [1],
    explanation: "Honest, specific communication about what changes and what stays human sets realistic expectations and highlights the oversight staff retain. Saying nothing changes understates the impact and leaves staff unprepared. Predicting full replacement overstates capability. Showing only the best outputs creates a misleading impression of reliability."
  },
  {
    id: "d4-049",
    domain: "d4",
    task: "4.4",
    scenario: "s1",
    question: "A client asks a strategy consultant to \"guarantee\" that a Claude-assisted market sizing for a new product line is accurate. How should the consultant respond?",
    options: [
      "Guarantee the accuracy, since code execution makes all of the underlying calculations exact",
      "Decline to share the market sizing until its accuracy can be fully guaranteed",
      "Explain the sources, assumptions and checks behind the estimate and present it as a range",
      "Tell the client the estimate came from AI, so its accuracy is outside the firm's responsibility"
    ],
    answer: [2],
    explanation: "Being transparent about sources, assumptions and verification, and presenting an estimate as a range, communicates realistic confidence. Exact arithmetic does not make the inputs or assumptions correct, so a guarantee overstates. Withholding the work until it is guaranteed sets an impossible bar. Disclaiming responsibility because AI was involved misplaces accountability, which stays with the firm."
  },
  {
    id: "d4-050",
    domain: "d4",
    task: "4.4",
    scenario: "s1",
    question: "After her team enables the Gmail connector, a sales director asks: \"So now Claude knows everything about our clients?\" What is the most accurate answer?",
    options: [
      "Yes, once connected, Claude has complete knowledge of every client relationship we manage",
      "No, connecting a source makes no real difference to the information Claude can draw on",
      "It depends entirely on which model is chosen in the model selector, not on the connector",
      "It can draw on the email we give it access to when asked, but it only sees what is there, and its summaries still need checking"
    ],
    answer: [3],
    explanation: "This sets accurate expectations: a connector lets Claude use the connected source when relevant, bounded by what that source contains, with outputs still subject to review. Claiming complete knowledge overstates it, since email does not capture every relationship detail. Saying connection makes no difference understates it. Model choice affects quality, but it does not determine which sources Claude can reach."
  },
]);
