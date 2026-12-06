// typesugar's build-time entry for neverthrow (case study, Stage 5). typesugar
// loads it while compiling a project that uses neverthrow, once the project
// has approved it (`typesugar approve-macros`); nothing loads it at run time.
//
// It registers neverthrow's `Result` as a source for return-type
// specialisation: a function returning `Result` that only builds it with
// `ok(…)`/`err(…)` may be compiled to another result type where one is
// expected. Matched by declaration, so only neverthrow's own `Result`, `ok`
// and `err` take part.
"use strict";
const { registerResultSource } = require("@typesugar/macros");

registerResultSource({
  name: "neverthrow Result",
  type: { module: "neverthrow", name: "Result" },
  ok: [{ module: "neverthrow", name: "ok" }],
  err: [{ module: "neverthrow", name: "err" }],
});
