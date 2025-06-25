import { Router } from 'express';

export interface AbilityEntry {
  name: string;
  description: string;
  classes: string[];
}

const abilities: AbilityEntry[] = [
  {
    name: 'Cheat Death',
    description:
      'The next time you would die, toss a coin. On success, you must cross out this Advance, but you survive. On failure, you perish.',
    classes: ['Adventurer'],
  },
];

const router = Router();

router.get('/', (_req, res) => {
  res.json(abilities.map(({ classes, ...rest }) => rest));
});

router.get('/:name/classes', (req, res) => {
  const ability = abilities.find(
    (a) => a.name.toLowerCase() === req.params.name.toLowerCase(),
  );
  if (!ability) return res.status(404).end();
  res.json(ability.classes);
});

export default router;
export { abilities };
