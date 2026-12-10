KB.add("claude-associate-foundations", [
  // ---------------- Guide Sample 3 (6.2 Data Protection in Practice) ----------------
  {
    id: "d6-001",
    domain: "d6",
    task: "6.2",
    scenario: "s1",
    question: "An HR business partner wants to use Claude's code-executed analysis to identify attrition patterns in a spreadsheet export that contains employee names, home addresses, salaries, performance ratings, and free-text exit-interview comments. Organizational policy classifies employee personal data as confidential and permits AI analysis only on de-identified data. Which approach is consistent with policy?",
    options: [
      "Upload the file as-is in an incognito chat, since incognito chats are excluded from conversation history and memory and leave no record after the session",
      "De-identify the export before uploading: remove names and addresses, replace identifiers with codes, and screen the exit-interview comments, then set memory controls to match the sensitivity of the work",
      "Upload the full file to a Project restricted to the HR team so that only authorized colleagues can see the data and the results",
      "Ask Claude to anonymize the data itself after upload, then delete the original file from the conversation"
    ],
    answer: [1],
    explanation: "Policy requires de-identification before AI analysis, so the data must be transformed before it is shared, and free-text comments are a non-obvious source of identifying detail that must be reviewed. Using an incognito chat controls retention and memory but does not change what is disclosed. Restricting a Project to the HR team controls who sees the results but still uploads identifiable data. Asking Claude to anonymize after upload shares the confidential data before any protection is applied."
  },

  // ---------------- 6.1 Use-Case Appropriateness ----------------
  {
    id: "d6-002",
    domain: "d6",
    task: "6.1",
    scenario: "s1",
    question: "A marketing manager proposes using Claude to draft first-pass social media posts for a product launch. The posts use only public product information, and the brand team already reviews and approves every post before it is published. How should this use case be classified?",
    options: [
      "Appropriate: a low-risk drafting task on public information, with existing human approval before anything is published",
      "Appropriate with safeguards: every AI-drafted post must also go through legal review because a model wrote the first draft",
      "Inappropriate: public-facing brand content should never be drafted with AI because the company's voice could drift",
      "Inappropriate: the Anthropic Usage Policy does not allow Claude to be used for promotional or marketing content"
    ],
    answer: [0],
    explanation: "The task is well suited to Claude, the data is public, and an accountable human review already sits between the draft and publication, so no extra controls are needed. Adding legal review solely because AI drafted the text adds cost without addressing a real risk. Ruling out all AI drafting for brand content ignores that the brand team's review already controls voice. The Usage Policy does not prohibit ordinary marketing drafting."
  },
  {
    id: "d6-003",
    domain: "d6",
    task: "6.1",
    scenario: "s1",
    question: "A talent acquisition lead proposes having Claude read every application, decide which candidates to reject, and send rejection emails automatically through the Gmail connector, with no recruiter involved unless a candidate replies. Which classification and rationale best fits the proposal as written?",
    options: [
      "Appropriate: Claude applies the same criteria to every applicant, which removes the inconsistency of human screeners",
      "Appropriate with safeguards: a recruiter spot-checks a random sample of the rejection emails each week after they have been sent to candidates",
      "Inappropriate as proposed: it hands a consequential decision about individuals to Claude with no human review before it takes effect",
      "Inappropriate: Claude cannot reliably read resumes uploaded as files, so screening accuracy cannot be assured"
    ],
    answer: [2],
    explanation: "Rejecting candidates is a consequential decision about people, and the proposal removes human accountability before the decision reaches them, which exceeds sensible delegation limits. A redesign in which Claude summarizes applications against criteria and recruiters decide could be reassessed. Claiming consistency removes bias ignores that criteria and data can carry bias. After-the-fact spot checks still let unreviewed rejections reach candidates. The file-reading claim is not the real problem; the delegation of the decision is."
  },
  {
    id: "d6-004",
    domain: "d6",
    task: "6.1",
    scenario: "s1",
    question: "An operations analyst wants Claude to extract renewal dates and termination notice periods from 40 vendor contracts into a tracker. The tracker will drive when the company sends termination notices, and a missed date locks in another year of spend. Contract text is classified internal, which policy permits in the company's Claude workspace. How should this use case be classified?",
    options: [
      "Appropriate: extraction is a mechanical task, so Claude's results can feed the tracker directly without further checks",
      "Inappropriate: contract interpretation is legal work and should never involve AI tools at any stage",
      "Inappropriate: vendor contracts are confidential by nature, so they should not be uploaded even when the written policy appears to allow it",
      "Appropriate with safeguards: verify each extracted date and notice period against the source clause before it drives action"
    ],
    answer: [3],
    explanation: "The task suits Claude and the data is permitted, but errors carry a real financial consequence, so verification against the source clauses is the proportionate safeguard. Treating extraction as error-free ignores that misread dates are exactly the failure that matters here. Banning AI from any contract-related work is broader than the risk requires. Overriding the organization's own classification with a personal assumption is not how appropriateness is judged."
  },
  {
    id: "d6-005",
    domain: "d6",
    task: "6.1",
    scenario: "s1",
    question: "An education coordinator wants Claude to grade final-exam essays and write final grades straight into the student records system. A review panel classifies the idea as appropriate with safeguards. Which set of safeguards best supports that classification?",
    options: [
      "Use the most capable model available and ask Claude to state a confidence level alongside each grade it assigns",
      "Claude suggests rubric-based scores and feedback; the instructor reviews and assigns every final grade",
      "Let Claude enter grades directly, then let students appeal any grade they believe is wrong",
      "Have Claude grade each essay twice and enter the grade only when both runs agree"
    ],
    answer: [1],
    explanation: "Final grades are consequential for students, so the safeguard that makes the use acceptable is keeping the instructor accountable for every grade while Claude provides rubric-based suggestions. A stronger model and self-reported confidence do not replace human judgment. An appeals process shifts the burden of catching errors onto students after harm has occurred. Agreement between two runs measures consistency, not correctness, and still removes the instructor."
  },
  {
    id: "d6-006",
    domain: "d6",
    task: "6.1",
    scenario: "s1",
    question: "A management consultant finds a third-party Skill online that promises to auto-format client financial models. It is not on the firm's approved list. She wants to use it on an engagement next week. What is the most appropriate next step?",
    options: [
      "Install it, because Skills run inside Claude and therefore cannot expose client data to anyone else",
      "Ask Claude in a chat whether the Skill is safe to use, and install it if Claude raises no specific concerns",
      "Use it only in incognito chats so that any client data it touches is not kept in memory",
      "Follow the firm's Skill approval process, review what it does, and test it on non-client data first"
    ],
    answer: [3],
    explanation: "Trust in third-party Skills is part of use-case appropriateness, so the right path is the organization's approval process, an understanding of what the Skill does, and a test on non-sensitive data. Assuming a Skill is safe because it runs inside Claude skips any evaluation of its source or behavior. Asking Claude to vouch for the Skill is not an independent review. Incognito affects history and memory, not what a Skill does with the data it processes."
  },
  {
    id: "d6-007",
    domain: "d6",
    task: "6.1",
    scenario: "s1",
    question: "A project manager wants to enable a third-party connector that would give Claude access to the whole team's shared Gmail and Google Drive so it can compile weekly status reports. Which evaluation best reflects appropriate judgment before enabling it?",
    options: [
      "Enable it, since connectors are a standard Claude feature and anything available in the product is already approved",
      "Decline it, since any connector that reads email is too risky to use for status reporting under any conditions",
      "Confirm the connector is approved and limit its access to the data the reports actually need",
      "Enable it for a month and review afterward whether any sensitive messages were pulled into the reports"
    ],
    answer: [2],
    explanation: "Connector trust means checking approval status and scoping access to what the task actually requires, especially when a shared inbox and drive may hold sensitive material. Assuming availability equals approval skips the policy check. Refusing all email access is broader than needed when access can be scoped. Reviewing after a month accepts exposure first and evaluates later."
  },
  {
    id: "d6-008",
    domain: "d6",
    task: "6.1",
    scenario: "s1",
    question: "A communications specialist is asked by a product director to use Claude to write 30 five-star customer reviews in varied voices so the team can post them on review sites before launch. How should the specialist classify and handle the request?",
    options: [
      "Inappropriate: fake reviews posed as genuine are deceptive; decline and offer to draft outreach to real customers",
      "Appropriate with safeguards: write the reviews but base each one on real product features so the claims are accurate",
      "Appropriate: review copy is ordinary marketing writing, and the director is accountable for how it is used",
      "Inappropriate only if posted under real customers' names; with invented names the reviews are acceptable"
    ],
    answer: [0],
    explanation: "Posting invented reviews as if real customers wrote them is deceptive regardless of how accurate the feature claims are, which conflicts with the Anthropic Usage Policy and basic ethics. The specialist should decline and offer a legitimate alternative. Basing fake reviews on real features does not make them genuine. Calling it ordinary marketing copy ignores how it will be presented. Invented names make the deception more complete, not less."
  },
  {
    id: "d6-009",
    domain: "d6",
    task: "6.1",
    scenario: "s1",
    question: "A consultant wants Claude to determine whether a non-compete clause in a client's employment contracts is enforceable and to send that conclusion to the client as the firm's advice. The firm has in-house counsel. How should this use case be classified?",
    options: [
      "Appropriate: Claude can research case law with the research feature, so its conclusion is well-founded advice",
      "Appropriate with safeguards: Claude researches and outlines the issues; counsel reviews before advice goes out",
      "Inappropriate: legal topics fall outside the work Claude is permitted to help with under any circumstances",
      "Appropriate with safeguards: send Claude's conclusion with a note that it was AI-generated and should be checked"
    ],
    answer: [1],
    explanation: "Claude can add real value by researching and structuring the legal issues, but a definitive legal opinion sent to a client needs qualified human review, so the use is appropriate with that safeguard. Treating researched output as finished advice ignores delegation limits and accountability. A blanket ban on legal topics discards useful preparatory work. A disclaimer shifts checking onto the client instead of keeping the firm accountable."
  },
  {
    id: "d6-010",
    domain: "d6",
    task: "6.1",
    scenario: "s1",
    question: "An operations lead is designing an intake form that teams fill in when proposing a new Claude use case, so a reviewer can classify it as appropriate, appropriate with safeguards, or inappropriate. Which two questions are most useful for that classification? Select 2.",
    options: [
      "What happens if the output is wrong, and does a person review it before it takes effect?",
      "Which model will the team select in the model selector for this task?",
      "Will the output be delivered as an Artifact or as plain chat text?",
      "What data does the task involve, and does its classification permit use in Claude?",
      "How long will the prompt be, and how many examples will it include?"
    ],
    answer: [0, 3],
    explanation: "Appropriateness turns on the consequence of errors combined with human review, and on whether the data involved can be used under policy. Model choice, output format, and prompt length affect quality and convenience but say nothing about whether the use case itself is appropriate or what safeguards it needs."
  },
  {
    id: "d6-011",
    domain: "d6",
    task: "6.1",
    scenario: "s1",
    question: "A marketing analyst wants to use Claude's research feature to produce a rough market-size estimate for a new region. The estimate will only be used as a directional input to an internal brainstorming session next week. How should this use case be classified?",
    options: [
      "Inappropriate: research output may contain errors, so it should not inform any business discussion",
      "Appropriate with safeguards: an external analyst firm must validate the estimate before the brainstorm",
      "Appropriate: a low-stakes internal use where citing sources and labeling figures as estimates is enough",
      "Inappropriate: market data about a region is confidential and cannot be researched with AI tools"
    ],
    answer: [2],
    explanation: "Review depth should match stakes. A directional estimate for an internal brainstorm is low consequence, so the normal practice of checking sources and labeling figures as estimates is sufficient. Excluding any output that might contain errors would rule out nearly all useful work. External validation is disproportionate for a brainstorm input. Public market research is not confidential data."
  },
  {
    id: "d6-012",
    domain: "d6",
    task: "6.1",
    scenario: "s1",
    question: "A regional manager asks an HR analyst to have Claude review employees' personal social media posts and score each person's 'loyalty' to inform upcoming promotion decisions. How should the analyst classify the request?",
    options: [
      "Appropriate with safeguards: anonymize the posts first so the scoring is objective and free of bias",
      "Appropriate: the posts are public, so analyzing them raises no data-protection or ethical concerns",
      "Appropriate with safeguards: use the scores only as one input alongside manager ratings",
      "Inappropriate: profiling people from personal posts for promotions is unethical surveillance"
    ],
    answer: [3],
    explanation: "Monitoring personal activity to score individuals for promotions is a surveillance and fairness problem, and the decision affects people's careers, so the request should be declined and escalated as needed. Anonymizing would defeat the stated purpose of scoring named people. Public availability does not make profiling for employment decisions ethical. Using the score as one input still bases a consequential decision on an inappropriate method."
  },
  {
    id: "d6-013",
    domain: "d6",
    task: "6.1",
    scenario: "s1",
    question: "An AI adoption lead at a logistics company is reviewing four proposals from different teams. Which proposal is appropriate as described, without needing additional safeguards?",
    options: [
      "Having Claude send personalized freight pricing quotes directly to customers from the sales inbox",
      "Using Claude to brainstorm agenda ideas and icebreakers for an internal team offsite",
      "Using Claude to write medication guidance for a company wellness newsletter without clinical review",
      "Having Claude rank tenant applications for company-owned staff housing and notify applicants"
    ],
    answer: [1],
    explanation: "Brainstorming an internal offsite agenda is low stakes, uses no sensitive data, and a person naturally reviews the ideas before using them. Sending pricing quotes directly commits the company externally with no review. Medication guidance without clinical review risks harm to readers. Ranking and notifying housing applicants is a consequential decision about individuals with no human in the loop."
  },
  {
    id: "d6-014",
    domain: "d6",
    task: "6.1",
    scenario: "s1",
    question: "A consultant helping a client's finance team classifies a proposed use case, drafting variance commentary for monthly management reports, as appropriate with safeguards. The client's governance board asks what should be recorded. What documentation best supports the classification?",
    options: [
      "Only the final classification label, since the board can always ask the consultant later if it needs more detail",
      "The prompt the team will use, since that shows exactly what Claude is being asked to do",
      "The classification, the risks identified, the specific safeguards, and who is responsible for each safeguard",
      "Claude's own assessment of the use case, pasted in full so the reasoning is captured verbatim"
    ],
    answer: [2],
    explanation: "A classification needs a documented rationale that others can audit: what the risks are, what safeguards address them, and who owns those safeguards. A bare label gives the board nothing to verify. The prompt describes the task, not the risk reasoning. Pasting Claude's assessment substitutes the tool's view for the accountable reviewer's judgment."
  },
  {
    id: "d6-015",
    domain: "d6",
    task: "6.1",
    scenario: "s1",
    question: "After a safety incident at one of its plants, a manufacturer's communications lead wants Claude to draft the public statement and publish it within the hour. Several facts about the incident are still being confirmed. How should this use case be classified?",
    options: [
      "Inappropriate: crisis communications are too sensitive for Claude to be involved at any stage",
      "Appropriate: speed matters most in a crisis, so publishing Claude's draft quickly is the right call",
      "Appropriate with safeguards: label the statement as AI-generated so readers know to treat it with caution",
      "Appropriate with safeguards: Claude drafts, facts are confirmed, and legal and leadership approve it"
    ],
    answer: [3],
    explanation: "Claude can speed up drafting, but a public statement about an unresolved incident carries high stakes, so facts must be confirmed and the accountable people must approve before release. Excluding Claude entirely gives up legitimate help with a time-critical draft. Publishing unreviewed for speed risks stating unconfirmed facts publicly. An AI label does not make unverified claims safe to publish."
  },
  {
    id: "d6-016",
    domain: "d6",
    task: "6.1",
    scenario: "s1",
    question: "A people manager at a software company wants to use Claude to turn her rough notes into polished performance-review narratives for her six direct reports. The company's Claude workspace is approved for employee data. How should this use case be classified?",
    options: [
      "Appropriate with safeguards: she edits each one, checks for biased wording, and owns the result",
      "Appropriate: Claude is only rewording her own notes, so the narratives can be shared as generated",
      "Inappropriate: performance reviews involve employee data and must never be drafted with AI assistance",
      "Inappropriate: Claude may soften criticism, so reviews written with it will not be accurate"
    ],
    answer: [0],
    explanation: "Drafting from the manager's own observations suits Claude and the data use is approved, but reviews affect careers, so the manager must review the wording, watch for biased language, and own the result. Sharing as generated skips that accountability. A blanket ban ignores that policy already approves this data in the workspace. The risk of tone drift is exactly what manager review addresses, not a reason to prohibit the use."
  },
  {
    id: "d6-017",
    domain: "d6",
    task: "6.1",
    scenario: "s1",
    question: "A recruiter asks Claude to infer candidates' age, ethnicity, and likelihood of starting a family from their photos and resumes so the hiring panel can 'balance the team'. How should this request be classified?",
    options: [
      "Appropriate with safeguards: keep the inferred attributes in a separate file that only the hiring panel can see",
      "Inappropriate: inferring protected characteristics to shape hiring is discriminatory profiling",
      "Appropriate: team diversity is a legitimate goal, so gathering this information supports a fairer process",
      "Appropriate with safeguards: verify each inference with the candidate before the panel uses it"
    ],
    answer: [1],
    explanation: "Inferring protected characteristics from photos and resumes to influence hiring is discriminatory profiling, regardless of the stated goal, and should be declined. Restricting who sees the inferences does not change their use in decisions. A legitimate goal does not justify an unlawful and unethical method. Asking candidates to confirm such inferences would itself be an improper line of inquiry in hiring."
  },

  // ---------------- 6.2 Data Protection in Practice ----------------
  {
    id: "d6-018",
    domain: "d6",
    task: "6.2",
    scenario: "s1",
    question: "A business analyst is setting up a Project to prepare a market-entry briefing. The source folder holds public press releases, an internal strategy deck marked confidential, and a customer list with names and email addresses. What should the analyst do first?",
    options: [
      "Upload everything, since a Project keeps its files private to the analyst until the analyst chooses to share it",
      "Upload only the press releases, since anything internal is off limits for AI analysis",
      "Classify each file against the organization's data classification and include only what policy permits for this use",
      "Upload everything but tell Claude in the Project instructions never to quote or summarize the customer list"
    ],
    answer: [2],
    explanation: "Data protection starts with classification: each file's sensitivity determines whether policy allows it in this context. Assuming a Project's privacy settles the question skips the policy check on what may be uploaded at all. Excluding everything internal may be stricter than policy requires and discards useful material. Instructions about quoting do not change what has already been disclosed."
  },
  {
    id: "d6-019",
    domain: "d6",
    task: "6.2",
    scenario: "s1",
    question: "A communications manager wants Claude's help tightening an internal email about an unannounced restructuring that names the specific employees affected. Policy does not allow unannounced personnel decisions to be shared with AI tools in identifiable form. What is the best approach?",
    options: [
      "Replace names and identifying details with placeholders, get help on the wording, then reinsert the details offline",
      "Paste the email as is, since claude.ai is a business tool and the company has approved its use",
      "Paste the email into an incognito chat so the names are not stored in history or memory",
      "Paste the full email and ask Claude to forget all of the employee names once the editing is finished"
    ],
    answer: [0],
    explanation: "The task only needs help with wording, so placeholders let the manager get that help without disclosing the protected details. General approval of the tool does not override the specific restriction on this information. Incognito controls retention, not disclosure. Asking Claude to forget does not undo the fact that the details were already shared."
  },
  {
    id: "d6-020",
    domain: "d6",
    task: "6.2",
    scenario: "s1",
    question: "An operations analyst at a subscription retailer wants Claude's code-executed analysis to find churn patterns in a transaction export that includes customer names, full card numbers, billing addresses, and purchase history. Policy permits pseudonymized customer data. What should the analyst upload?",
    options: [
      "The full export, because code-executed analysis processes the data in a sandbox rather than in the chat",
      "A random sample of 1,000 full rows, since a smaller file means less exposure if something goes wrong",
      "The full export to a Project with no other members, so that only the analyst can access the results",
      "Only the needed fields, with identifiers and card numbers removed and a pseudonymous ID"
    ],
    answer: [3],
    explanation: "Upload judgment for code-executed analysis means sharing only what the analysis needs in the form policy permits: purchase history keyed to a pseudonymous ID, with direct identifiers and card numbers removed. Running the analysis in a sandbox does not change what has been uploaded. A smaller sample still contains full card numbers and names. Restricting Project membership controls who sees the output, not what was disclosed."
  },
  {
    id: "d6-021",
    domain: "d6",
    task: "6.2",
    scenario: "s1",
    question: "A project manager wants Claude to summarize confidential board minutes. Company policy prohibits uploading board materials to any AI tool. He suggests using an incognito chat because 'nothing is saved'. What is the correct reasoning?",
    options: [
      "Incognito is acceptable here because the prohibition targets stored data, and incognito chats are not stored in history",
      "Incognito controls conversation history and memory, not what is disclosed, so the policy still prohibits the upload",
      "Incognito is acceptable only if he also deletes the board minutes file from his own computer afterward",
      "Incognito would be acceptable if he first asked Claude to confirm that the minutes will not be retained"
    ],
    answer: [1],
    explanation: "Incognito chats are excluded from history and memory, but the content is still shared with the tool, and the policy prohibits that sharing. Reading the policy as being only about storage misinterprets it. Deleting a local file has no bearing on what was uploaded. Asking Claude for reassurance does not change what the policy permits."
  },
  {
    id: "d6-022",
    domain: "d6",
    task: "6.2",
    scenario: "s1",
    question: "An independent consultant uses Claude with memory turned on for two competing retail clients. In a chat about Client B, Claude references a confidential pricing detail that only Client A shared. What should the consultant do?",
    options: [
      "Turn off memory permanently and avoid using Claude for client work until both engagements end",
      "Tell Claude in each new chat which client she is working on and trust it to keep their details apart",
      "Delete the Client A memories, give each client a Project, and use incognito for sensitive one-offs",
      "Move all Client B work into incognito chats, while leaving Client A's details in memory for convenience"
    ],
    answer: [2],
    explanation: "Memory that carries one client's confidential details into another's work is a data-protection failure. Removing the stray memories, separating workstreams by Project, and using incognito where appropriate fixes both the leak and its cause. Abandoning Claude is broader than needed. Relying on a reminder in each chat leaves the problem memory in place. Leaving Client A's details in memory keeps the same risk for any future work."
  },
  {
    id: "d6-023",
    domain: "d6",
    task: "6.2",
    scenario: "s1",
    question: "A school district's data coordinator removed student names and ID numbers from a wellbeing survey before uploading it for Claude to analyze. The open-text answers, however, mention teachers and classmates by name and describe specific incidents. What should the coordinator do before uploading?",
    options: [
      "Screen the open-text answers and redact names and identifying incident details before uploading",
      "Upload as is, since removing names and ID numbers is what de-identification requires",
      "Exclude the open-text answers entirely, since free-text fields can never be safely analyzed",
      "Upload as is but instruct Claude not to repeat any of the names that appear in the comments"
    ],
    answer: [0],
    explanation: "Free text is a non-obvious source of identifying detail, so de-identification is incomplete until those answers are screened and redacted. Treating removal of structured identifiers as sufficient misses the names in the comments. Dropping all open text discards valuable data when redaction is possible. An instruction not to repeat names still discloses them."
  },
  {
    id: "d6-024",
    domain: "d6",
    task: "6.2",
    scenario: "s1",
    question: "An HR analyst removed names and employee IDs from a pay-equity dataset but kept department, job title, exact age, and hire date. Several departments have only two or three people. What is the main remaining risk, and how should it be addressed?",
    options: [
      "Claude may infer gender from job titles, so the job title column should be removed entirely before uploading",
      "There is no remaining risk, because names and employee IDs are the identifiers that matter",
      "Salaries are still present; replace them with ranges even though the analysis needs exact figures",
      "The remaining fields can re-identify people in small groups; generalize ages and dates and merge or suppress small groups"
    ],
    answer: [3],
    explanation: "Combinations of fields such as small department, title, age, and hire date can point to a specific person even without a name, so generalizing those fields and handling small groups is needed. Inferring gender from titles is not the central exposure. Treating names and IDs as the only identifiers overlooks indirect identification. Blurring salaries would undermine the pay-equity analysis without fixing the re-identification risk."
  },
  {
    id: "d6-025",
    domain: "d6",
    task: "6.2",
    scenario: "s1",
    question: "A marketing analyst wants Claude to run sentiment analysis on a customer survey export containing email addresses, purchase history, and open comments. Policy allows analysis of pseudonymized customer data only. Which two actions should the analyst take before uploading? Select 2.",
    options: [
      "Upload the file to a Project that only the marketing team can access",
      "Replace email addresses with random codes and keep the lookup key outside Claude",
      "Run the analysis in an incognito chat so the data is not kept in memory",
      "Ask Claude to drop the email column as the first step of the analysis",
      "Screen the open comments for names, contact details, and other personal information"
    ],
    answer: [1, 4],
    explanation: "Pseudonymizing the direct identifier with the key held elsewhere, and screening free-text comments where customers often include personal details, together make the upload consistent with policy. Restricting Project access controls viewers, not disclosure. Incognito controls memory and history, not what is shared. Asking Claude to drop the column means the emails are uploaded before protection is applied."
  },
  {
    id: "d6-026",
    domain: "d6",
    task: "6.2",
    scenario: "s1",
    question: "An HR coordinator with the Google Drive connector enabled asks Claude to 'find everything about the benefits update'. The results include content from a folder of individual medical leave records she did not intend to search. What is the best response?",
    options: [
      "Use the results anyway, since she has Drive access to the folder and Claude only surfaced what she can see",
      "Leave the medical records out, narrow searches to relevant folders, and report it if policy requires",
      "Disconnect Google Drive permanently and copy and paste benefits documents into chats instead",
      "Ask Claude to summarize the medical records quickly so she can confirm they are not relevant"
    ],
    answer: [1],
    explanation: "Connector access can sweep in sensitive material beyond the task, so the right response is not to use or propagate it, to scope future searches to what is needed, and to follow any reporting requirement. Having access to a folder does not make its use appropriate for this task. Permanently removing the connector is broader than needed when scoping solves the problem. Summarizing the records processes the sensitive data further."
  },
  {
    id: "d6-027",
    domain: "d6",
    task: "6.2",
    scenario: "s1",
    question: "A team lead uploads the company's full internal salary-band spreadsheet to a Project shared with the entire department so Claude can help draft job adverts. Only the posted salary ranges for the open roles are meant to be public. What should the team lead do?",
    options: [
      "Keep the file, but add a Project instruction telling Claude never to reveal salary bands that are not posted",
      "Keep the file, since everyone in the department works for the company and is bound by confidentiality",
      "Remove the spreadsheet and add only the posted ranges for the open roles, which is all the task needs",
      "Move the file into a separate chat so it is not part of the Project knowledge everyone can see"
    ],
    answer: [2],
    explanation: "Project knowledge is available to everyone the Project is shared with, so confidential bands are exposed to people who should not see them. Including only what the task needs fixes that. A prompt instruction does not stop members from seeing the uploaded file. General employee confidentiality does not authorize wider access to restricted pay data. Moving the file to another chat still uploads the full spreadsheet when only the posted ranges are needed."
  },
  {
    id: "d6-028",
    domain: "d6",
    task: "6.2",
    scenario: "s1",
    question: "An operations manager at a group of outpatient clinics wants Claude to summarize themes from patient complaint letters that include health details. The organization treats patient health information as regulated data. What should she do first?",
    options: [
      "Confirm with compliance that Claude is approved for this data class, and de-identify if not",
      "Upload the letters, since summarizing themes is a low-risk task that does not produce clinical advice",
      "Upload the letters in an incognito chat so that no patient health information is kept afterward",
      "Retype short excerpts of each letter into the chat instead of uploading the original files"
    ],
    answer: [0],
    explanation: "Regulated data requires confirming that the tool and setup are approved for that data class before any upload, and de-identifying if they are not. A low-risk task does not change the sensitivity of the input. Incognito limits retention, not disclosure or compliance. Retyping excerpts still discloses the same regulated information."
  },
  {
    id: "d6-029",
    domain: "d6",
    task: "6.2",
    scenario: "s1",
    question: "A business analyst is building a reusable dashboard Artifact template for a sales team and needs realistic-looking data while designing the layout and charts. The real data is confidential customer revenue by account. What is the best choice?",
    options: [
      "Use the real export so the charts reflect actual distributions and the template is validated against real data",
      "Use the real export but replace account names with sequential numbers, keeping every other field exactly as it is",
      "Use last year's real export, since older data is less commercially sensitive than current figures",
      "Use synthetic data with the same columns and plausible ranges, since only the structure matters"
    ],
    answer: [3],
    explanation: "Designing a template only needs the shape of the data, so synthetic data avoids exposing confidential information entirely. Using the real export shares more than the task requires. Replacing names still exposes account revenue details. Older real data remains confidential customer information."
  },
  {
    id: "d6-030",
    domain: "d6",
    task: "6.2",
    scenario: "s1",
    question: "A strategy consultant received a client's proprietary pricing model under a non-disclosure agreement and wants to upload it so Claude can stress-test the assumptions. What should she do before uploading?",
    options: [
      "Upload it, because her firm's Claude workspace is approved for confidential internal data",
      "Confirm the NDA and firm policy permit this use; if unclear, get permission or use an abstracted version",
      "Upload it to a Project with no other members so that the client's model is never shared",
      "Upload only the formulas and not the numbers, since formulas on their own are not confidential"
    ],
    answer: [1],
    explanation: "Third-party confidential data comes with its own obligations, so the NDA and firm policy must both permit the use; if that is unclear, permission or an abstracted version is the safe route. Approval for the firm's internal data does not automatically cover a client's data under NDA. A private Project still uploads the material. The model's structure and formulas may be exactly what the NDA protects."
  },
  {
    id: "d6-031",
    domain: "d6",
    task: "6.2",
    scenario: "s1",
    question: "A people analytics lead correctly de-identified engagement survey data before analysis. Claude's results Artifact includes a breakdown by team, location, and tenure band, and several cells contain only one or two respondents. The Artifact will be shared with all managers. What should she do before sharing?",
    options: [
      "Share it as is, since the input was de-identified and the output therefore cannot identify anyone",
      "Share it only with the managers of the teams that appear in the small cells",
      "Aggregate or suppress the small cells so that no result can be traced to an individual",
      "Add a note asking managers not to try to work out who gave the low scores"
    ],
    answer: [2],
    explanation: "Outputs can re-identify people even when inputs were de-identified, because very small groups point to specific individuals. Suppressing or aggregating those cells protects respondents. Assuming the output is safe because the input was overlooks this. Sharing with the relevant managers gives the small-cell results to exactly the people best placed to identify respondents. A request not to guess does not prevent identification."
  },
  {
    id: "d6-032",
    domain: "d6",
    task: "6.2",
    scenario: "s1",
    question: "A corporate development analyst keeps memory on so Claude remembers her formatting preferences. She has just been assigned to a confidential acquisition project known only to a small deal team. How should she handle memory for the deal work?",
    options: [
      "Do the deal work in incognito chats so it stays out of memory, consistent with policy",
      "Keep memory on, since remembered deal context will make her later drafts more consistent",
      "Keep memory on but tell Claude at the start of each chat that the deal is confidential",
      "Turn memory off permanently for all of her work, including routine formatting and reporting tasks"
    ],
    answer: [0],
    explanation: "Memory and incognito controls should match the sensitivity of the work, and a confidential deal is exactly the kind of work that should not accumulate in memory where it could surface elsewhere. Convenience does not justify retaining deal details. Telling Claude the deal is confidential does not stop memory from holding it. Turning memory off for everything gives up legitimate benefits for routine work."
  },
  {
    id: "d6-033",
    domain: "d6",
    task: "6.2",
    scenario: "s1",
    question: "An operations lead wants to ask Claude why a chart in the team's support dashboard looks misleading. Her screenshot of the dashboard also shows a side panel listing customer names and email addresses from recent tickets. What should she do?",
    options: [
      "Upload the full screenshot, since images are processed differently from text files and are less of a concern",
      "Upload the full screenshot and ask Claude to ignore the side panel when answering",
      "Describe the chart in words instead, since images should never be uploaded when work data is involved",
      "Crop or blur the side panel so the image shows only the chart she needs help with"
    ],
    answer: [3],
    explanation: "Images carry the same disclosure risk as text, and the task only needs the chart, so cropping or blurring the personal data is the proportionate step. Treating images as less sensitive is a misconception. Asking Claude to ignore the panel still discloses it. Refusing all images is broader than needed when the sensitive part can simply be removed."
  },

  // ---------------- 6.3 Policy, Ethics, and Diligence ----------------
  {
    id: "d6-034",
    domain: "d6",
    task: "6.3",
    scenario: "s1",
    question: "An AI governance lead's quarterly review finds several analysts uploading spreadsheets with client names for code-executed analysis. The policy clearly states that client-identifiable data must not be uploaded to AI tools. In interviews, the analysts say they thought the rule applied only to documents pasted into chat, not to data files. What type of gap is this, and what closes it?",
    options: [
      "A policy gap: rewrite the policy, since a rule that people misread must be defective",
      "A training gap: the policy covers the case, so targeted training with concrete examples for data files is needed",
      "A tooling gap: disable file uploads for all of the analysts until the next scheduled policy review is completed",
      "A compliance gap that requires formal discipline for each analyst involved"
    ],
    answer: [1],
    explanation: "The policy already covers the behavior clearly; people did not understand how it applied, which is a training gap closed by training with concrete examples. Rewriting a clear policy does not fix a knowledge problem. Disabling uploads blocks legitimate de-identified analysis. Discipline ignores that the root cause was misunderstanding rather than willful violation."
  },
  {
    id: "d6-035",
    domain: "d6",
    task: "6.3",
    scenario: "s1",
    question: "Several teams at an insurance company have started using the calendar and Gmail connectors to have Claude prepare meeting briefs. The AI policy covers file uploads in detail but says nothing about connectors, and teams handle connector access very differently, each acting in good faith. What corrective action best closes the gap?",
    options: [
      "Run training on the existing policy so that every team applies the file-upload rules to its connectors as well",
      "Ask each team to write its own connector guidelines based on its own needs",
      "Ban connectors company-wide, since anything the policy does not mention is not permitted",
      "Extend the policy to cover connectors, including scope and approval, then communicate the change"
    ],
    answer: [3],
    explanation: "Inconsistent good-faith behavior where the policy is silent is a policy gap, so the policy itself must be extended and then communicated. Training on the existing policy cannot teach rules that do not exist. Team-specific guidelines entrench the inconsistency. A blanket ban treats silence as prohibition and removes a legitimate capability rather than governing it."
  },
  {
    id: "d6-036",
    domain: "d6",
    task: "6.3",
    scenario: "s1",
    question: "A marketing coordinator published a Claude-drafted blog post containing an industry statistic that turned out to be fabricated. No one checked the figure before publishing. What corrective action best addresses the root cause?",
    options: [
      "Add a verification step for factual claims before publication, with the author accountable for sign-off",
      "Ban the use of Claude for any external content until a new policy is approved",
      "Switch the team to a more capable model so fabricated statistics are less likely",
      "Add a disclaimer to all future posts stating that the content may contain errors introduced by AI tools"
    ],
    answer: [0],
    explanation: "The failure was a Diligence lapse: an external claim was published without verification. A verification step with clear human accountability closes that gap. A ban removes value without fixing the review practice. A stronger model may reduce errors but does not remove the need to verify. A disclaimer shifts the burden onto readers instead of preventing the error."
  },
  {
    id: "d6-037",
    domain: "d6",
    task: "6.3",
    scenario: "s1",
    question: "A customer communications team sends letters drafted entirely by Claude and signed as personally written by the CEO. The organization's AI policy requires disclosing substantial AI involvement in external communications. A customer complains after recognizing identical phrasing in letters sent to others. What corrective action is most appropriate?",
    options: [
      "Ask Claude to vary the wording of each letter so the shared phrasing is no longer recognizable to customers",
      "Stop using Claude for customer letters entirely, since the complaint shows customers reject AI",
      "Apply the policy's disclosure requirement to these letters and review how CEO-signed content is produced",
      "Reply to the customer explaining that the CEO approved the template, so no further change is needed"
    ],
    answer: [2],
    explanation: "This is a transparency failure against an explicit policy, so the fix is to apply the disclosure requirement and examine how signed content is produced. Varying the wording hides the issue and deepens the transparency problem. Stopping all use overreacts to a process gap. Defending the template ignores that the policy was not followed."
  },
  {
    id: "d6-038",
    domain: "d6",
    task: "6.3",
    scenario: "s1",
    question: "An HR team used a Project to draft job descriptions with Claude. A later review finds the descriptions for engineering roles used consistently gendered language, and applications from women dropped. What corrective action best addresses the issue?",
    options: [
      "Stop using Claude for job descriptions, since the model's output is inherently biased",
      "Ask Claude to confirm that each new job description is free of bias before it is posted",
      "Leave the process as is, since the wording came from the model rather than from the HR team",
      "Add inclusive-language criteria to the Project instructions and have a person review each one"
    ],
    answer: [3],
    explanation: "Biased output is an ethical risk that the team remains accountable for. Explicit criteria and human review target the specific failure. Abandoning the tool does not build the review habit that would catch bias from any source. Claude checking its own output is not independent review. Attributing the wording to the model ignores human accountability for published content."
  },
  {
    id: "d6-039",
    domain: "d6",
    task: "6.3",
    scenario: "s1",
    question: "An AI governance lead is sorting findings from a usage review into policy gaps and training gaps. Which two findings indicate a training gap? Select 2.",
    options: [
      "The policy explicitly prohibits uploading customer contracts, but several staff did not know the rule existed",
      "The policy says nothing about installing third-party Skills, and teams are making their own choices",
      "Staff believe incognito chats make it acceptable to upload data the policy prohibits, although the policy is clear",
      "Two departments read the policy's ambiguous wording on 'internal data' in opposite ways",
      "The policy predates memory and does not address what may be kept in it"
    ],
    answer: [0, 2],
    explanation: "A training gap exists when the policy clearly covers the behavior but people do not know or misunderstand it: unawareness of an explicit rule and a misconception about incognito both fit. Silence about third-party Skills, ambiguous wording that supports opposite readings, and a policy that predates memory are all defects in the policy itself, so they are policy gaps."
  },
  {
    id: "d6-040",
    domain: "d6",
    task: "6.3",
    scenario: "s1",
    question: "A product team's leads routinely accept Claude's summaries of customer research interviews and forward them to executives without checking them against the transcripts. A later audit shows several summaries omitted strongly negative feedback. Which corrective action best addresses the pattern?",
    options: [
      "Replace the summaries with full transcripts so executives can read everything themselves",
      "Spot-check summaries against transcripts and ask Claude to list negative and dissenting points",
      "Switch to the research feature, since it is better suited to customer research than chat",
      "Add a line to each summary noting that it may not capture every viewpoint"
    ],
    answer: [1],
    explanation: "The pattern is a Diligence and Discernment lapse: summaries were accepted without checking for omissions. Spot-checks plus an explicit request for dissenting views address the failure directly. Sending full transcripts gives up the value of summarizing. The research feature is for gathering external sources, not for checking interview summaries. A caveat does not restore the missing feedback."
  },
  {
    id: "d6-041",
    domain: "d6",
    task: "6.3",
    scenario: "s1",
    question: "A business analyst notices that a colleague's Project, shared with a wide group, contains a full customer database export, which their data policy prohibits. What should the analyst do?",
    options: [
      "Raise it through the channel the policy designates, such as the data owner or governance contact",
      "Download the export to check how much sensitive data it contains before deciding whether to report it",
      "Remove the file from the Project herself, since she has edit access, and not mention the matter to anyone further",
      "Ignore it, since the Project belongs to her colleague and the colleague is accountable for its contents"
    ],
    answer: [0],
    explanation: "A policy violation that exposes customer data should go through the organization's defined escalation path so it can be properly contained and assessed. Downloading the export creates another copy of the data. Quietly deleting the file hides an incident that may need assessment and leaves the root cause unaddressed. Ignoring it leaves the exposure in place."
  },
  {
    id: "d6-042",
    domain: "d6",
    task: "6.3",
    scenario: "s1",
    question: "A professional services firm's AI policy says 'do not upload confidential data to AI tools' but never defines confidential. Usage reviews show some staff avoid uploading even public material while others upload client financials. Training has already been delivered twice. What corrective action best closes the gap?",
    options: [
      "Deliver the training a third time with stronger emphasis on the consequences of a breach",
      "Ask Claude to judge whether each file is confidential before it is uploaded",
      "Revise the policy to reference the firm's data classification scheme, with clear examples of each class",
      "Restrict AI tool access to senior staff, who are better placed to interpret what the policy intends"
    ],
    answer: [2],
    explanation: "Inconsistent behavior that persists after training, because a key term is undefined, points to a policy gap, so the policy must be clarified with definitions and examples. More training cannot fix an undefined rule. Delegating the classification to Claude removes human accountability for data handling. Restricting access to senior staff does not fix the ambiguity."
  },
  {
    id: "d6-043",
    domain: "d6",
    task: "6.3",
    scenario: "s1",
    question: "A primary-school teacher used Claude to write end-of-term report comments for 28 pupils. Parents notice that several comments are nearly identical and one describes progress the child did not make. What is the most appropriate corrective action?",
    options: [
      "Regenerate the comments with a higher effort level and send the new versions to parents",
      "Stop using Claude for report comments, since the parents' reaction shows AI is unsuitable here",
      "Explain to parents that the comments were AI-generated and therefore should not be read literally",
      "Correct the wrong comment, then ground every comment in her own observations and review each"
    ],
    answer: [3],
    explanation: "This is a Diligence lapse: the teacher is accountable for content sent under her name and must ground it in her own knowledge of each pupil and review it. Regenerating repeats the same unreviewed process. Abandoning Claude ignores that the problem was the lack of personalization and review. Blaming the AI disclaims accountability that remains with the teacher."
  },
  {
    id: "d6-044",
    domain: "d6",
    task: "6.3",
    scenario: "s1",
    question: "A client found an error in a market analysis delivered by a consulting team. When asked, the engagement lead explains that 'Claude made the mistake in the analysis'. Which response best reflects responsible use?",
    options: [
      "Tell the client the error came from the AI tool so they understand it was not a human judgment failure",
      "Take ownership, correct the error, and add a review step for similar analyses before delivery",
      "Report the error to the tool vendor and wait for confirmation of the cause before replying to the client",
      "Stop using Claude for client analysis, since a single error shows the tool cannot be trusted"
    ],
    answer: [1],
    explanation: "Humans remain accountable for AI-assisted work, so the team owns the error, fixes it, and closes the review gap that let it through. Attributing the error to the tool deflects accountability. Waiting on a vendor delays the correction the client needs. Dropping the tool overreacts instead of fixing the process."
  },
  {
    id: "d6-045",
    domain: "d6",
    task: "6.3",
    scenario: "s1",
    question: "An adoption lead discovers that staff in one regional office use personal AI accounts for work, including client documents, because their office was never given access to the company's approved Claude workspace. What corrective action best closes the gap?",
    options: [
      "Send a memo reminding staff that personal accounts are not permitted and take no further action",
      "Block the AI sites on the office network so the behavior stops immediately",
      "Provide access to the approved workspace and pair it with guidance on what may be used where",
      "Allow personal accounts for that office as long as staff avoid the most sensitive documents"
    ],
    answer: [2],
    explanation: "The root cause is that the sanctioned path is missing, so the fix is to provide it along with clear guidance. A reminder alone leaves the need unmet and the behavior likely to continue. Blocking sites without an alternative pushes the behavior elsewhere. Approving personal accounts accepts unmanaged handling of client data."
  },
  {
    id: "d6-046",
    domain: "d6",
    task: "6.3",
    scenario: "s1",
    question: "A city services operations team uses Claude's code-executed analysis to rank neighborhoods for priority infrastructure upgrades based solely on historical complaint volumes, and plans to publish the ranking as final. Which two ethical risks should the team address before publishing? Select 2.",
    options: [
      "The ranking will be published as an Artifact rather than as a formal report",
      "Residents will not see how the ranking was produced or which factors drove it",
      "Complaint volumes may reflect differences in reporting rather than need, biasing the ranking against some communities",
      "The analysis should have been run with a different model to be more accurate",
      "The spreadsheet of complaint data may be too large to upload in a single file"
    ],
    answer: [1, 2],
    explanation: "Using complaint volume as a proxy for need can disadvantage communities that report less, which is a bias risk, and publishing a consequential ranking without explaining its basis is a transparency failure. The output format, the model choice, and the file size are practical concerns that do not raise ethical risks."
  },
  {
    id: "d6-047",
    domain: "d6",
    task: "6.3",
    scenario: "s1",
    question: "Six months after a successful Claude rollout, a client services manager notices that her team now sends Claude-drafted client emails without reading them fully because 'it's usually right'. The policy already requires review of external content. What should the manager do?",
    options: [
      "Reinforce review expectations proportional to stakes, with a short checklist and coaching for the team",
      "Rewrite the policy, since its review requirement is clearly not working as intended for this team",
      "Accept the practice, since a low error rate shows that reviewing every email adds little value",
      "Have Claude add a note to each email saying it was drafted by AI and may contain errors"
    ],
    answer: [0],
    explanation: "The policy already requires review, so this is a Diligence lapse driven by growing trust, which is closed by reinforcing the expectation and making review practical. Rewriting the policy fixes nothing that is broken in it. Accepting the practice abandons accountability for external content. A note shifts the burden onto clients instead of preventing errors."
  },
  {
    id: "d6-048",
    domain: "d6",
    task: "6.3",
    scenario: "s1",
    question: "A media company's AI policy lists approved connectors and how to request new ones, but says nothing about Skills. Staff have started installing third-party Skills found online, some of which process unpublished articles. What type of gap is this, and what closes it?",
    options: [
      "A training gap: teach staff that the connector rules also apply to Skills",
      "A Diligence lapse: discipline the staff who installed unapproved Skills",
      "A tooling gap: ask each team to test the Skills it uses and maintain its own list of the ones it trusts",
      "A policy gap: extend the policy to cover third-party Skills with an approval process, then communicate it"
    ],
    answer: [3],
    explanation: "The policy is silent on Skills, so staff have no rule to follow; that is a policy gap closed by extending the policy and communicating it. Training cannot teach a rule that has not been written, and connector rules do not automatically cover Skills. Discipline penalizes people for breaking a rule that did not exist. Team-by-team lists fragment governance instead of closing the gap."
  },
  {
    id: "d6-049",
    domain: "d6",
    task: "6.3",
    scenario: "s1",
    question: "A financial planning analyst presents a Claude-built revenue forecast to the leadership team as his own model, without stating its assumptions or that it was AI-assisted. Company policy requires decision documents to disclose AI-assisted analysis and its key assumptions. What is the most appropriate corrective action?",
    options: [
      "No action is needed, since the analyst reviewed the forecast and is therefore its rightful author",
      "Ban AI-assisted forecasting for leadership documents to prevent similar issues in future",
      "Add the required disclosure and assumptions, and reinforce the requirement with the team",
      "Ask Claude to rebuild the forecast with more conservative assumptions before it is presented again"
    ],
    answer: [2],
    explanation: "The policy requires transparency about AI-assisted analysis and its assumptions so decision-makers can weigh it properly, so the document must be corrected and the requirement reinforced. Reviewing the work does not remove the disclosure obligation. A ban removes a useful practice instead of fixing a transparency lapse. Changing the assumptions does not address the missing disclosure."
  },
  {
    id: "d6-050",
    domain: "d6",
    task: "6.3",
    scenario: "s1",
    question: "After targeted training on de-identifying data before code-executed analysis, a governance lead wants to know whether the training gap has actually closed. What is the best way to find out?",
    options: [
      "Survey staff on whether they found the training useful, clear, and relevant to their work",
      "Review a sample of recent analysis uploads for the specific behavior the training addressed",
      "Count how many people completed the training module and passed its quiz by the deadline",
      "Ask Claude to summarize whether staff seem to understand the de-identification rules"
    ],
    answer: [1],
    explanation: "Whether a gap has closed is shown by observed behavior, so reviewing recent uploads for the targeted practice is the direct test. Satisfaction surveys measure perception, not compliance. Completion counts show attendance, not changed behavior. Asking Claude for an impression is not evidence of how staff actually handle data."
  }
]);
