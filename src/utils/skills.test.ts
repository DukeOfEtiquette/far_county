import { skillBonus } from './skills'

test('skillBonus returns tens digit', () => {
  expect(skillBonus(71)).toBe(7)
  expect(skillBonus(5)).toBe(0)
  expect(skillBonus(100)).toBe(10)
})
