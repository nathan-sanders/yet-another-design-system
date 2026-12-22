import { describe, expect, it } from 'vitest'

import { addressDetail, checkDraft, draftOf, findAddress, HERE, savedAddresses } from './addresses'

const [home, work] = savedAddresses
const blank = { address: '', unit: '', label: '', dropOff: 'Hand it to me' }

describe('findAddress', () => {
  it('knows the file’s address that is too far, however it is typed', () => {
    for (const text of ['900 Marigold Way, Fox Hollow', '900 marigold way', '1 Main St, Boston'])
      expect(findAddress(text).kind, text).toBe('far')
  })

  it('takes a numbered street in Chicago', () => {
    expect(findAddress(HERE)).toMatchObject({ kind: 'here', city: 'Chicago, IL 60607' })
    expect(findAddress(' 12  Oak   St ')).toEqual({
      kind: 'here',
      street: '12 Oak St',
      city: 'Chicago, IL',
    })
    expect(findAddress('12 Oak St, Chicago, IL 60610')).toMatchObject({ city: 'Chicago, IL 60610' })
  })

  it('asks for more of the rest', () => {
    for (const text of ['', 'Penny Lane', '123', ', Chicago'])
      expect(findAddress(text).kind, text).toBe('unclear')
  })
})

describe('checkDraft', () => {
  it('leaves an address nobody changed as it was', () => {
    for (const a of savedAddresses)
      expect(checkDraft(draftOf(a), a.id, savedAddresses)).toEqual({
        address: { unit: undefined, label: undefined, ...a },
      })
  })

  it('stops a second Home and a second copy, but not another unit', () => {
    const again = { ...blank, address: home.street, label: 'home' }
    expect(checkDraft(again, 'new', savedAddresses)).toMatchObject({
      errors: { address: expect.any(String), label: expect.any(String) },
    })
    const upstairs = checkDraft({ ...again, label: '', unit: 'Apt 2' }, 'new', savedAddresses)
    expect(upstairs).toMatchObject({ address: { street: home.street, unit: 'Apt 2' } })
  })
})

it('says what the file says under an address', () => {
  expect(addressDetail(home)).toBe('Home · Leave it at my door')
  expect(addressDetail({ ...work!, unit: 'Floor 9' })).toBe('Work · Floor 9 · Meet in the lobby')
})
