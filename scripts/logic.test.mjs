import test from 'node:test'
import assert from 'node:assert/strict'
import { countyNow, holidayName, nextTaxDue, places, status } from '../app/utils/county.ts'
import { search } from '../app/utils/search.ts'
import { searchEntries } from '../app/data/search.ts'
import { services } from '../app/data/services.ts'
import { departments } from '../app/data/departments.ts'
const at = (s) => countyNow(new Date(s))
const [treasurer, , landfill] = places

test('New Year’s Day closes everything', () => {
  const now = at('2027-01-01T18:00:00Z')
  assert.equal(status(landfill, now).text, 'Closed for New Year’s Day')
  assert.equal(status(treasurer, now).open, false)
})
test('hours use Mountain Time', () => {
  assert.equal(status(treasurer, at('2027-01-05T15:30:00Z')).text, 'Open until 4:30 pm')
  assert.equal(status(treasurer, at('2027-01-05T14:30:00Z')).text, 'Opens at 8 am')
  assert.equal(status(treasurer, at('2027-07-06T14:30:00Z')).open, true)
})
test('landfill opens on weekends and office-only holidays', () => {
  assert.equal(status(landfill, at('2027-01-03T18:00:00Z')).open, true)
  assert.equal(holidayName('waste', 2027, 1, 18), null)
  assert.equal(holidayName('office', 2027, 1, 18), 'Martin Luther King Jr. Day')
  assert.equal(holidayName('office', 2027, 7, 5), 'Independence Day')
  // Every 2027 date on the county's holiday page
  for (const [m, d] of [[1, 1], [1, 18], [2, 15], [5, 31], [7, 5], [9, 6], [10, 11], [11, 11], [11, 25], [12, 24]]) assert.ok(holidayName('office', 2027, m, d), `${m}/${d}`)
})
test('tax date moves off Memorial Day', () => {
  const d = nextTaxDue(at('2027-01-01T18:00:00Z'))
  assert.equal(d.date, 'Tuesday, June 1, 2027'); assert.equal(d.days, 151); assert.equal(d.moved, true)
  assert.equal(nextTaxDue(at('2027-06-01T18:00:00Z')).days, 0)
  assert.equal(nextTaxDue(at('2027-06-02T18:00:00Z')).date, 'Tuesday, November 30, 2027')
})
test('everyday words find the right page', () => {
  const index = searchEntries
  for (const [q, to] of [['couch', 'trash-and-recycling'], ['wedding', 'marriage-license'], ['how do I pay my taxes', 'pay-property-tax'], ['tabs', 'renew-vehicle-registration'], ['green boxes', 'trash-and-recycling'], ['lost dog', 'lost-or-found-pet'], ['burning', 'burn-permit'], ['voting', 'register-to-vote'], ['bought a car', 'title-a-vehicle']])
    assert.equal(search(index, q)[0]?.to, `/services/${to}`, q)
  assert.equal(search(index, 'passports')[0].title, 'Clerk of Court')
  assert.deepEqual(search(index, 'zzzz'), [])
})
test('every service points to a real department', () => {
  for (const s of services) assert.ok(departments.some((d) => d.slug === s.department), s.title)
})
