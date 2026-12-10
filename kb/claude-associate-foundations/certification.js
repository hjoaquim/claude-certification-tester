KB.cert({
  id: "claude-associate-foundations",
  name: "Claude Certified Associate – Foundations",
  code: "CCAO-F",
  description: "Using Claude as a core productivity tool in a business role: prompting, output review, capability choice, repeatable workflows and governance.",
  examItems: 60, // the real exam has 70 items, of which 10 are unscored
  examScenarios: 1,
  timeMinutes: 120,
  passPct: 72, // real cut score is a scaled 720 on 100-1,000
  domains: [
    { id: "d1", name: "Task Definition and Prompting", weight: 15 },
    { id: "d2", name: "Output Evaluation and Quality Control", weight: 20 },
    { id: "d3", name: "Capability, Model, and Context Selection", weight: 15 },
    { id: "d4", name: "Workflow Design and Integration", weight: 18 },
    { id: "d5", name: "Configuration and Knowledge Management", weight: 15 },
    { id: "d6", name: "Responsible Use, Data Protection, and Governance", weight: 17 },
  ],
  // Skills per domain (unnumbered in the guide, numbered here in guide order).
  tasks: {
    "1.1": "Prompt Construction",
    "1.2": "Task Decomposition and Sequencing",
    "1.3": "Prompt Diagnosis and Iteration",
    "2.1": "Output Evaluation and Fitness for Purpose",
    "2.2": "Hallucination Detection and Verification",
    "2.3": "Review Depth and Escalation",
    "2.4": "Output Adaptation and Format Selection",
    "3.1": "Capability Selection",
    "3.2": "Model and Effort Selection",
    "3.3": "Context and Memory Management",
    "4.1": "End-to-End Deliverable Workflows",
    "4.2": "Delegation and Workflow Redesign",
    "4.3": "Repeatable Workflow Design",
    "4.4": "Capability Communication",
    "5.1": "Project Configuration",
    "5.2": "Connector and Knowledge Management",
    "5.3": "Persistent-Instruction Design",
    "5.4": "Configuration Lifecycle and Degradation",
    "6.1": "Use-Case Appropriateness",
    "6.2": "Data Protection in Practice",
    "6.3": "Policy, Ethics, and Diligence",
  },
  // The guide has no shared scenarios: each item carries its own situation in the stem.
  // An empty context hides the scenario box in the exam view.
  scenarios: [{ id: "s1", name: "Workplace", context: "" }],
});
