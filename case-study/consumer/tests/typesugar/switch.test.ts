// `match: switch` over neverthrow's Result (typesugar PEP-065).
import { err, ok } from 'neverthrow'
import { describe as group, expect, it } from 'vitest'
import { describe, parseUser } from '../../src/pipeline'
import { describeSwitch, httpStatus, nestedSwitch, sumUntilError } from '../../src/switch'
import { inputs } from '../inputs'

group('match: switch over Result', () => {
  it('Ok/Err cases with a guard', () => {
    for (const s of inputs) {
      const r = parseUser(s)
      const want = r.isOk() && r.value.id >= 100 ? `big user ${r.value.id}` : describe(r)
      expect(describeSwitch(r)).toBe(want)
    }
  })

  it('object patterns and a guard inside Err', () => {
    expect(httpStatus(ok({ id: 1, name: 'a' }))).toBe(200)
    expect(httpStatus(err({ kind: 'parse', input: 'q' }))).toBe(400)
    expect(httpStatus(err({ kind: 'range', value: 20_000 }))).toBe(413)
    expect(httpStatus(err({ kind: 'range', value: 2_000 }))).toBe(422)
  })

  it('continue and break from inside an arm', () => {
    expect(sumUntilError([ok(1), ok(0), ok(2)])).toEqual(ok(3))
    const e = { kind: 'parse', input: 'x' } as const
    expect(sumUntilError([ok(1), err(e), ok(5)])).toEqual(err(e))
  })

  it('nested extractors', () => {
    expect(nestedSwitch(ok(ok(1)))).toBe('ok 1')
    expect(nestedSwitch(ok(err('a')))).toBe('inner a')
    expect(nestedSwitch(err('b'))).toBe('outer b')
  })
})
