KB.add("claude-associate-foundations", [
  // ---------------- 2.2 Guide sample question ----------------
  {
    id: "d2-001",
    domain: "d2",
    task: "2.2",
    scenario: "s1",
    question: "A marketing manager asks Claude to draft a one-page competitive brief for a client meeting tomorrow, uploading two internal research PDFs as source material. The draft reads well and includes three market-share percentages with named analyst-firm citations, a quotation attributed to a competitor's CEO, and a summary of the client's own product line. The manager has not yet opened the PDFs. Which action should the manager take before the brief goes to the client?",
    options: [
      "Send the brief as drafted; the named analyst citations and the uploaded source material make the figures trustworthy enough for a first meeting, and the client can request corrections.",
      "Check each cited percentage and the CEO quotation against the uploaded PDFs or an authoritative source, and remove or flag anything that cannot be confirmed.",
      "Ask Claude to confirm that all figures and quotations in the brief are accurate and to add a note stating that the content has been verified.",
      "Delete every number and quotation from the brief so that nothing in it can be wrong, and present the qualitative summary alone."
    ],
    answer: [1],
    explanation: "Precise figures with named citations and an attributed quotation are exactly the pattern in which fabricated or confidently invented detail appears, and the brief is an external deliverable for which the manager remains accountable. Independent verification against the uploaded sources or an authoritative external source separates verified claims from unverified ones. Sending the draft unchecked relies on the presence of citations rather than their accuracy; asking Claude to confirm its own output is not independent confirmation; stripping every number and quotation discards value without distinguishing what is supported from what is not."
  },

  // ---------------- 2.1 Output Evaluation and Fitness for Purpose ----------------
  {
    id: "d2-002",
    domain: "d2",
    task: "2.1",
    scenario: "s1",
    question: "An operations lead asks Claude to condense a 40-page vendor contract into a one-page summary for the CFO, specifically covering termination rights, liability caps, and renewal terms. The output is clear and accurate on payment schedules, service levels, and renewal terms, but says nothing about liability caps. How should the operations lead classify this output?",
    options: [
      "Ready to use, because everything it does say is accurate and the CFO can ask follow-up questions",
      "Unusable, so the summary should be rewritten by hand from the contract, since any omission shows Claude cannot reliably summarize legal documents",
      "Requires revision: ask for the missing liability terms and check them against the contract",
      "Ready to use once the formatting is tightened, since brevity matters more than completeness for an executive"
    ],
    answer: [2],
    explanation: "An output is evaluated against its requirements, and the request named liability caps explicitly. The draft is otherwise sound, so the right classification is revision: add the missing element and verify it against the contract. Calling it ready because what it says is accurate ignores completeness, and pushes the gap onto the CFO. Discarding it entirely overreacts to a fixable omission. Treating brevity as more important than a required element misreads fitness for purpose."
  },
  {
    id: "d2-003",
    domain: "d2",
    task: "2.1",
    scenario: "s1",
    question: "An HR generalist uses a Project containing the company's onboarding policy to have Claude draft a checklist for new remote hires. The checklist looks thorough, but one step about when equipment is shipped seems different from what she remembers. What is the best basis for deciding whether the checklist is ready to use?",
    options: [
      "Check each step against the uploaded onboarding policy the checklist must reflect",
      "Judge it by how complete and professional it looks, since a longer checklist covers more onboarding risks",
      "Compare it with general onboarding best practices published online, since those reflect what most well-run companies do for remote hires",
      "Give it to the next new hire to try, since end users are the best judges of whether the steps are correct"
    ],
    answer: [0],
    explanation: "Evaluation means checking the output against its source material and requirements, here the company's own policy, which also resolves the equipment discrepancy she noticed. Appearance and length say nothing about accuracy. Generic online best practices may conflict with company policy, which is what the checklist must follow. Testing on a new hire exposes a real employee to possible errors instead of catching them before use."
  },
  {
    id: "d2-004",
    domain: "d2",
    task: "2.1",
    scenario: "s1",
    question: "A marketing coordinator asks Claude for five social post variants for a product launch, each under the platform's character limit and in the brand voice set in the team Project. The posts are lively and on-brand, but two of them exceed the limit. What is the best way to handle this output?",
    options: [
      "Publish all five as written, since readers rarely notice when the ending of a post is cut off",
      "Discard the whole batch and write all five posts manually, since Claude did not follow a constraint that was stated clearly in the request",
      "Ask Claude whether all five posts meet the limit and publish them if it confirms that they do",
      "Keep the three compliant posts, ask Claude to shorten the other two, and check the character counts yourself"
    ],
    answer: [3],
    explanation: "Most of the batch meets the requirements, so the efficient classification is targeted revision of the two failing posts, followed by an independent check of the constraint that was missed. Publishing over-length posts ignores a stated requirement. Discarding usable work because of a fixable miss wastes effort. Asking Claude to confirm its own compliance is not independent verification, especially for a constraint it already missed."
  },
  {
    id: "d2-005",
    domain: "d2",
    task: "2.1",
    scenario: "s1",
    question: "A program manager asks Claude to turn the project tracker export into a status update for the steering committee. The output is an accurate, task-by-task narrative of engineering work, but the committee meets to make funding and scope decisions. How should she classify the output?",
    options: [
      "Ready to use, because every statement in it is accurate and traceable to the project tracker",
      "Accurate but unfit for purpose; revise it toward the committee's decisions and risks",
      "Requires human correction of the facts throughout, because a long, detailed output is more likely to contain errors than a short one",
      "Unusable, because accuracy and audience fit cannot both be achieved in a single Claude output"
    ],
    answer: [1],
    explanation: "Fitness for purpose goes beyond accuracy: an output must serve its audience and use. A task-level narrative does not give a decision-making committee what it needs, so the draft requires revision toward decisions, risks, and asks. Calling it ready because it is accurate ignores relevance. Assuming detailed outputs contain factual errors has no basis here. Claiming accuracy and audience fit cannot coexist is false; a clearer brief or a follow-up prompt achieves both."
  },
  {
    id: "d2-006",
    domain: "d2",
    task: "2.1",
    scenario: "s1",
    question: "A middle school science teacher asks Claude for a ten-question quiz on photosynthesis, aligned to the lesson plan she uploaded, with an answer key. Reviewing it, she finds three questions on cellular respiration, which the unit does not cover, and one answer-key entry that marks an incorrect choice as correct. Which evaluation is most accurate?",
    options: [
      "It needs correction: she must fix the answer-key error herself and revise the off-scope questions before use",
      "It is ready to use, because questions on related topics help broaden students' understanding",
      "It needs only formatting changes, because the questions match the grade level and the lesson topic",
      "It should be regenerated with a clearer prompt until a version appears that she can hand out without needing to read it first"
    ],
    answer: [0],
    explanation: "The quiz has a factual error that would mis-grade students and content outside the stated scope, so it requires human correction and revision before use. Treating off-scope questions as a bonus ignores the requirement to align with the lesson plan, and an incorrect answer key is never acceptable. Calling it a formatting issue misses both substantive problems. Regenerating until review feels unnecessary abandons the teacher's accountability; every version still needs checking."
  },
  {
    id: "d2-007",
    domain: "d2",
    task: "2.1",
    scenario: "s1",
    question: "A procurement analyst will review several dozen Claude-drafted responses to supplier questionnaires each month. Quality has been uneven, and different reviewers approve different things. Which practice will make evaluation most consistent?",
    options: [
      "Approve each draft if it reads confidently and professionally, since tone signals overall quality",
      "Have Claude score each of its drafts and read only the ones it rates below a threshold",
      "Review the first few drafts closely, then assume later drafts follow the same level of quality",
      "Write down the requirements every response must meet and check each draft against that checklist"
    ],
    answer: [3],
    explanation: "Explicit evaluation criteria, drawn from the requirements and professional standards, let every reviewer classify outputs the same way and catch the same gaps. Confident tone is not evidence of accuracy or completeness. Self-scoring by the system that wrote the draft is not independent review. Assuming early quality carries forward ignores that each draft is produced from different inputs and can fail in different ways."
  },
  {
    id: "d2-008",
    domain: "d2",
    task: "2.1",
    scenario: "s1",
    question: "A warehouse operations manager asks Claude to rewrite the returns-processing SOP in plain language for new staff. The rewrite is much easier to read, and he plans to post it on the team board this afternoon. What is the most important check before he posts it?",
    options: [
      "Confirm the reading level is noticeably lower than that of the original document",
      "Confirm the new version is shorter than the original so staff will actually read it",
      "Compare it step by step with the original to confirm no required step or control was lost",
      "Confirm Claude kept the original section headings so staff can find their place"
    ],
    answer: [2],
    explanation: "When rewriting a procedure, the main risk is that simplification merges or drops steps, such as an inspection sign-off, that the process depends on. Checking against the source is how fitness for purpose is confirmed. Reading level and length are goals of the rewrite but say nothing about whether it is still correct. Preserved headings help navigation but do not guarantee the content under them is complete."
  },
  {
    id: "d2-009",
    domain: "d2",
    task: "2.1",
    scenario: "s1",
    question: "A communications manager asks Claude to draft a press release announcing a new partnership, using the fact sheet both companies approved. Before deciding whether the draft is ready or needs revision, which two checks matter most? Select 2.",
    options: [
      "Whether it is longer than the company's previous partnership press release",
      "Whether the partnership details match the approved fact sheet exactly",
      "Whether Claude produced it on the first attempt without any follow-up prompts",
      "Whether its tone, length, and structure meet the company's press release standards",
      "Whether it includes as many industry statistics as possible to sound authoritative"
    ],
    answer: [1, 3],
    explanation: "A press release must be accurate against its approved source and must meet the organization's professional standards for the format, so those two checks determine whether it is ready or needs revision. Length relative to an older release is not a quality criterion. How many prompts it took has no bearing on whether the result is fit for use. Adding statistics for authority introduces unsupported content and is a risk, not a quality check."
  },
  {
    id: "d2-010",
    domain: "d2",
    task: "2.1",
    scenario: "s1",
    question: "An office manager pastes her own rough notes from a vendor call and asks Claude to turn them into a tidy bullet list she will use as a personal reminder tomorrow. She reads the list against her notes and everything is there and correct. How should she classify the output?",
    options: [
      "Ready to use as is, since it matches her source and is only for her own reference",
      "Requires escalation to her manager, since every AI output needs a second reviewer",
      "Requires regeneration with a more capable model to make sure nothing was missed",
      "Requires fact-checking against external sources before she relies on it tomorrow"
    ],
    answer: [0],
    explanation: "Review depth should match the purpose and stakes. She has already checked the output against its only source, and it is a low-stakes personal reminder, so it is ready to use. Escalating trivial personal notes wastes reviewers' time and is not a policy for every output. Regenerating with another model adds nothing once the content is verified. External fact-checking makes no sense for a restatement of her own notes."
  },
  {
    id: "d2-011",
    domain: "d2",
    task: "2.1",
    scenario: "s1",
    question: "A learning and development specialist asks Claude, in a plain chat with no files attached, to write a script for the company's anti-harassment training module. The script is well structured and engaging, and it tells employees to report concerns through \"your HR representative or an anonymous hotline.\" What should she conclude?",
    options: [
      "The script is ready to use, because Claude has broad knowledge of workplace harassment guidance",
      "The script cannot be used, because training content is not an appropriate task for Claude",
      "It needs the company's real reporting channels and a policy review before use",
      "The script needs only a short line stating that it was generated with AI assistance, added before it is published to employees"
    ],
    answer: [2],
    explanation: "Claude was not given the company's policy, so details such as reporting channels are generic placeholders rather than facts about this organization. The draft is a useful start but must be revised with the real procedures and checked against policy. General knowledge cannot substitute for company-specific requirements. Drafting training content is a reasonable use of Claude. An AI disclosure does nothing to fix content that may send employees to channels that do not exist."
  },
  {
    id: "d2-012",
    domain: "d2",
    task: "2.1",
    scenario: "s1",
    question: "A business analyst uploads customer exit-survey results and asks Claude for an analysis of why customers are leaving. The output reads persuasively, but some reasons it lists, such as competitor discounts, do not appear anywhere in the survey responses. What is the main problem with the output as an analysis?",
    options: [
      "It is too short to be credible to the stakeholders who will read it",
      "It presents its findings as paragraphs of prose when a chart of reasons ranked by frequency would have been much clearer",
      "It quotes too many survey respondents directly instead of summarizing them",
      "It mixes findings from the data with outside claims, so readers cannot tell what is supported"
    ],
    answer: [3],
    explanation: "An analysis is evaluated against its source material. Blending unsupported, generic churn reasons with evidence from the survey makes the whole output unreliable for decisions, so it needs revision to separate or remove claims the data does not support. Length is not the issue. Format could be improved but is secondary to accuracy. Direct quotes from respondents are grounded in the data and are not the problem."
  },
  {
    id: "d2-013",
    domain: "d2",
    task: "2.1",
    scenario: "s1",
    question: "A project manager asks Claude to draft a project charter. The draft is well written, but it is scoped throughout to the second phase of the program rather than the first phase she needs, with objectives, milestones, and stakeholders all reflecting the wrong phase. What is the best next step?",
    options: [
      "Edit the draft line by line, swapping second-phase references for first-phase ones",
      "Treat it as not fit for purpose, clarify the correct scope and source material, and regenerate",
      "Circulate it with a note that the scope will be corrected in a later version",
      "Keep it, since a well-written draft is more valuable than a correctly scoped one"
    ],
    answer: [1],
    explanation: "When the core of an output is wrong, rather than a few details, revising it piece by piece is slower and riskier than fixing the specification and starting again. Swapping references line by line leaves objectives and milestones that were built for the wrong phase. Circulating a mis-scoped charter spreads errors to stakeholders. Polish does not make a document fit for purpose when it addresses the wrong scope."
  },
  {
    id: "d2-014",
    domain: "d2",
    task: "2.1",
    scenario: "s1",
    question: "A volunteer coordinator uploads 30 volunteer applications and asks Claude to check each against five role requirements and return the results in a table. The returned table lists 24 applicants. What should she do first?",
    options: [
      "Find which applications are missing and get them processed before relying on the table",
      "Assume the six missing applicants did not meet the requirements, since Claude omitted them, and continue with the 24 listed",
      "Ask Claude to add a summary paragraph so that the table reads as more complete",
      "Use the table as is, since 24 applicants are enough to fill the available volunteer roles"
    ],
    answer: [0],
    explanation: "Completeness is part of evaluation: the output covers only part of the input, so it is not ready until the gap is found and closed. Assuming the missing applicants failed invents a result and could unfairly exclude people. A summary paragraph adds words without fixing the missing rows. Deciding that a partial set is enough changes the task after the fact and still treats some applicants unfairly."
  },
  {
    id: "d2-015",
    domain: "d2",
    task: "2.1",
    scenario: "s1",
    question: "A nonprofit grant writer uploads a funder's guidelines, which require a narrative of no more than two pages with four named sections, and asks Claude for a draft. The draft covers all four topics well, but it runs three and a half pages and uses its own section titles. How should she classify it?",
    options: [
      "Ready to submit, since reviewers at most funders care far more about the quality of the content than about formatting rules",
      "Requires her to correct every fact by hand, since long drafts are generally unreliable",
      "Ready after a spelling check, since all four required topics are already covered",
      "Requires revision: the content is usable, but it must be cut to length and use the funder's section titles"
    ],
    answer: [3],
    explanation: "The draft meets the content requirements but fails explicit format requirements that a funder may enforce strictly, so it needs targeted revision rather than a restart. Assuming content outweighs stated rules risks rejection. Nothing suggests the facts are wrong, so a full manual rewrite of every fact is not called for. Covering the topics does not make it compliant while it breaks the page limit and the section naming."
  },

  // ---------------- 2.2 Hallucination Detection and Verification ----------------
  {
    id: "d2-016",
    domain: "d2",
    task: "2.2",
    scenario: "s1",
    question: "A policy analyst uses Claude's research feature to prepare a briefing on remote-work productivity. Spot-checking the citations, she finds that one link leads to a different paper with a similar title that does not contain the statistic attributed to it. What should she do?",
    options: [
      "Keep the citation, since the linked paper covers the same topic and is close enough",
      "Remove the link but keep the statistic in the briefing, since the figure sounded plausible in the surrounding context",
      "Treat the statistic as unsupported until she finds and reads a real source, and check the other citations too",
      "Ask Claude to regenerate the briefing with research enabled again and accept the new citations if they point to different papers"
    ],
    answer: [2],
    explanation: "A citation that does not support its claim means the claim is unverified, and one mismatch is a signal to check the remaining citations as well. Keeping a citation to a paper that does not contain the figure misrepresents the source. Removing the link while keeping the number hides the problem. Regenerating produces new citations that still need verification; looking different is not evidence of accuracy."
  },
  {
    id: "d2-017",
    domain: "d2",
    task: "2.2",
    scenario: "s1",
    question: "A sales enablement manager, in a plain chat with no files, connectors, or research enabled, asks Claude for a competitor's current pricing tiers. Claude replies with three tiers and exact monthly prices. What should she do with these figures?",
    options: [
      "Treat them as unverified and confirm them on the competitor's current pricing page",
      "Use them in the sales deck, since Claude gave exact figures instead of hedging its answer",
      "Use them but round each price, so the deck does not imply more precision than is warranted",
      "Ask Claude whether it is sure about each tier and price, and use the figures in the sales deck if it reaffirms them without hedging"
    ],
    answer: [0],
    explanation: "Specific, confident figures with no grounding source are a classic pattern for invented or outdated detail, and prices change. They must be confirmed against a current authoritative source. Exactness is not evidence of accuracy. Rounding an unverified number keeps the error while disguising it. Asking Claude to reaffirm its own answer is not independent confirmation."
  },
  {
    id: "d2-018",
    domain: "d2",
    task: "2.2",
    scenario: "s1",
    question: "A revenue operations analyst receives a Claude-drafted quarterly summary in which the executive summary says subscription revenue grew 12 percent, while a table later in the same output shows 8 percent growth for the same period. What is the best response?",
    options: [
      "Use the executive summary figure, since summaries are written to reflect the overall conclusion",
      "Treat the inconsistency as a sign of error and recompute the figure from the source data before using either",
      "Report the midpoint of the two figures so the summary and the table are both roughly right",
      "Use the table figure, since numbers in tables are generally more reliable than numbers in prose"
    ],
    answer: [1],
    explanation: "Internal inconsistency is a reliable warning sign that at least one figure is wrong, and possibly both. The fix is to go back to the source data and establish the correct value. Choosing the summary figure or the table figure by rule of thumb guesses at which one is right. Averaging the two creates a third number that no source supports."
  },
  {
    id: "d2-019",
    domain: "d2",
    task: "2.2",
    scenario: "s1",
    question: "A curriculum designer asks Claude for five peer-reviewed studies supporting spaced repetition, with authors, years, and journal names, to cite in a proposal to the school board. Which verification step is most appropriate before she uses the list?",
    options: [
      "Check that each reference is formatted correctly in the citation style the board prefers",
      "Ask Claude to add a DOI and page range for each study, since a DOI shows that the paper exists in a published journal",
      "Check that the authors' names sound like researchers who work in the field of learning science",
      "Look up each study in a library database and confirm it exists and says what is claimed"
    ],
    answer: [3],
    explanation: "Fabricated citations can look complete and correctly formatted, so the only reliable check is to locate each study independently and confirm it supports the claim. Correct formatting proves nothing about existence. A DOI that Claude supplies can be invented just like the citation, so it must itself be checked. Plausible-sounding names are exactly what fabricated references tend to have."
  },
  {
    id: "d2-020",
    domain: "d2",
    task: "2.2",
    scenario: "s1",
    question: "A strategy consultant receives a Claude-drafted market overview for a client workshop. Which two features of the draft deserve the closest verification scrutiny? Select 2.",
    options: [
      "Section headings that follow the outline the consultant provided",
      "General background statements about what the industry does",
      "Exact market-share percentages attributed to named research firms",
      "Transitional sentences that connect one section to the next",
      "A direct quotation attributed to a named industry executive"
    ],
    answer: [2, 4],
    explanation: "Precise figures with named attributions and direct quotations are where confident invented specifics most often appear, and they are the claims a client is most likely to repeat. Headings that follow the consultant's own outline are easy to confirm. Broad background statements are lower risk and easier to sanity-check. Transitions carry no factual claims."
  },
  {
    id: "d2-021",
    domain: "d2",
    task: "2.2",
    scenario: "s1",
    question: "A talent acquisition partner asks Claude to draft a job posting for a software engineer. The draft asks for \"digital natives\" to join \"a young, energetic team of rockstars.\" What should she recognize about this draft?",
    options: [
      "The wording can signal bias and deter qualified applicants, so revise it and review against inclusive hiring guidelines",
      "The wording is acceptable, since Claude is reflecting phrasing that is common in technology job postings and familiar to most engineering applicants",
      "The only issue is length, so the posting should be shortened before it is published",
      "Biased wording only matters if a candidate actually complains about it, so post the ad as written and monitor the responses closely"
    ],
    answer: [0],
    explanation: "Discernment includes spotting bias in outputs, not just factual errors. Age-coded and exclusionary phrases can discourage qualified candidates and create compliance risk, so the draft needs revision against inclusive hiring standards. Being common does not make such phrasing acceptable; outputs can reproduce bias found in their training data. Length is not the problem. Waiting for complaints shifts the harm to applicants and the organization."
  },
  {
    id: "d2-022",
    domain: "d2",
    task: "2.2",
    scenario: "s1",
    question: "A consultant uploads a client's annual report and asks Claude for a summary of key operating metrics. The summary lists a precise employee headcount. What is the best way to verify that figure?",
    options: [
      "Search the web for the company's headcount and use whichever figure appears most often across news articles and profiles",
      "Ask Claude to point to where in the report the figure appears, then confirm it on that page yourself",
      "Ask Claude to rate its confidence in the figure on a scale from one to ten",
      "Accept it as given, since Claude was handed the source document directly and therefore cannot misread a figure in it"
    ],
    answer: [1],
    explanation: "Asking for the location makes source checking fast, and reading the page yourself is the independent confirmation. Web searches can return outdated or differently defined figures that do not match the report. A self-rated confidence score is not verification. Having the source uploaded reduces but does not eliminate errors; figures can be misread, mixed up with other years, or invented."
  },
  {
    id: "d2-023",
    domain: "d2",
    task: "2.2",
    scenario: "s1",
    question: "A communications lead finishes a long chat in which Claude drafted a fact-heavy newsletter article. She then asks in the same chat, \"Are all the facts in this draft correct?\" and Claude answers that they are. Why is this not sufficient verification?",
    options: [
      "Because Claude is not able to review any text that it has already written",
      "Because the question should have been asked in a fresh chat, using a more capable model chosen in the model selector",
      "Because she should have asked about each fact in a separate message instead of bundling them all into one question",
      "Because asking the system that produced the content to confirm it is not independent confirmation"
    ],
    answer: [3],
    explanation: "Verification requires checking claims against sources outside the output, such as original documents or authoritative references. Self-confirmation can repeat the same errors confidently. Claude can review its own text and sometimes catch issues, but that is not independent evidence. A new chat or different model is still not a source. Splitting the question into pieces does not change the fact that no source is being checked."
  },
  {
    id: "d2-024",
    domain: "d2",
    task: "2.2",
    scenario: "s1",
    question: "An operations analyst uses the Google Drive connector to have Claude summarize vendor performance from a shared folder. The summary mentions that one vendor's contract includes a late-delivery penalty clause, but the analyst is not sure the folder contains any contracts. What is the best next step?",
    options: [
      "Assume the clause exists, since Claude can only draw on documents in the connected folder",
      "Remove the vendor's name from the summary so that the claim cannot be traced back",
      "Ask Claude which document the clause came from and open that document to confirm the wording",
      "Rerun the summary and keep the clause if it appears again in the second version"
    ],
    answer: [2],
    explanation: "Tracing a specific claim to its source and reading it directly is the standard verification technique, and it reveals whether the clause is real. Connected sources reduce but do not eliminate unsupported content, so assuming it exists is unsafe. Removing the name hides a possibly false claim instead of resolving it. Repetition across runs is not evidence; the same unsupported claim can recur."
  },
  {
    id: "d2-025",
    domain: "d2",
    task: "2.2",
    scenario: "s1",
    question: "A compliance coordinator asks Claude to list upcoming regulatory filing deadlines for her industry. The answer gives exact dates for each filing, and she plans to load them into the team's compliance calendar. What verification is appropriate?",
    options: [
      "Confirm each deadline against the regulator's official publication first",
      "Confirm that each date falls on a business day and adjust any that land on a weekend",
      "Ask a colleague whether the dates look roughly right based on previous years",
      "Use the dates as given, since regulatory filing deadlines rarely change from one year to the next and are widely published"
    ],
    answer: [0],
    explanation: "Exact dates are confident specifics that may be invented or out of date, and a missed filing has real consequences, so each must be confirmed with the authoritative source. Checking for business days validates format, not correctness. A colleague's rough recollection is not independent confirmation. Assuming deadlines never change is precisely how outdated information causes misses."
  },
  {
    id: "d2-026",
    domain: "d2",
    task: "2.2",
    scenario: "s1",
    question: "A market research manager uses Claude's research feature to produce a cited report on consumer adoption of electric bikes, which will feed into a product investment decision. Which two techniques provide genuine independent verification? Select 2.",
    options: [
      "Asking Claude to reread its report and flag any statements that might be wrong",
      "Checking that the report's tone is neutral and avoids promotional language",
      "Counting the citations to make sure every paragraph contains at least one",
      "Opening each cited source to confirm it supports the specific claim attached to it",
      "Cross-checking the key figures against a second authoritative source"
    ],
    answer: [3, 4],
    explanation: "Reading the cited sources and cross-checking key figures against another authoritative source both test claims against evidence outside the output. Asking Claude to reread its work can catch some issues but is not independent. Neutral tone is a style quality, not verification. Citation counts measure presence, not accuracy; a paragraph can be cited and still unsupported."
  },
  {
    id: "d2-027",
    domain: "d2",
    task: "2.2",
    scenario: "s1",
    question: "A project coordinator uploads a meeting transcript and asks Claude for a summary with action items. One item reads \"Priya will deliver the revised budget by Friday,\" but in the transcript Priya only said she would \"try to take a look at it this week.\" What is the issue, and what should the coordinator do?",
    options: [
      "It is a formatting issue, so the action items should be reformatted into a table",
      "It overstates a commitment the transcript does not support; correct it before sending",
      "It is not a problem, since a good meeting summary is meant to turn vague statements into clear, owned actions with dates",
      "It is a tone issue, so Claude should be asked to make the action items sound more polite"
    ],
    answer: [1],
    explanation: "The summary adds a firm deadline and deliverable that the source does not contain, which is unsupported content even though it is plausible. Checking against the transcript and correcting it prevents a colleague from being held to a commitment she never made. Reformatting or softening tone does not fix an inaccurate claim. Converting tentative remarks into commitments misrepresents what was said."
  },
  {
    id: "d2-028",
    domain: "d2",
    task: "2.2",
    scenario: "s1",
    question: "An employee asks Claude, in a chat with no uploads and no connectors enabled, whether a home internet stipend is reimbursable. Claude answers yes and cites \"Section 4.3 of your company's expense policy.\" What should the employee conclude?",
    options: [
      "The section reference is reliable, because Claude may have learned the company's expense policy from public sources during training",
      "The reference is probably accurate, since expense policies tend to use similar section numbering",
      "Claude never saw the policy, so the citation may be fabricated; check the actual policy",
      "The reference is reliable as long as Claude gives the same section number when asked again"
    ],
    answer: [2],
    explanation: "A specific citation to a document Claude was never given has no grounding, which makes it a likely fabrication, and the employee should read the actual policy. Internal company policies are not something Claude can be assumed to know. Similar numbering conventions across companies do not make a specific section real. Consistency on repeat is not evidence of accuracy."
  },

  // ---------------- 2.3 Review Depth and Escalation ----------------
  {
    id: "d2-029",
    domain: "d2",
    task: "2.3",
    scenario: "s1",
    question: "A marketing manager uses Claude for two tasks on the same day: a brainstormed list of campaign name ideas for an internal workshop, and an email to 50,000 customers announcing a price change. How should her review of the two outputs differ?",
    options: [
      "Light review for the ideas; a full fact, tone, and approval review for the email",
      "The same thorough review for both, since every AI output carries the same level of risk",
      "A light review for both, since both were produced with equally well-written prompts",
      "A thorough review of the brainstorm list, since names can become trademarks, and a light review of the email"
    ],
    answer: [0],
    explanation: "Review depth should follow the consequence of error and the audience. Internal brainstorm ideas are drafts for discussion, while a mass external email about pricing is high-stakes, hard to retract, and needs verified facts and normal approvals. Treating all outputs as equally risky wastes effort on low-stakes work. Prompt quality does not remove the need to review external content. Inverting the priorities puts the most scrutiny where errors matter least."
  },
  {
    id: "d2-030",
    domain: "d2",
    task: "2.3",
    scenario: "s1",
    question: "An HR coordinator uses Claude to draft a reply to an employee's formal grievance alleging discrimination by a manager. The draft is calm, empathetic, and well organized. What is the appropriate next step?",
    options: [
      "Send the draft after a careful grammar check, since Claude's writing tends to be neutral, balanced, and free of inflammatory language",
      "Ask Claude to add a legal disclaimer to the reply, then send it to the employee so the matter is closed promptly",
      "Delete the draft and avoid involving AI in anything related to HR matters",
      "Treat the draft as input only and escalate to HR leadership or legal for review before anything is sent"
    ],
    answer: [3],
    explanation: "A formal discrimination grievance carries legal and personal consequences, so it requires human expertise and the organization's established review before any response. A draft can still help the reviewers. A grammar check does not address legal or procedural risk. A boilerplate disclaimer does not make an unreviewed response appropriate. Refusing all AI involvement is unnecessary when the draft is clearly treated as input to an accountable human process."
  },
  {
    id: "d2-031",
    domain: "d2",
    task: "2.3",
    scenario: "s1",
    question: "An events planner asks Claude to produce allergen labels for each dish on a conference catering menu, based on the dish names. The labels will be printed on cards at the buffet. What must be independently verified before printing?",
    options: [
      "Nothing, since the common allergens found in typical conference dishes are well-known general knowledge",
      "The allergens, against the caterer's ingredient documentation, since errors could harm attendees",
      "Only the spelling of each dish name, since attendees will read the cards closely",
      "Only the layout and print quality of the cards, since the caterer's staff can correct any content errors at the buffet on the day"
    ],
    answer: [1],
    explanation: "The consequence of an error here is physical harm, and dish names do not reveal actual ingredients, so the allergen content must be verified against the caterer's documentation. Assuming general knowledge covers specific recipes is exactly the risk. Spelling and layout matter far less than the safety-critical content. Relying on the caterer to catch errors on the day pushes accountability onto someone who may never see the cards."
  },
  {
    id: "d2-032",
    domain: "d2",
    task: "2.3",
    scenario: "s1",
    question: "A management consultant delivers a client report that she drafted with Claude's help. The client later finds an incorrect figure in it that came from Claude's draft. Who is accountable for the error?",
    options: [
      "The AI provider, since the incorrect figure originated in Claude's output",
      "The client, since they agreed in the engagement terms to accept a deliverable produced with AI assistance and to review it",
      "The consultant, since using Claude does not transfer responsibility",
      "No one in particular, since occasional AI errors are an accepted risk of using the tool"
    ],
    answer: [2],
    explanation: "The person who delivers AI-assisted work retains full accountability for it, which is why outputs must be reviewed before use. Blaming the tool provider confuses the source of a draft with responsibility for the final deliverable. The client did not take on responsibility for checking the consultant's work. Treating errors as nobody's responsibility abandons the diligence expected of a professional."
  },
  {
    id: "d2-033",
    domain: "d2",
    task: "2.3",
    scenario: "s1",
    question: "A product manager has a 15-page Claude-drafted retrospective for an internal leadership meeting tomorrow and only an hour to review it. Where should she focus her review?",
    options: [
      "On the figures, dates, attributions, and conclusions that will drive leadership decisions",
      "On the wording and flow of the narrative, since the figures came from the project tracker",
      "Evenly across every sentence, since a partial review is never acceptable for any document",
      "Nowhere in particular, since internal documents can be corrected after the meeting"
    ],
    answer: [0],
    explanation: "With limited time, review effort should go where errors would cause the most harm: the specific facts and conclusions that decisions rest on. Polishing narrative wording while trusting the numbers reverses the priorities, and figures can be wrong even if the source was good. An even line-by-line review is not feasible in the time and spreads effort thin. Skipping review for an internal decision meeting ignores the consequence of error."
  },
  {
    id: "d2-034",
    domain: "d2",
    task: "2.3",
    scenario: "s1",
    question: "A research analyst used Claude to prepare internal working notes on a client's competitors, reviewing them lightly for team use. Her manager now wants to forward the notes directly to the client. What is appropriate?",
    options: [
      "Forward them as they are, since they were already reviewed to the team's internal standard",
      "Forward them unchanged with a short cover note explaining to the client that they were produced with AI assistance",
      "Forward only the first page, so that less unverified material reaches the client",
      "Review them to external-delivery standards, verifying claims and adapting them first"
    ],
    answer: [3],
    explanation: "A change in intended use changes the review standard. Material checked for internal use has not been verified to the level an external deliverable requires, and it may contain content unsuitable for the client. A prior light review does not carry over to a higher-stakes use. Disclosure does not replace verification. Sending part of the notes still sends unverified material."
  },
  {
    id: "d2-035",
    domain: "d2",
    task: "2.3",
    scenario: "s1",
    question: "A benefits specialist uses Claude to draft an employee FAQ explaining changes to the company health plan for next year. Which two elements must be independently verified or escalated before the FAQ is published? Select 2.",
    options: [
      "The friendly, welcoming tone of the FAQ's introduction",
      "Coverage amounts, eligibility rules, and enrollment deadlines, checked against the plan documents",
      "Statements interpreting tax or legal implications, reviewed by benefits counsel or the plan administrator",
      "The order in which the questions appear in the document",
      "Whether the headings follow the company's standard intranet style"
    ],
    answer: [1, 2],
    explanation: "Employees will make financial and health decisions based on specific coverage figures, rules, and deadlines, so those must be checked against the plan documents. Interpretations of tax or legal implications are outside the specialist's expertise and need escalation to qualified reviewers. Tone, question order, and heading style are worth a quick look but carry little consequence if imperfect."
  },
  {
    id: "d2-036",
    domain: "d2",
    task: "2.3",
    scenario: "s1",
    question: "A team lead uses Claude to draft a short, informal chat message inviting her eight-person team to a lunch next Thursday. What level of review is appropriate?",
    options: [
      "Route it to the communications team for approval, since it represents the department",
      "Check every sentence against a source document before posting it to the team",
      "A quick read to confirm the date, time, and place are right, then send it",
      "Run it through a second AI tool to confirm the quality before posting it"
    ],
    answer: [2],
    explanation: "Review depth should be proportional to risk. A casual internal invitation has low consequence of error, and the only details that matter are logistics she already knows. Formal approval and sentence-by-sentence source checks are disproportionate for this use. A second AI tool adds no meaningful assurance compared with simply reading the message."
  },
  {
    id: "d2-037",
    domain: "d2",
    task: "2.3",
    scenario: "s1",
    question: "A customer support lead uses Claude to help draft replies to routine customer emails. One incoming email alleges that the company leaked the customer's personal data and threatens legal action. What should the support lead do?",
    options: [
      "Escalate to legal or privacy; send nothing substantive until they review it",
      "Send Claude's draft promptly after a quick read, since a fast and empathetic response reduces the risk of legal escalation",
      "Ask Claude to draft a firmer reply denying that any data incident has occurred",
      "Hold the email until the customer follows up, to see whether the threat is serious"
    ],
    answer: [0],
    explanation: "A message involving a possible data incident and a legal threat falls outside routine support and requires escalation to the people accountable for privacy and legal matters. Speed does not justify an unreviewed reply that could create liability. Denying an incident without investigation could be false and harmful. Ignoring the message can worsen both the legal exposure and the customer's situation."
  },
  {
    id: "d2-038",
    domain: "d2",
    task: "2.3",
    scenario: "s1",
    question: "A patient communications coordinator at a clinic asks Claude to rewrite discharge instructions in simpler language for patients with low health literacy. The rewrite is far easier to read. What review is appropriate before patients receive it?",
    options: [
      "Spot-check the reading level of a few paragraphs and publish if it meets the target",
      "Publish it, since simplifying the language does not change the medical meaning",
      "Ask Claude to confirm that its simplified version remains medically accurate",
      "Have a clinician review the simplified version for medical accuracy before it is used"
    ],
    answer: [3],
    explanation: "Simplifying clinical instructions can subtly change dosing, timing, or warning signs, and errors could harm patients, so qualified human review is required. Reading level checks confirm readability, not accuracy. Assuming meaning is preserved ignores the main risk of simplification. Self-confirmation from Claude is not independent clinical review."
  },
  {
    id: "d2-039",
    domain: "d2",
    task: "2.3",
    scenario: "s1",
    question: "A marketing manager with no legal training asks Claude to draft a data-processing clause for an agreement with a new analytics vendor. The clause reads clearly and professionally. What should she do with it?",
    options: [
      "Use it in the agreement, since the clause is clear and written in standard legal style",
      "Treat it as a draft for legal counsel to review, since she cannot judge it",
      "Compare it with a similar clause found through a web search and use whichever of the two versions is more detailed and specific",
      "Ask Claude to simplify the clause so that she can check its correctness on her own"
    ],
    answer: [1],
    explanation: "When the reviewer lacks the expertise to evaluate an output with legal consequences, the right move is escalation to someone who has it. Professional style does not mean the clause is correct or suitable for this agreement. Picking the more detailed of two unvetted clauses is not a review. Simplifying the language can change its legal effect and still leaves her unable to judge it."
  },
  {
    id: "d2-040",
    domain: "d2",
    task: "2.3",
    scenario: "s1",
    question: "An operations team uses Claude to categorize 2,000 support tickets by issue type for an internal quarterly trend report that will guide where to focus process improvements. What is an appropriate level of review?",
    options: [
      "Manually re-check all 2,000 categorizations before the report is used",
      "Use the categories as they are, since an internal trend report carries no real risk if a few tickets are wrong",
      "Spot-check a sample across categories, investigate any error patterns, and note the method in the report",
      "Have Claude categorize all the tickets a second time in a new chat and compare only the category totals between the two runs"
    ],
    answer: [2],
    explanation: "For a high-volume internal analysis, sampling across categories gives proportionate assurance, finding systematic errors without redoing all the work, and stating the method tells readers how far to trust it. Re-checking everything defeats the purpose of delegation for a moderate-stakes use. Skipping review ignores that the report drives real decisions. Matching totals between two runs can hide offsetting errors and is not independent of the original method."
  },
  {
    id: "d2-041",
    domain: "d2",
    task: "2.3",
    scenario: "s1",
    question: "A communications director uses Claude to draft a public statement about a product recall, which will go to media outlets and the company's social channels. Which approach reflects the right review standard?",
    options: [
      "Have product and legal confirm the facts and use the usual crisis sign-off",
      "Publish quickly after a grammar check, since speed matters most during a recall",
      "Ask Claude to review the statement for legal and reputational risk, and publish it on all channels if it finds none",
      "Post the draft on one social channel first to gauge reaction before finalizing it"
    ],
    answer: [0],
    explanation: "A public recall statement is external, highly visible, and legally sensitive, so the facts need confirmation by accountable experts and the established approval process still applies. Speed does not justify skipping that review. Self-review by Claude is not a substitute for legal judgment. Publishing a draft to test reaction is still a public release of unverified content."
  },
  {
    id: "d2-042",
    domain: "d2",
    task: "2.3",
    scenario: "s1",
    question: "A junior analyst at a consulting firm uses Claude to build a market-sizing estimate and hands it to a partner who will present it to a client. What should accompany the estimate?",
    options: [
      "Nothing extra, since the partner will reasonably assume that every figure in the estimate has already been verified",
      "A statement that the estimate is fully accurate and complete, to give the partner confidence when presenting it to the client",
      "The full chat transcript, so the partner can redo the work if they want to check it",
      "A note on which figures were independently verified, which are estimates, and which assumptions remain open"
    ],
    answer: [3],
    explanation: "Making the verification status explicit lets the accountable reviewer decide what else to check or escalate before external use. Leaving it unstated invites the partner to rely on unverified figures. Overstating accuracy is misleading. A raw transcript shifts the evaluation work to the partner without telling them where the risks are."
  },

  // ---------------- 2.4 Output Adaptation and Format Selection ----------------
  {
    id: "d2-043",
    domain: "d2",
    task: "2.4",
    scenario: "s1",
    question: "A sales operations analyst needs exact totals and averages by region from a 5,000-row spreadsheet for a commission report. Which approach should she use?",
    options: [
      "Ask Claude in chat to read the spreadsheet and state the totals in its written reply",
      "Use code-executed analysis so the figures are computed from the data rather than estimated in text",
      "Ask Claude for approximate totals and round them before they go into the report",
      "Paste a sample of 50 rows into chat and extrapolate the totals for the full dataset"
    ],
    answer: [1],
    explanation: "Commission figures must be exact, and code-executed analysis performs the calculation over the actual data, which can then be checked. Totals written out in a chat reply are not a reliable way to compute over thousands of rows. Approximate or rounded figures are not acceptable for commissions. Extrapolating from a sample guarantees inexact results."
  },
  {
    id: "d2-044",
    domain: "d2",
    task: "2.4",
    scenario: "s1",
    question: "A project manager wants Claude to produce a project timeline document that she will refine over several rounds and then share with stakeholders. Which output format best fits this need?",
    options: [
      "An inline chat response that she copies into a separate document after each round",
      "A new chat for each revision, so that every version stays separate from the others",
      "An artifact, so the timeline stays a standalone piece she can iterate on and share",
      "A saved memory, so that Claude remembers the timeline in future conversations"
    ],
    answer: [2],
    explanation: "Artifacts suit substantial, standalone content that will be revised and reused. Copying inline responses after every round is error-prone and loses the iteration flow. Separate chats lose context between revisions. Memory is for carrying context into future conversations, not for producing a shareable deliverable."
  },
  {
    id: "d2-045",
    domain: "d2",
    task: "2.4",
    scenario: "s1",
    question: "A retail analyst has a detailed Claude-assisted analysis of shrinkage trends, written for the finance team. Regional store managers now need the findings for next week's store meetings. What is the best way to adapt it?",
    options: [
      "Rewrite it in plain language around managers' actions and key numbers, then check for distortion",
      "Send the finance version unchanged so nothing is lost, since store managers can always ask the analyst about anything unclear",
      "Ask Claude to shorten the report by half without giving it any guidance about who the new audience will be",
      "Remove every number from the report, so that store managers are not confused by the data"
    ],
    answer: [0],
    explanation: "Adaptation means reshaping content for the new audience's needs and then confirming that the facts survived the rewrite. Sending the finance version unchanged ignores who will read it. Cutting length without audience guidance may keep the wrong material. Stripping all numbers removes information managers need to act on."
  },
  {
    id: "d2-046",
    domain: "d2",
    task: "2.4",
    scenario: "s1",
    question: "A facilities coordinator asks Claude to extract vendor names, contract end dates, and annual values from 25 uploaded contracts. The results will be imported into his team's tracking spreadsheet. What output format should he request?",
    options: [
      "A narrative paragraph for each vendor describing the key contract terms",
      "A slide-style summary highlighting the largest contracts and the nearest renewals",
      "A bulleted list for each vendor, with bold labels in front of each value",
      "A table or CSV with consistent columns that match the spreadsheet's fields"
    ],
    answer: [3],
    explanation: "Data headed into another system should be produced as structured data with a consistent schema, which makes import and checking straightforward. Narrative paragraphs and bulleted lists would need manual re-keying and invite transcription errors. A slide-style summary serves presentation, not data import, and leaves out vendors."
  },
  {
    id: "d2-047",
    domain: "d2",
    task: "2.4",
    scenario: "s1",
    question: "A finance team has an approved Skill that produces quarterly business reviews in the company's branded document template. An analyst has received the content from Claude as plain inline text and is about to paste it into a word processor and format it by hand. What should she do instead?",
    options: [
      "Keep formatting by hand in the word processor, since manual formatting gives her more control",
      "Use the approved Skill to produce the review in the company template, then review the content",
      "Ask Claude to describe the template's layout in text, so she can follow it more closely",
      "Save the inline text to memory, so that future reviews start from the same content"
    ],
    answer: [1],
    explanation: "When an approved Skill exists for a document type, it produces consistent, on-template output with less manual effort, and the content still needs the analyst's review. Hand formatting is slower and invites inconsistency. A text description of the template does not produce the document. Memory does not create documents and is not the place for one quarter's report content."
  },
  {
    id: "d2-048",
    domain: "d2",
    task: "2.4",
    scenario: "s1",
    question: "A university communications specialist has a 1,200-word Claude-drafted announcement about a campus building closure and must adapt it for a text-message alert and an intranet post. Which two adaptations are appropriate? Select 2.",
    options: [
      "Use the identical full text in both channels so the message stays consistent",
      "Add more detail to the text alert, since recipients will see it before the intranet post",
      "Cut the text alert to the essential action and a link to the full intranet post",
      "Remove the dates and locations from the intranet post to keep it relevant for longer",
      "Check that the shortened versions keep the facts intact and do not change the meaning"
    ],
    answer: [2, 4],
    explanation: "Each channel has different constraints: a text alert should carry only the essential action and point to the full details, and any condensed version must be checked so that shortening has not altered facts. Using the full text everywhere ignores the channel. Adding detail to a text alert works against the medium. Removing dates and locations strips the information readers most need."
  },
  {
    id: "d2-049",
    domain: "d2",
    task: "2.4",
    scenario: "s1",
    question: "An account manager asks Claude to draft a reply to a long-standing client who is upset about a delayed shipment. The draft is accurate but full of generic apologies and hedging, and it never names the specific delay or the remedy. How should she adapt it before sending?",
    options: [
      "Edit it to acknowledge the specific delay, state the remedy clearly, and cut the generic filler",
      "Send it as written, since Claude's default tone is professional enough for client email",
      "Ask Claude to add more apologies, so that the client feels the concern is genuine",
      "Turn the email into a bulleted list, so that the client can scan it more quickly"
    ],
    answer: [0],
    explanation: "Adapting a raw output for a specific relationship means making it concrete and direct: name the issue, state what happens next, and remove filler. A generic tone is not fit for an upset client, even if it is polite. More apologies deepen the problem the draft already has. A bulleted list changes the layout without fixing the missing substance."
  },
  {
    id: "d2-050",
    domain: "d2",
    task: "2.4",
    scenario: "s1",
    question: "A grants manager asked Claude in chat to work out each budget line as a percentage of the total project cost. She will submit these percentages to a funder that checks them against the budget. What should she do before submitting?",
    options: [
      "Use them as they are, since percentages are simple calculations that Claude handles reliably in text",
      "Round each percentage to the nearest whole number, so small errors do not matter",
      "Ask Claude to double-check its arithmetic in the same reply and use the corrected values",
      "Recompute them with code-executed analysis or a spreadsheet, since the figures must be exact"
    ],
    answer: [3],
    explanation: "When figures must be exact and will be checked, the computation should be done by code-executed analysis or a spreadsheet rather than written out in a chat reply. Assuming arithmetic in prose is reliable is the risk. Rounding hides errors and may still fail the funder's check. Asking for a recheck in text does not change the method that produced the numbers."
  },
  {
    id: "d2-051",
    domain: "d2",
    task: "2.4",
    scenario: "s1",
    question: "A recruiter wants three quick subject-line options for an outreach email she is about to send, and she will pick one immediately. Which output format is most appropriate?",
    options: [
      "An artifact, so the subject lines are saved as a standalone document",
      "An inline response, since the content is short and will be used right away",
      "A Skill-produced document in the company's standard template",
      "A CSV file with one subject line per row for easy import"
    ],
    answer: [1],
    explanation: "Format should match the size and use of the content. A few lines used once are best delivered inline in chat. An artifact, a templated document, or a CSV adds overhead with no benefit for short, throwaway content that is not going into another system or being iterated on."
  },
  {
    id: "d2-052",
    domain: "d2",
    task: "2.4",
    scenario: "s1",
    question: "An IT service desk manager uploads a ticket export and wants a chart of weekly ticket volumes for this week's team meeting. Which approach is most appropriate?",
    options: [
      "Ask Claude to describe the weekly trend in a paragraph and present that description instead",
      "Ask Claude to estimate the weekly totals from a skim of the file and sketch a chart in text",
      "Use code-executed analysis to compute the weekly totals and produce the chart, then sanity-check a few values",
      "Ask Claude to list the weekly values in prose and then build the chart by hand from that list"
    ],
    answer: [2],
    explanation: "A chart built from counts should rest on exact computation over the data, which code-executed analysis provides, and a quick check of a few weeks against the export confirms it. A prose description does not meet the need for a chart. Estimated totals from a skim are not accurate. Rebuilding the chart from values written in prose adds manual work and keeps the risk that those values are wrong."
  },
  {
    id: "d2-053",
    domain: "d2",
    task: "2.4",
    scenario: "s1",
    question: "A fourth-grade teacher has Claude adapt a unit summary into two versions: one for the parent newsletter and one for students who read below grade level. What is the most important thing to check in both versions?",
    options: [
      "That simplifying and reframing did not introduce inaccuracies or drop key points",
      "That both versions are exactly the same length so neither audience feels slighted",
      "That both versions include the same images and the same section headings",
      "That both versions carry a visible label stating they were generated with AI"
    ],
    answer: [0],
    explanation: "Adapting content for new audiences is a common point where meaning drifts or important content is dropped, so accuracy and completeness against the original are what matter most. Matching length, images, or headings works against tailoring each version to its audience. Labeling may follow school policy, but it does not ensure the content is correct."
  },
  {
    id: "d2-054",
    domain: "d2",
    task: "2.4",
    scenario: "s1",
    question: "A consultant asks Claude for a client-ready summary and receives a response with markdown headers, bold text, and tables. When she pastes it into her email client, the message shows raw asterisks and pound signs. What is the best fix?",
    options: [
      "Send it as is, since most clients will recognize markdown and understand what the formatting symbols are meant to show",
      "Ask Claude to add more formatting symbols, so the structure of the summary comes through even more clearly in the email",
      "Collapse the whole summary into a single paragraph, so there is no formatting to break",
      "Ask for output suited to the destination, such as plain text for email, then check how it renders"
    ],
    answer: [3],
    explanation: "Output format should be chosen for the delivery channel, and the result checked in that channel before sending. Raw markup in a client email looks unprofessional. Adding more symbols makes the problem worse. Collapsing everything into one paragraph removes useful structure instead of rendering it properly."
  },
  {
    id: "d2-055",
    domain: "d2",
    task: "2.4",
    scenario: "s1",
    question: "A people analytics specialist asks Claude to extract fields from 40 de-identified exit-survey PDFs for later analysis. The output uses \"N/A,\" \"none,\" \"not stated,\" and blank cells interchangeably for missing answers. What should she do?",
    options: [
      "Leave the values as they are, since anyone reading the data later can interpret the variations and treat them all as missing",
      "Fix the schema with one missing-data value, regenerate, and spot-check the PDFs",
      "Ask Claude for a narrative summary of the surveys instead of extracted structured data",
      "Delete every row that contains a missing value, so the dataset is clean before analysis"
    ],
    answer: [1],
    explanation: "Structured data meant for analysis needs a consistent schema, so defining allowed values and regenerating fixes the root cause, and spot-checking confirms the extraction against the sources. Inconsistent missing-value labels will break counts and filters even if a person can read them. A narrative summary abandons the structured analysis that was needed. Deleting rows throws away valid answers and biases the results."
  }
]);
