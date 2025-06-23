export const roll = (s: number): number => Math.floor(Math.random() * s) + 1;

export const shuffle = <T>(arr: T[]): T[] => [...arr].sort(() => Math.random() - 0.5);
