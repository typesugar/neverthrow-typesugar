import { type Option } from "@typesugar/fp";
import { type Result, err, ok } from "neverthrow";
const __typesugar___half_Option_0__ = /*#__PURE__*/ (n: number) => (n % 2 ? null : n / 2);
const __typesugar___half_Promise_1__ = /*#__PURE__*/ (n: number) => (n % 2 ? Promise.reject("odd") : Promise.resolve(n / 2));
const half = (n: number): Result<number, string> => (n % 2 ? err("odd") : ok(n / 2));
export const o: Option<number> = __typesugar___half_Option_0__(4);
export const p: Promise<number> = __typesugar___half_Promise_1__(4);

