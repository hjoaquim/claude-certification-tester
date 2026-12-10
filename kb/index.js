// Knowledge base registry. Certification files call KB.cert(...), question files call KB.add(...).
// Plain <script> files (not JSON + fetch) so the app also works when opened via file://.
window.KB = {
  certs: {},
  cert(c) { this.certs[c.id] = { ...c, questions: [] }; },
  add(certId, questions) { this.certs[certId].questions.push(...questions); },
};
