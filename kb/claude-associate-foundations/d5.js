KB.add("claude-associate-foundations", [
  // ---------------- 5.4 Configuration Lifecycle and Degradation (guide Sample 2) ----------------
  {
    id: "d5-001",
    domain: "d5",
    task: "5.4",
    scenario: "s1",
    question: "A team's Client Proposals Project has produced consistent, well-formatted drafts for six months. Over the past three weeks, drafts have begun citing a pricing schedule the company retired last quarter and occasionally use terminology from a different client's engagement. The Project instructions have not been edited, and the proposal-formatting Skill attached to the Project is unchanged. Which action should the team take first?",
    options: [
      "Rewrite the Project instructions with stricter formatting and terminology rules, since instruction drift is the usual cause of inconsistent drafts",
      "Remove the formatting Skill and rely on per-request prompting until a new version of the Skill is published",
      "Replace the retired pricing document in the Project's knowledge and delete the memories that reference the other client",
      "Switch to a more capable model, raise the effort level, and regenerate the recent drafts to see whether quality recovers"
    ],
    answer: [2],
    explanation: "The two symptoms point to two configuration layers. Citing a retired pricing schedule is the signature of a stale knowledge source; terminology from another client's engagement is the signature of memory accumulated across workstreams. Replacing the document and clearing the cross-client memories addresses both. Rewriting the instructions and removing the formatting Skill both target layers that are unchanged, so they cannot explain a change in output. A different model or effort level affects reasoning quality, not whether the Project is grounded in current, correctly scoped knowledge."
  },

  // ---------------- 5.1 Project Configuration ----------------
  {
    id: "d5-002",
    domain: "d5",
    task: "5.1",
    scenario: "s1",
    question: "A procurement operations lead has a multi-step method for building vendor scorecards: pull contract terms, apply a weighted scoring rubric, and output a fixed one-page layout. Three other procurement teams, each with its own Project, want to use the same method. How should the method be configured?",
    options: [
      "Package the scoring method as an approved Skill and enable it in each procurement Project that needs it",
      "Paste the full method into the instructions of every procurement Project and update each copy when it changes",
      "Upload the method as a knowledge file in one Project and ask the other teams to work inside that Project",
      "Have each analyst describe the method in every chat request so they can adapt it to the vendor at hand"
    ],
    answer: [0],
    explanation: "A reusable, multi-step procedure shared across several work streams is what a Skill is for: it is maintained once and applied consistently wherever it is enabled. Copying the method into every Project's instructions creates several copies that drift apart as soon as one is edited. Moving all teams into one Project breaks the isolation between their separate work streams. Re-describing the method in each request guarantees inconsistent scorecards across analysts."
  },
  {
    id: "d5-003",
    domain: "d5",
    task: "5.1",
    scenario: "s1",
    question: "An independent consultant is running strategy engagements for two competing regional grocery chains at the same time. Both engagements involve market data, interview notes, and draft recommendations prepared with Claude. How should she configure her workspace?",
    options: [
      "One shared Project holding both clients' files, with an instruction telling Claude to keep the two clients strictly separate",
      "One Project for both clients, with every uploaded file name prefixed by the client's name so Claude can tell them apart",
      "Incognito chats for all work, re-uploading the relevant client's files at the start of every session",
      "A separate Project for each client, each with its own instructions, knowledge files, and scoped memory"
    ],
    answer: [3],
    explanation: "Unrelated work streams, especially competing clients, should be isolated at the configuration level so that knowledge and memory from one cannot surface in the other. An instruction to keep clients separate and file-name prefixes both leave the two clients' material in the same context, relying on Claude to never mix them. Incognito chats avoid memory but throw away the benefit of a configured, recurring setup and force repeated manual uploads."
  },
  {
    id: "d5-004",
    domain: "d5",
    task: "5.1",
    scenario: "s1",
    question: "An HR operations manager is configuring a Project that answers new-hire questions during onboarding. She is deciding where each requirement should live. Which two requirements are best handled as knowledge sources rather than as instructions or a Skill? Select 2.",
    options: [
      "Always answer in a warm, plain-language tone and avoid internal jargon",
      "The current employee benefits handbook that answers must be based on",
      "Always end each answer by pointing to the HR inbox for anything unresolved",
      "The office directory listing locations, building access hours, and parking details",
      "The multi-step procedure for producing formatted offer letters that every HR Project uses"
    ],
    answer: [1, 3],
    explanation: "Reference material that answers are grounded in, such as the benefits handbook and the office directory, belongs in the Project's knowledge, where it can be replaced when it changes. Tone and the closing pointer to the HR inbox are behavioral rules that belong in the Project instructions. A multi-step procedure reused across several HR Projects is a Skill, not a knowledge file or an instruction."
  },
  {
    id: "d5-005",
    domain: "d5",
    task: "5.1",
    scenario: "s1",
    question: "A marketing manager has a well-tuned Project for the monthly customer newsletter, and its memory now holds useful context about recurring sections and audience feedback. A colleague asks to use the same Project to draft a confidential crisis-communications plan for a product recall. What should the manager do?",
    options: [
      "Allow it, but add a line to the newsletter instructions telling Claude to ignore newsletter context in recall chats",
      "Set up a separate Project for the recall plan with its own instructions, knowledge, and memory scope",
      "Allow it, since the newsletter Project already knows the brand voice and will produce a better plan faster",
      "Allow it only in chats started after temporarily removing the newsletter knowledge files from the Project"
    ],
    answer: [1],
    explanation: "Crisis communications is an unrelated work stream with different audiences, constraints, and sensitivity, so it needs its own Project to keep instructions, knowledge, and memory scoped. Reusing the newsletter Project lets newsletter memory and instructions shape a very different deliverable, and lets confidential recall details accumulate in a Project the wider marketing team uses. An instruction to ignore context and temporarily removing files are fragile workarounds that leave the two streams entangled."
  },
  {
    id: "d5-006",
    domain: "d5",
    task: "5.1",
    scenario: "s1",
    question: "A district curriculum coordinator wants a Project that teachers will use every week to draft lesson plans aligned with state standards. Before writing any instructions, what should she do first?",
    options: [
      "Upload every curriculum document from the district shared drive so Claude has as much grade-level material as possible to draw on",
      "Turn on all available connectors so teachers can pull in whatever sources they happen to need",
      "Define the recurring use case: who will use it, what inputs they bring, and what a finished lesson plan must contain",
      "Write a single long instruction that covers every subject and grade level the district teaches"
    ],
    answer: [2],
    explanation: "Project configuration starts from a defined recurring use case. Knowing the users, inputs, and required outputs is what lets her decide which needs go into instructions, which into knowledge, and which into a Skill. Uploading everything and enabling every connector add noise before anyone knows what is relevant. A single sprawling instruction written without a defined use case tends to be vague where it matters and contradictory elsewhere."
  },
  {
    id: "d5-007",
    domain: "d5",
    task: "5.1",
    scenario: "s1",
    question: "A corporate communications lead is setting up a Project for external press releases. She has a short list of non-negotiable rules (never name individual employees without approval, always close with the standard boilerplate) and a 60-page brand book covering voice, terminology, and style. How should these be split?",
    options: [
      "Put the short rules in the Project instructions and the brand book in knowledge",
      "Paste the entire brand book into the Project instructions so every rule in it is always applied to each release",
      "Upload both the rules and the brand book as knowledge files and keep the instructions empty",
      "Leave both out of the Project and remind writers of the rules in each request"
    ],
    answer: [0],
    explanation: "Short, always-applicable behavioral rules fit Project instructions, where they shape every response. A long reference document fits knowledge, where Claude can draw on the relevant parts. Pasting 60 pages into the instructions buries the critical rules among style detail. Treating the non-negotiable rules as just another knowledge file weakens them, and relying on per-request reminders makes compliance depend on each writer remembering."
  },
  {
    id: "d5-008",
    domain: "d5",
    task: "5.1",
    scenario: "s1",
    question: "A business analyst needs a one-time comparison of three survey tools for a leadership meeting next week. A colleague suggests first building a dedicated Project with tailored instructions and a knowledge base for the comparison. What is the better approach?",
    options: [
      "Build the Project as suggested, since every analysis task benefits from configured instructions",
      "Build the Project, and also package the comparison format as a Skill so it can be reused for any later tool evaluations",
      "Ask the colleague to build a Project template the whole department can copy for future comparisons",
      "Use a regular chat with research and uploads, since the task will not recur"
    ],
    answer: [3],
    explanation: "Project configuration pays off for defined, recurring use cases. A one-off comparison is better served by a well-specified chat using research and the needed files. Building a Project, a Skill, or a department template for a single task adds setup and maintenance without any repeated use to justify it."
  },
  {
    id: "d5-009",
    domain: "d5",
    task: "5.1",
    scenario: "s1",
    question: "A sales operations lead wrote the current quarter's discount tiers directly into the instructions of the team's Quote Drafting Project, alongside the rules for tone and quote structure. The tiers change every quarter. What configuration change would make this setup more maintainable?",
    options: [
      "Keep the tiers in the instructions but add a reminder at the top asking users to check whether the listed tiers are still current",
      "Remove the tiers entirely and have each salesperson type the applicable discount into every request",
      "Move the tiers into a dated knowledge file replaced each quarter and referenced by the instructions",
      "Create a new Project each quarter with the new tiers written into a fresh copy of the instructions"
    ],
    answer: [2],
    explanation: "Data that changes on a schedule belongs in a knowledge source that can be swapped out, while the instructions hold stable behavior and point to that source. A reminder in the instructions does not keep the data current. Typing discounts into every request invites inconsistent quotes. Rebuilding the Project each quarter discards accumulated configuration and multiplies copies of the same instructions."
  },
  {
    id: "d5-010",
    domain: "d5",
    task: "5.1",
    scenario: "s1",
    question: "A project manager leads a six-month office relocation and works in a dedicated Project. She wants Claude to carry forward decisions made in earlier chats in that Project (chosen vendor, move dates, floor assignments) without those details appearing in her unrelated personal chats. Which setup fits best?",
    options: [
      "Use memory scoped to the relocation Project and periodically review and edit what it holds",
      "Keep a running list of every decision and paste it into the start of each new chat in the Project",
      "Use incognito chats for the relocation work so nothing is remembered anywhere",
      "Add each decision permanently to the Project instructions as soon as it is made"
    ],
    answer: [0],
    explanation: "Memory scoped to the Project carries decisions across that Project's chats while keeping them out of unrelated work, and periodic review keeps it accurate as decisions change. Pasting a decision log into every chat is manual and error-prone. Incognito chats would remove exactly the continuity she wants. Writing every decision into the instructions turns behavioral guidance into a growing log of facts that will go stale."
  },
  {
    id: "d5-011",
    domain: "d5",
    task: "5.1",
    scenario: "s1",
    question: "An operations director inherits a Project whose instructions contain the full pasted text of three operating policies, followed by a few lines on tone and output format. Users complain that outputs often ignore the tone and format rules. What is the best restructuring?",
    options: [
      "Repeat the tone and format rules at both the start and the end of the pasted policy text",
      "Shorten each pasted policy to a one-paragraph summary inside the instructions",
      "Delete the policies from the Project and ask users to upload whichever policy they need at the start of each chat",
      "Move the policies into knowledge files and keep instructions for behavior and format"
    ],
    answer: [3],
    explanation: "Instructions work best when they carry concise behavioral guidance, while long reference material belongs in knowledge. Moving the policies out lets the tone and format rules stand out and makes each policy easy to replace. Repeating the rules treats the symptom while leaving the instructions overloaded. Summarizing the policies loses detail answers may depend on. Making users upload policies per chat removes the consistency the Project is meant to provide."
  },
  {
    id: "d5-012",
    domain: "d5",
    task: "5.1",
    scenario: "s1",
    question: "A talent acquisition team uses an approved Skill that produces job descriptions in the company's standard structure. Each hiring department (engineering, finance, field sales) has its own Project with different team structures, role levels, and selling points. Where should the department-specific details live?",
    options: [
      "Inside the shared job-description Skill, with a separate section of details for each hiring department",
      "In each department's Project, as instructions and knowledge, while the shared Skill handles structure",
      "In a single combined Project for all departments, with a knowledge file per department",
      "In each recruiter's personal preferences, so they apply wherever the recruiter works"
    ],
    answer: [1],
    explanation: "The Skill carries the reusable, cross-team procedure, and each Project carries the context specific to its work stream. Folding every department into the shared Skill makes it bloated and forces a Skill update whenever one department changes. A single combined Project loses the isolation between departments. Personal preferences follow a person rather than a work stream, so a recruiter who supports several departments would get the wrong details."
  },

  // ---------------- 5.2 Connector and Knowledge Management ----------------
  {
    id: "d5-013",
    domain: "d5",
    task: "5.2",
    scenario: "s1",
    question: "A financial planning analyst asks Claude each Monday to comment on a demand forecast that colleagues update throughout the week in a Google Sheets file on Google Drive. Right now he downloads the file and uploads a snapshot each Monday, and twice he forgot and Claude commented on last week's numbers. What should he change?",
    options: [
      "Upload two snapshots each week, one on Monday and one on Thursday, to narrow the gap",
      "Add a Project instruction telling Claude to warn him whenever the uploaded file looks out of date",
      "Connect Google Drive so Claude reads the current forecast file",
      "Paste the key forecast figures into the chat each Monday instead of uploading the file"
    ],
    answer: [2],
    explanation: "When a source is maintained and updated elsewhere, a connector lets Claude read the current version rather than a snapshot that goes stale the moment it is taken. More frequent uploads and pasting figures keep the manual step that caused the error. Asking Claude to detect staleness relies on it inferring something it cannot know from the file alone."
  },
  {
    id: "d5-014",
    domain: "d5",
    task: "5.2",
    scenario: "s1",
    question: "A compliance lead is building a Project to answer staff questions about the travel and expense policy. The approved policy is frozen for the year, but the Google Drive folder it lives in also holds marked-up drafts for next year that several people edit daily. How should the policy be provided to the Project?",
    options: [
      "Upload the approved final policy as knowledge and leave the drafts out",
      "Connect the whole Drive folder so Claude always sees the most recent edits",
      "Connect the folder and add an instruction telling Claude to prefer documents whose names are labeled final",
      "Paste the policy into the Project instructions so it cannot be confused with any other file"
    ],
    answer: [0],
    explanation: "Uploading is the better choice when the authoritative version is fixed and the live location contains noise. A frozen, approved document in knowledge guarantees answers come from the right version. Connecting the folder exposes Claude to in-progress drafts, and an instruction to prefer files labeled final still leaves the drafts in scope. Pasting a full policy into the instructions overloads them with reference text."
  },
  {
    id: "d5-015",
    domain: "d5",
    task: "5.2",
    scenario: "s1",
    question: "A business analyst connected her team's entire shared Drive to a Project used for quarterly business reviews. Claude's answers now frequently cite brainstorm notes, abandoned drafts, and decks from two years ago. What is the most effective fix?",
    options: [
      "Add an instruction telling Claude to ignore any file older than one year",
      "Connect only a curated folder of current, authoritative sources",
      "Switch to a more capable model so Claude is better at telling good sources from bad ones",
      "Ask users to name the exact file they want in every request"
    ],
    answer: [1],
    explanation: "Connected knowledge should be relevant and free of noise, and the cleanest way to achieve that is to connect only the sources the workflow needs. A blanket age rule is a blunt filter that can drop valid long-lived documents while keeping recent junk. A different model does not change what is in scope. Naming files in every request shifts the curation burden onto each user and defeats the purpose of the configuration."
  },
  {
    id: "d5-016",
    domain: "d5",
    task: "5.2",
    scenario: "s1",
    question: "A partnerships manager notices that the Project used for partner proposals contains three uploaded versions of the same pricing deck: an early draft, a revised draft, and the approved final. Proposals sometimes quote prices from the drafts. What should she do?",
    options: [
      "Add an instruction telling Claude to always use the newest of the three decks",
      "Rename the two drafts to include the word DRAFT so Claude can distinguish them from the approved version",
      "Keep all three versions so Claude can explain how pricing evolved if asked",
      "Remove the superseded drafts so the approved deck is the only pricing source"
    ],
    answer: [3],
    explanation: "Curating uploads means keeping one authoritative version of each source. Removing superseded drafts eliminates the conflict at its root. An instruction to prefer the newest file and renaming the drafts both leave conflicting prices in context and depend on Claude resolving the conflict correctly every time. Keeping drafts for historical explanation serves a need the proposal workflow does not have."
  },
  {
    id: "d5-017",
    domain: "d5",
    task: "5.2",
    scenario: "s1",
    question: "A customer success manager has connected Gmail and wants Claude to summarize this month's escalations from enterprise accounts. Her inbox also holds newsletters, internal announcements, and personal threads. What is the best way to frame the request?",
    options: [
      "Limit the request to this month's escalation-labeled enterprise threads, then spot-check the summary",
      "Ask Claude to scan the entire inbox and decide which threads count as escalations",
      "Export every email from the month into a file and upload it so Claude can review everything at once",
      "Forward each escalation to a new address and connect that address instead of her main inbox"
    ],
    answer: [0],
    explanation: "A connector is most useful when the request scopes it to the relevant sources, and the output still needs a spot-check against the underlying threads. Letting Claude scan the whole inbox invites noise and missed or wrong classifications. Exporting everything replaces a live, scoped source with a large, noisy upload. Setting up a separate forwarding address adds overhead the task does not justify when the request can be scoped directly."
  },
  {
    id: "d5-018",
    domain: "d5",
    task: "5.2",
    scenario: "s1",
    question: "A facilities operations team keeps 40 standard operating procedures in the knowledge of a shared Project. Procedures are revised several times a year, and nobody is sure which uploaded versions are current. What practice best keeps this knowledge reliable?",
    options: [
      "Re-upload all 40 procedures to the Project every month, whether or not any of them have actually changed since the last upload",
      "Ask Claude at the start of each chat to list any procedures that look outdated",
      "Assign a knowledge owner, date each document, and review on a set cadence and whenever a procedure changes",
      "Let each team member upload the version they believe is current when they notice a problem"
    ],
    answer: [2],
    explanation: "Keeping knowledge current is a maintenance responsibility: clear ownership, dated documents, and a review cadence tied to real changes. Blanket monthly re-uploads add work without confirming which version is authoritative. Claude cannot reliably know which internal procedure is current. Ad hoc uploads by whoever notices a problem create duplicates and conflicting versions."
  },
  {
    id: "d5-019",
    domain: "d5",
    task: "5.2",
    scenario: "s1",
    question: "A public relations team is configuring the knowledge for a Project that drafts press releases, using a Google Drive connection. Which two practices will best keep the connected knowledge current and free of noise? Select 2.",
    options: [
      "Upload every press release the company has issued in the last fifteen years to give Claude more style variety",
      "Connect only the folder that holds the approved boilerplate, fact sheets, and current spokesperson list",
      "Connect the entire communications team drive so no useful document is ever missed",
      "Paste the fact sheet into every request in addition to keeping it in the connected folder",
      "Move superseded fact sheets and retired boilerplate out of the connected folder when they are replaced"
    ],
    answer: [1, 4],
    explanation: "Connecting only the authoritative folder and moving superseded material out of it keep the connected knowledge relevant and current. A fifteen-year archive of releases and a whole-drive connection both add large amounts of outdated or irrelevant material. Pasting the fact sheet into each request duplicates the source and, once the file is updated, can introduce conflicting versions."
  },
  {
    id: "d5-020",
    domain: "d5",
    task: "5.2",
    scenario: "s1",
    question: "A secondary-school science teacher is setting up a Project to help draft worksheets for a six-week unit on ecosystems. She has the full 400-page textbook as a PDF, but the unit uses only two chapters. What should she add to the Project's knowledge?",
    options: [
      "The full textbook, so Claude can draw connections to other topics students may have covered",
      "Only the two relevant chapters, plus the unit's learning objectives",
      "No textbook content at all, so Claude writes worksheets from its general knowledge",
      "The full textbook plus every past worksheet from the department for additional examples"
    ],
    answer: [1],
    explanation: "Curating uploads to what the workflow actually needs keeps knowledge focused and reduces the chance of drawing on off-unit material. The full textbook adds hundreds of irrelevant pages, and adding every past worksheet compounds the noise. Leaving out the textbook entirely loses alignment with the material students are actually studying."
  },
  {
    id: "d5-021",
    domain: "d5",
    task: "5.2",
    scenario: "s1",
    question: "An HR analyst is configuring a Project that drafts quarterly workforce trend summaries from headcount reports kept in a single Drive folder. A colleague suggests also connecting Gmail and the team calendar so Claude has the fullest possible picture. What should the analyst do?",
    options: [
      "Connect all three, since more context generally produces better trend summaries",
      "Connect Gmail and the calendar but add an instruction telling Claude to use them only when needed",
      "Connect all three for one quarter and then remove whichever ones were not used",
      "Connect only the Drive folder with the headcount reports"
    ],
    answer: [3],
    explanation: "Connector choices should follow what the workflow needs. The trend summary depends on the headcount reports, so adding email and calendar adds noise and exposes unrelated, potentially sensitive material without improving the output. An instruction to use extra sources only when needed still leaves them in scope, and a trial period exposes that material for a full quarter before anything is removed."
  },
  {
    id: "d5-022",
    domain: "d5",
    task: "5.2",
    scenario: "s1",
    question: "A sales enablement lead connected the Drive folder containing the live product FAQ to a Project. Months earlier, someone had also uploaded a copy of the FAQ to the same Project. Claude's answers now mix current and outdated product details. What is the best fix?",
    options: [
      "Remove the old uploaded copy so the connected FAQ is the single source of truth",
      "Re-upload a fresh copy of the FAQ so both sources match again",
      "Add an instruction telling Claude to trust the connected file over any uploads",
      "Disconnect the Drive folder and rely on the uploaded copy, updating it when needed"
    ],
    answer: [0],
    explanation: "Duplicate sources for the same content create conflicts as soon as one changes. Removing the stale upload leaves one current source. Re-uploading a fresh copy only postpones the next divergence. An instruction to prefer the connected file still leaves contradictory content in context. Disconnecting the live folder trades a current source for a manual one that will go stale again."
  },
  {
    id: "d5-023",
    domain: "d5",
    task: "5.2",
    scenario: "s1",
    question: "A market intelligence analyst maintains a Project for weekly competitor briefings. Each Friday she uploads dozens of news articles into the Project's knowledge, and the knowledge base is now cluttered with months of old coverage. What is a better division of sources?",
    options: [
      "Keep uploading articles weekly, but delete the whole batch of older coverage at the end of each quarter so the knowledge base resets",
      "Connect a Drive folder where she saves articles, so uploads happen automatically",
      "Use research for current news and keep Project knowledge for stable internal references",
      "Stop using external news and base briefings only on internal sales notes"
    ],
    answer: [2],
    explanation: "Fast-changing external information is better gathered fresh per request with research, while Project knowledge suits stable internal material such as competitor profiles and the briefing template. Quarterly purges still leave weeks of stale coverage in context. Routing articles through a Drive folder automates the clutter rather than removing it. Dropping external news removes information the briefing exists to provide."
  },

  // ---------------- 5.3 Persistent-Instruction Design ----------------
  {
    id: "d5-024",
    domain: "d5",
    task: "5.3",
    scenario: "s1",
    question: "An account director's Project for weekly client update emails has instructions that include the line \"This week's update focuses on the Phoenix launch delay.\" Two weeks later, updates about unrelated topics still mention the Phoenix delay. What should be changed?",
    options: [
      "Add a second instruction telling Claude to mention Phoenix only when it is relevant",
      "Move the week-specific topic out of the instructions and into each request",
      "Rewrite the line so it says \"this month\" instead of \"this week\"",
      "Clear the Project's memory, since memory is the most likely reason the topic keeps reappearing"
    ],
    answer: [1],
    explanation: "Persistent instructions should carry what is true for every request, while content that changes from one request to the next belongs in the per-request prompt. A qualifying instruction adds complexity while the stale topic stays in place, and widening it to a month only delays the same problem. Memory is not the cause here, because the topic is written into the instructions themselves."
  },
  {
    id: "d5-025",
    domain: "d5",
    task: "5.3",
    scenario: "s1",
    question: "A customer support lead created a Project whose only instruction is \"Reply politely to customer complaints.\" Agents report that replies vary widely in length, sometimes promise refunds the team cannot authorize, and sometimes invent order details. What is the most effective improvement to the instructions?",
    options: [
      "Add \"Be very careful and professional\" to emphasize the importance of quality",
      "Ask each agent to write their own instructions for the replies they send",
      "Replace the instruction with a long list of every complaint the team has ever received and how each one was handled",
      "Specify structure and length, route refunds to escalation, and use placeholders for missing order details"
    ],
    answer: [3],
    explanation: "Persistent instructions produce uniform output when they anticipate the use cases and constraints that matter: format, authority limits, and what to do when information is missing. A general plea for care does not define behavior. Per-agent instructions recreate the inconsistency the Project is meant to remove. An exhaustive case history is unwieldy and still does not state the rules directly."
  },
  {
    id: "d5-026",
    domain: "d5",
    task: "5.3",
    scenario: "s1",
    question: "A product marketing team's Project instructions say \"Keep release notes concise.\" Release notes drafted by different team members range from two lines to a full page. Which revision will most improve consistency?",
    options: [
      "State the format explicitly: a one-sentence summary plus up to five short bullets",
      "Change the wording to \"Keep release notes very concise\" to strengthen the instruction",
      "Ask each team member to state their preferred length in every request",
      "Remove the instruction so drafts default to a consistent length on their own"
    ],
    answer: [0],
    explanation: "Vague qualitative words like concise are interpreted differently across requests. A concrete format specification gives every draft the same target. Intensifying a vague word does not make it precise. Asking each person to set a length moves the inconsistency into the requests. Removing the instruction removes guidance rather than adding it."
  },
  {
    id: "d5-027",
    domain: "d5",
    task: "5.3",
    scenario: "s1",
    question: "An internal communications Project instructs Claude to write in a formal register. Team members occasionally need a quick, casual message for the company chat tool and get stiff results. How should the instructions be designed?",
    options: [
      "Remove the formality rule so each request can set its own tone from scratch",
      "Create a second Project just for casual messages, containing a full copy of all the other instructions from the first Project",
      "Keep formal as the default, but allow a relaxed tone when a request explicitly asks for a casual chat message",
      "Keep the formal rule as is and have users rewrite casual messages by hand"
    ],
    answer: [2],
    explanation: "Good persistent instructions set a default and anticipate the known exceptions, defining when a per-request prompt may override them. Removing the rule loses consistency for the majority of outputs. A duplicate Project creates two copies of the instructions to maintain for one small variation. Rewriting by hand leaves a predictable need unaddressed."
  },
  {
    id: "d5-028",
    domain: "d5",
    task: "5.3",
    scenario: "s1",
    question: "A learning and development specialist is configuring a Project that generates quiz questions for compliance training modules. Which two items belong in the persistent Project instructions rather than in each request? Select 2.",
    options: [
      "The target reading level and the required question format of four options with one correct answer",
      "The topic of the module being built this week",
      "The number of questions needed for today's session",
      "The rule that answer keys appear in a separate section after all the questions",
      "A note that this particular batch should be harder than the last one"
    ],
    answer: [0, 3],
    explanation: "Persistent instructions should capture what stays constant across every quiz: reading level, question format, and where answer keys go. The module topic, the number of questions, and a one-time difficulty adjustment all change from request to request, so they belong in the per-request prompt."
  },
  {
    id: "d5-029",
    domain: "d5",
    task: "5.3",
    scenario: "s1",
    question: "A consulting team's Project drafts statements of work. When a request omits the budget or timeline, Claude sometimes fills in plausible-looking figures that partners have nearly sent to clients. What instruction change best addresses this?",
    options: [
      "Instruct Claude to estimate missing figures conservatively based on similar past engagements",
      "Instruct Claude to list missing required inputs or insert marked placeholders rather than invent values",
      "Instruct Claude to omit the budget and timeline sections whenever the information is not provided",
      "Instruct Claude to add a disclaimer at the end of every draft stating that figures may be inaccurate"
    ],
    answer: [1],
    explanation: "Persistent instructions should anticipate missing inputs and define safe behavior, such as asking or using visible placeholders, so a human supplies the real figures. Conservative estimates are still invented numbers. Silently omitting sections produces incomplete statements of work that can slip through review. A generic disclaimer does not show which values are unsupported."
  },
  {
    id: "d5-030",
    domain: "d5",
    task: "5.3",
    scenario: "s1",
    question: "An e-commerce marketing team's Project instructions describe the desired product description style as \"vivid, benefit-led, and on-brand.\" Outputs remain inconsistent across products. What change is most likely to make them uniform?",
    options: [
      "Add more adjectives to the style description, such as energetic, customer-centric, and confident",
      "Switch the Project to a more capable model with a higher effort level",
      "Have each copywriter rate the outputs so Claude learns the preferred style over time",
      "Add two or three approved descriptions as examples, with brief notes on what makes each one right"
    ],
    answer: [3],
    explanation: "Concrete examples with annotations show the target style far more precisely than abstract adjectives. Adding more adjectives keeps the description just as open to interpretation. A different model does not resolve an underspecified target. Rating outputs does not change the Project instructions, so later drafts get no clearer standard to follow."
  },
  {
    id: "d5-031",
    domain: "d5",
    task: "5.3",
    scenario: "s1",
    question: "Over a year, the instructions for a legal operations team's contract summary Project grew as people appended a rule each time they hit an edge case. They now run several pages, and some rules contradict each other. Output quality has become erratic. What should the team do?",
    options: [
      "Consolidate the instructions, remove contradictions, and test the result on representative requests",
      "Add a final rule stating that later instructions override earlier ones when they conflict",
      "Split the instructions into several Projects, one for each group of rules",
      "Freeze the instructions and handle new edge cases only in per-request prompts from now on"
    ],
    answer: [0],
    explanation: "Accumulated, contradictory instructions need consolidation and testing, not more patches. A precedence rule leaves the contradictions in place and makes behavior harder to predict. Splitting one workflow across several Projects fragments it without fixing the conflicts. Freezing the bloated version preserves the problem and pushes recurring needs into inconsistent per-request handling."
  },
  {
    id: "d5-032",
    domain: "d5",
    task: "5.3",
    scenario: "s1",
    question: "A regional operations manager has rewritten the instructions for a shift-handover summary Project that 25 supervisors will use. What should he do before rolling the new instructions out?",
    options: [
      "Ask Claude to review the new instructions and confirm that they are clear",
      "Roll them out immediately and collect complaints over the following month",
      "Run the new instructions against a set of representative requests, including edge cases, and compare the outputs with the expected results",
      "Send the supervisors a short written guide explaining how to phrase their requests so they fit the new instructions"
    ],
    answer: [2],
    explanation: "Testing persistent instructions against representative and edge-case requests shows whether they actually produce uniform, correct output before many people depend on them. Asking Claude to confirm clarity is not evidence of how the instructions behave in practice. Waiting for complaints exposes 25 supervisors to untested output. A phrasing guide shifts the burden to users instead of verifying the configuration."
  },
  {
    id: "d5-033",
    domain: "d5",
    task: "5.3",
    scenario: "s1",
    question: "A management consultant always wants British spelling and short paragraphs in everything she drafts with Claude. One of her Projects is for a US client whose deliverables must use American spelling. How should she set up her persistent instructions?",
    options: [
      "Put British spelling in every Project's instructions individually, including the US client's",
      "Keep general preferences personal, and set American spelling in the US client Project's instructions",
      "Put both spelling rules in her personal preferences and let Claude decide which applies",
      "Avoid persistent instructions for spelling and specify it in every request"
    ],
    answer: [1],
    explanation: "Preferences that apply to all of her work belong at the personal level, while a requirement specific to one work stream belongs in that Project's instructions, which can set a different rule for that client. Copying British spelling into every Project duplicates the rule and puts it in direct conflict with the US client's needs. Holding both rules at the personal level leaves the choice ambiguous. Specifying spelling in every request gives up the consistency persistent instructions provide."
  },
  {
    id: "d5-034",
    domain: "d5",
    task: "5.3",
    scenario: "s1",
    question: "An HR team's Project instructions include the rule \"Never discuss salary.\" Recruiters now find that Claude declines to include the published salary range in job advertisements, which local law requires. What is the best revision?",
    options: [
      "Delete the rule, since recruiters can be trusted to avoid sharing sensitive pay information",
      "Keep the rule and have recruiters add the salary range manually after drafting",
      "Add a per-request override telling Claude to ignore the rule whenever a job advertisement is involved",
      "Narrow the rule to its intent: protect individual pay, but allow published salary ranges"
    ],
    answer: [3],
    explanation: "Persistent instructions work best when they state the actual constraint and its scope, so legitimate use cases are not blocked. Narrowing the rule protects individual compensation while allowing required salary ranges. Deleting the rule removes a real safeguard. Manual workarounds and per-request overrides leave a known flaw in the configuration that every recruiter must remember to work around."
  },

  // ---------------- 5.4 Configuration Lifecycle and Degradation ----------------
  {
    id: "d5-035",
    domain: "d5",
    task: "5.4",
    scenario: "s1",
    question: "A finance team's approved board-report Skill was updated to a new version last week. Since then, reports produced in three different Projects use a new heading order and no longer include the executive summary. None of the three Projects' instructions or knowledge files have changed. What should the team do?",
    options: [
      "Attribute it to the Skill update, confirm with before-and-after reports, and tell the Skill's owner",
      "Rewrite the instructions in all three Projects to require an executive summary and the old heading order",
      "Clear the memory in all three Projects, since accumulated memory is the most common cause of format drift",
      "Re-upload the knowledge files in all three Projects to make sure they are current"
    ],
    answer: [0],
    explanation: "The shift appeared across several Projects at the same time, right after the shared Skill changed, while each Project's own instructions and knowledge stayed the same. That pattern points to the Skill version. Patching the instructions in each Project works around the real cause and leaves three diverging copies of the fix. Memory and knowledge are scoped to each Project and did not change, so they cannot explain a simultaneous change in all three."
  },
  {
    id: "d5-036",
    domain: "d5",
    task: "5.4",
    scenario: "s1",
    question: "Four months ago, Sam was promoted from interim director to director of client services. Claude still sometimes signs Sam's draft emails as \"Interim Director\" and refers to a team he no longer manages. Sam's instructions and attached files make no mention of either detail. What is the most likely cause and fix?",
    options: [
      "The model has outdated training data about Sam's company and role, so he should switch to a newer model",
      "The email Project's instructions are too short, so he should add a detailed signature rule",
      "Memory still holds his old title and team, so he should review and correct it",
      "The Gmail connector is returning old emails, so he should disconnect and reconnect it"
    ],
    answer: [2],
    explanation: "Outdated personal details that persist across chats, while appearing nowhere in the instructions or files, are a signature of accumulated memory, which should be reviewed and corrected. The model has no training data about Sam's specific role. A longer signature rule works around stale memory without removing it, and the old team references would remain. Reconnecting a connector does not change what memory holds."
  },
  {
    id: "d5-037",
    domain: "d5",
    task: "5.4",
    scenario: "s1",
    question: "A risk analyst notices that technical assessment reports from her team's Project stopped including the required risk register section about two weeks ago. The knowledge files and attached Skill are unchanged, but a colleague recently added \"Keep every report under 200 words\" to the Project instructions. What should she do first?",
    options: [
      "Clear the Project's memory, since memory accumulates fastest in heavily used Projects",
      "Discuss the recent instruction change with the colleague and revise it so the length limit does not remove required sections",
      "Re-upload the knowledge files in case the risk register template was corrupted",
      "Remove the attached Skill and rely on per-request prompts until the problem is understood"
    ],
    answer: [1],
    explanation: "The degradation began when the instructions changed, and a strict length limit plausibly squeezes out a required section, so the instruction layer is the responsible one. Clearing memory, re-uploading unchanged knowledge, and removing an unchanged Skill all act on layers that do not explain the timing of the change."
  },
  {
    id: "d5-038",
    domain: "d5",
    task: "5.4",
    scenario: "s1",
    question: "A benefits team's Q&A Project reads policy documents through a connected Drive folder. After open enrollment, Claude keeps quoting last year's deductibles, even though the new benefits guide was published to the company's Drive. The instructions and memory look fine. What is the most likely cause?",
    options: [
      "The instructions need a line reminding Claude that a new plan year has started and figures have changed",
      "Claude is relying on its general knowledge of typical deductibles instead of the documents",
      "The Project's memory has stored the old deductibles and needs to be cleared",
      "The new guide was saved outside the connected folder, so the Project still sees only last year's guide"
    ],
    answer: [3],
    explanation: "Quoting last year's figures precisely points to the knowledge layer: the connected folder still holds the old guide and not the new one. Fixing where the new guide lives, and retiring the old one, restores freshness. A reminder in the instructions cannot supply figures the Project cannot see. General knowledge would not reproduce last year's exact company figures. Memory was reviewed and is not the source."
  },
  {
    id: "d5-039",
    domain: "d5",
    task: "5.4",
    scenario: "s1",
    question: "An operations lead reports that the vendor-onboarding Project's output \"just got worse\" over the last month, with no single obvious symptom. A teammate proposes rebuilding the Project from scratch. What is the best first step?",
    options: [
      "Check what changed in instructions, knowledge, Skill versions, and memory, and compare outputs with known-good examples",
      "Rebuild the Project from scratch so that any hidden problems in any layer are eliminated all at once",
      "Switch to the most capable model available and see whether quality recovers",
      "Ask Claude in a new chat to explain why its outputs have become worse"
    ],
    answer: [0],
    explanation: "Restoring performance starts with attributing the degradation to the responsible layer, by checking what changed and comparing against known-good outputs. A rebuild discards working configuration and may reintroduce the same fault without explaining it. A model switch changes a variable that did not change. Claude cannot reliably diagnose its own configuration history by self-report."
  },
  {
    id: "d5-040",
    domain: "d5",
    task: "5.4",
    scenario: "s1",
    question: "A recruiting team's job-description Project has recently started listing a commuter benefit that was discontinued in January, and some drafts use a hiring manager's personal shorthand that came from unrelated chats. The instructions and the attached job-description Skill have not changed. Which two actions should the team take first? Select 2.",
    options: [
      "Rewrite the Project instructions with stricter wording rules",
      "Switch to a more capable model and regenerate the affected drafts",
      "Replace the outdated benefits document in the Project's knowledge",
      "Remove the job-description Skill until a new version is released",
      "Review the Project's memory and delete entries carrying the stray shorthand"
    ],
    answer: [2, 4],
    explanation: "A discontinued benefit points to stale knowledge, and shorthand carried over from unrelated chats points to accumulated memory, so refreshing the benefits document and cleaning memory address the two responsible layers. The instructions and Skill are unchanged, so rewriting or removing them cannot explain the shift. A different model does not change which facts the Project is grounded in or what memory holds."
  },
  {
    id: "d5-041",
    domain: "d5",
    task: "5.4",
    scenario: "s1",
    question: "A product support team says its troubleshooting Project has \"degraded.\" On review, the instructions, knowledge, Skill, and memory have not changed, but most recent poor answers concern a new product line that launched last month. What is the right conclusion?",
    options: [
      "The Project's memory must be corrupted, so it should be cleared to restore performance",
      "There is a knowledge gap for the new line, so add its documentation and widen the instructions' scope",
      "The model has become less capable over time, so the team should switch to another model",
      "Nothing needs to change, since the Project still performs well on the original products"
    ],
    answer: [1],
    explanation: "The configuration did not change; the use case did. Answers about a product the Project has no documentation for will be weak, so the fix is to extend the knowledge and the instructions' scope. Memory and model capability are not implicated by a failure that tracks a specific new topic. Doing nothing leaves users with unreliable answers for a product they are actively supporting."
  },
  {
    id: "d5-042",
    domain: "d5",
    task: "5.4",
    scenario: "s1",
    question: "A people analytics specialist suspects that memory from months of earlier chats is skewing how Claude frames her attrition summaries, but she is not sure. She wants to confirm the cause before changing anything. What is the most direct way to test this?",
    options: [
      "Delete all of her memories immediately and then see whether the next attrition summary she requests improves",
      "Ask Claude directly whether its memories are influencing the summaries",
      "Rewrite her instructions to forbid any framing that is not supported by the data",
      "Run the same request with the same de-identified data in an incognito chat, which does not use memory, and compare the two summaries"
    ],
    answer: [3],
    explanation: "Holding the request and data constant while removing memory isolates memory as the variable, which confirms or rules out the cause before anything is changed. Deleting all memories first is irreversible and loses useful context even if memory was not the problem. Claude's self-report is not a reliable diagnostic. Rewriting instructions changes a different layer and muddies the comparison."
  },
  {
    id: "d5-043",
    domain: "d5",
    task: "5.4",
    scenario: "s1",
    question: "A grants manager fixed a degraded proposal-review Project by replacing an outdated funder guidelines file. How should she confirm that performance is actually restored and keep it from slipping again?",
    options: [
      "Assume the fix worked, since the outdated file clearly explained the problem",
      "Ask a few colleagues whether the next proposals they draft seem better",
      "Re-run a saved set of reference requests, compare the outputs with known-good results, and schedule periodic re-checks",
      "Add an instruction asking Claude to flag any output it believes is lower quality than usual"
    ],
    answer: [2],
    explanation: "A saved set of reference requests with known-good outputs gives an objective check that the fix worked, and periodic re-runs catch future drift early. Assuming success skips verification. Informal impressions from colleagues are inconsistent and slow. Claude cannot reliably judge its own output against a baseline it has not been given."
  },
  {
    id: "d5-044",
    domain: "d5",
    task: "5.4",
    scenario: "s1",
    question: "To speed things up, a contracts team switched its contract-analysis Project from a more capable model to a faster one in the model selector. Since then, summaries of complex agreements miss subtle indemnity issues, while simple renewals look fine. Instructions, knowledge, Skill, and memory are unchanged. What is the best response?",
    options: [
      "Attribute it to the model switch and use the stronger model for complex agreements",
      "Add more detailed instructions about indemnity clauses so the faster model learns to catch them",
      "Upload additional reference contracts to the Project's knowledge to compensate",
      "Clear the Project's memory, since a model switch can leave memory inconsistent"
    ],
    answer: [0],
    explanation: "The only thing that changed was the model, and the decline appears only on reasoning-heavy work, so the model choice is the responsible variable. Matching the model to task complexity restores quality on complex agreements. Adding instructions or reference contracts patches the configuration to compensate for a weaker model choice rather than fixing it. Memory is unchanged and not implicated."
  },
  {
    id: "d5-045",
    domain: "d5",
    task: "5.4",
    scenario: "s1",
    question: "A department AI champion supports a dozen shared Projects. Each time output quality shifts, it takes days to work out what changed. What practice would most improve the team's ability to maintain these configurations over time?",
    options: [
      "Lock every Project so that nobody can edit its instructions, knowledge, or attached Skills after the initial setup",
      "Rebuild each Project from scratch every quarter to clear any accumulated problems",
      "Ask users to report problems only when output quality drops significantly",
      "Give each Project an owner, record instruction changes, date knowledge files, note Skill versions, and review memory on a schedule"
    ],
    answer: [3],
    explanation: "Diagnosing degradation depends on knowing what changed in each layer and when. Ownership, a change record, dated knowledge, tracked Skill versions, and scheduled memory review make that fast. Locking Projects prevents necessary updates and lets knowledge go stale. Quarterly rebuilds discard working configuration without explaining failures. Waiting for significant drops lets problems accumulate before anyone investigates."
  }
]);
