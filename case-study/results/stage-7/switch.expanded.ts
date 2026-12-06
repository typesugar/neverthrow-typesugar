// `match: switch` (typesugar PEP-065) over neverthrow's Result: case labels
// are patterns, arm bodies keep plain switch control flow. Only compiles with
// typesugar.
import { Err, Ok, Result, err, ok } from "neverthrow";
import type { ParseError, User } from "./pipeline";
// Ok/Err extractors with a guard; every arm returns from the function.
export function describeSwitch(r: Result<User, ParseError>): string {
    switch (true) {
        case "value" in r && r.value.id >= 100: {
            const u = r.value;
            return `big user ${u.id}`;
        }
        case "value" in r: {
            const u = r.value;
            return `user ${u.id}`;
        }
        case "error" in r: {
            const e = r.error;
            return `error ${e.kind}`;
        }
    }
}
// A nested object pattern inside Err, tested on the discriminant. The last arm
// is `Err(_e)`, not `Err({ kind: "range" })`: the coverage check doesn't count
// object patterns inside an extractor (case study F19).
export function httpStatus(r: Result<User, ParseError>): number {
    switch (true) {
        case "value" in r: {
            const _u = r.value;
            return 200;
        }
        case "error" in r && r.error?.kind === "parse": return 400;
        case "error" in r && r.error?.kind === "range" && r.error.value > 10000: {
            const value = r.error.value;
            return 413;
        }
        case "error" in r: {
            const _e = r.error;
            return 422;
        }
    }
}
// Control flow the expression form can't express: `continue` and `break`
// out of the enclosing loop from inside an arm.
export function sumUntilError(rs: Result<number, ParseError>[]): Result<number, ParseError> {
    let total = 0;
    let failed: ParseError | undefined;
    for (const r of rs) {
        switch (true) {
            case "value" in r && r.value === 0: {
                const n = r.value;
                continue;
            }
            case "value" in r: {
                const n = r.value;
                total += n;
                break;
            }
            case "error" in r: {
                const e = r.error;
                failed = e;
                break;
            }
        }
        if (failed)
            break;
    }
    return failed ? err(failed) : ok(total);
}
// Nested extractors: three arms cover every value.
export function nestedSwitch(r: Result<Result<number, string>, string>): string {
    switch (true) {
        case "value" in r && (r.value != null && typeof r.value === "object" && "value" in r.value): {
            const v = r.value.value;
            return `ok ${v}`;
        }
        case "value" in r && (r.value != null && typeof r.value === "object" && "error" in r.value): {
            const e = r.value.error;
            return `inner ${e}`;
        }
        case "error" in r: {
            const e = r.error;
            return `outer ${e}`;
        }
    }
}

