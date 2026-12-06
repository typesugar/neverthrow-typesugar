// `match: switch` (typesugar PEP-065) over neverthrow's Result: case labels
// are patterns, arm bodies keep plain switch control flow. Only compiles with
// typesugar.
import "@typesugar/std/syntax/match";
import { Err, Ok, Result, err, ok } from "neverthrow";
import type { ParseError, User } from "./pipeline";

// Ok/Err extractors with a guard; every arm returns from the function.
export function describeSwitch(r: Result<User, ParseError>): string {
  match: switch (r) {
    case Ok(u) && u.id >= 100:
      return `big user ${u.id}`;
    case Ok(u):
      return `user ${u.id}`;
    case Err(e):
      return `error ${e.kind}`;
  }
}

// A nested object pattern inside Err, tested on the discriminant. The last arm
// is `Err(_e)`, not `Err({ kind: "range" })`: the coverage check doesn't count
// object patterns inside an extractor (case study F19).
export function httpStatus(r: Result<User, ParseError>): number {
  match: switch (r) {
    case Ok(_u):
      return 200;
    case Err({ kind: "parse" }):
      return 400;
    case Err({ kind: "range", value }) && value > 10_000:
      return 413;
    case Err(_e):
      return 422;
  }
}

// Control flow the expression form can't express: `continue` and `break`
// out of the enclosing loop from inside an arm.
export function sumUntilError(rs: Result<number, ParseError>[]): Result<number, ParseError> {
  let total = 0;
  let failed: ParseError | undefined;
  for (const r of rs) {
    match: switch (r) {
      case Ok(n) && n === 0:
        continue;
      case Ok(n):
        total += n;
        break;
      case Err(e):
        failed = e;
        break;
    }
    if (failed) break;
  }
  return failed ? err(failed) : ok(total);
}

// Nested extractors: three arms cover every value.
export function nestedSwitch(r: Result<Result<number, string>, string>): string {
  match: switch (r) {
    case Ok(Ok(v)):
      return `ok ${v}`;
    case Ok(Err(e)):
      return `inner ${e}`;
    case Err(e):
      return `outer ${e}`;
  }
}
