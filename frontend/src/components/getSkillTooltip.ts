export const getSkillTooltip = (
  base: number,
  bonus: number,
  rating: number,
): string => {
  const parts = [base];
  if (bonus) parts.push(bonus);
  const improvement = rating - base - bonus;
  if (improvement) parts.push(improvement);
  return parts.length === 1 ? `${rating}` : `${parts.join(' + ')} = ${rating}`;
};
