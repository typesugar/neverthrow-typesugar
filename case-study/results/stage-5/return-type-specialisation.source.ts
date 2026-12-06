import { type Option } from "@typesugar/fp";
import { type Result, err, ok } from "neverthrow";
const half = (n: number): Result<number, string> => (n % 2 ? err("odd") : ok(n / 2));
export const o: Option<number> = half(4);
export const p: Promise<number> = half(4);
