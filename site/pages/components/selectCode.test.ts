import { describe, expect, it } from 'vitest'

import { PLAYGROUND_START, SELECT_DEFAULTS, selectCode } from './selectCode'

const ITEMS = `    <Select.Item value="gala">Gala</Select.Item>
    <Select.Item value="fuji">Fuji</Select.Item>
    <Select.Item value="honeycrisp">Honeycrisp</Select.Item>
    <Select.Item value="granny-smith">Granny Smith</Select.Item>
    <Select.Item value="pink-lady">Pink Lady</Select.Item>`

describe('selectCode', () => {
  it('leaves every default out', () => {
    expect(selectCode(SELECT_DEFAULTS)).toBe(`<Field label="Apple" nativeLabel={false}>
  <Select>
${ITEMS}
  </Select>
</Field>`)
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(selectCode({ ...PLAYGROUND_START, size: 'small', defaultValue: 'fuji' }))
      .toBe(`<Field label="Apple" nativeLabel={false}>
  <Select placeholder="Select apple…" size="small" defaultValue="fuji">
${ITEMS}
  </Select>
</Field>`)
  })

  it('writes a multiple select’s default as an array', () => {
    expect(
      selectCode({ ...SELECT_DEFAULTS, multiple: true, defaultValue: 'gala' }).split('\n')[1],
    ).toBe('  <Select multiple defaultValue={["gala"]}>')
  })

  it('puts one attribute a line once it outgrows a line', () => {
    expect(
      selectCode({
        ...PLAYGROUND_START,
        size: 'large',
        hug: true,
        multiple: true,
        defaultValue: 'honeycrisp',
        invalid: true,
      }),
    ).toBe(`<Field label="Apple" nativeLabel={false}>
  <Select
    placeholder="Select apple…"
    size="large"
    hug
    multiple
    defaultValue={["honeycrisp"]}
    invalid
  >
${ITEMS}
  </Select>
</Field>`)
  })
})
