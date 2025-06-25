import { type ReactNode } from 'react';
import type { Section } from './parseRules';

const parseList = (
  lines: string[],
  ordered: boolean,
): { items: string[]; next: number } => {
  const items: string[] = [];
  let i = 0;
  const regex = ordered ? /^\d+[).]?\s*(.*)/ : /^-\s*(.*)/;
  while (i < lines.length) {
    const match = lines[i].match(regex);
    if (!match) break;
    let item = match[1];
    i += 1;
    while (i < lines.length && lines[i] && !lines[i].match(regex)) {
      item += ` ${lines[i]}`;
      i += 1;
    }
    items.push(item.trim());
  }
  return { items, next: i };
};

const parseBonusHits = (
  lines: string[],
): { rows: string[][]; next: number } => {
  const rows: string[][] = [];
  // skip header lines "Range" "Weapon" etc
  let i = 0;
  while (i < lines.length && lines[i] === '') i += 1;
  i += 4; // skip header
  while (i + 3 < lines.length && lines[i] !== '' && !lines[i].startsWith('*')) {
    rows.push([lines[i], lines[i + 1], lines[i + 2], lines[i + 3]]);
    i += 4;
  }
  while (i < lines.length && lines[i] !== '') i += 1; // skip footnote
  return { rows, next: i };
};

const parseMonsterMenu = (
  lines: string[],
): { rows: string[][]; next: number } => {
  const rows: string[][] = [];
  let i = 2; // skip label and header
  while (i < lines.length && lines[i] && !lines[i].startsWith('*')) {
    const roll = lines[i];
    let text = lines[i + 1];
    i += 2;
    while (i < lines.length && lines[i] && !/^[0-9]/.test(lines[i])) {
      text += ` ${lines[i]}`;
      i += 1;
    }
    rows.push([roll, text]);
  }
  while (i < lines.length && lines[i] !== '') i += 1; // skip footnote
  return { rows, next: i };
};

const parseRareOrgans = (
  lines: string[],
): { rows: string[][]; next: number } => {
  const rows: string[][] = [];
  let i = 2; // skip label and header
  while (i < lines.length && lines[i]) {
    const roll = lines[i];
    let text = lines[i + 1];
    i += 2;
    while (i < lines.length && lines[i] && !/^[0-9]/.test(lines[i])) {
      text += ` ${lines[i]}`;
      i += 1;
    }
    rows.push([roll, text]);
  }
  return { rows, next: i };
};

const parseMutationTable = (
  lines: string[],
): { rows: string[][]; next: number } => {
  const rows: string[][] = [];
  let i = 1; // skip header line
  while (i + 1 < lines.length && lines[i]) {
    const chance = lines[i];
    const type = lines[i + 1];
    rows.push([chance, type]);
    i += 2;
  }
  return { rows, next: i };
};

export const renderSection = (section: Section): ReactNode[] => {
  const elements: ReactNode[] = [];
  const lines = section.lines;
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line) {
      i += 1;
      continue;
    }
    if (line.startsWith('### ')) {
      elements.push(
        <h3 key={i} className="text-xl font-semibold mt-4">
          {line.slice(4)}
        </h3>,
      );
      i += 1;
      continue;
    }
    if (line.startsWith('- ')) {
      const { items, next } = parseList(lines.slice(i), false);
      elements.push(
        <ul key={i} className="list-disc ml-5">
          {items.map((it, idx) => (
            <li key={idx}>{it}</li>
          ))}
        </ul>,
      );
      i += next;
      continue;
    }
    if (/^\d+/.test(line)) {
      const { items, next } = parseList(lines.slice(i), true);
      elements.push(
        <ol key={i} className="list-decimal ml-5 space-y-1">
          {items.map((it, idx) => (
            <li key={idx}>{it}</li>
          ))}
        </ol>,
      );
      i += next;
      continue;
    }
    if (line === 'Range') {
      const { rows, next } = parseBonusHits(lines.slice(i));
      elements.push(
        <table key={i} className="w-full border-collapse text-sm my-4">
          <thead>
            <tr>
              <th className="border p-2">Weapon</th>
              <th className="border p-2">Point Blank</th>
              <th className="border p-2">Close</th>
              <th className="border p-2">Distant</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr key={idx}>
                {r.map((c, j) => (
                  <td key={j} className="border p-2">
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>,
      );
      i += next;
      continue;
    }
    if (line === 'Monster Menu') {
      const { rows, next } = parseMonsterMenu(lines.slice(i));
      elements.push(
        <table key={i} className="w-full border-collapse text-sm my-4">
          <thead>
            <tr>
              <th className="border p-2">d&nbsp;Roll</th>
              <th className="border p-2">Cut (Benefit)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr key={idx}>
                <td className="border p-2">{r[0]}</td>
                <td className="border p-2">{r[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>,
      );
      i += next;
      continue;
    }
    if (line === 'Monster Menu: Rare Organs (d6)') {
      const { rows, next } = parseRareOrgans(lines.slice(i));
      elements.push(
        <h3 key={`rare${i}`} className="text-xl font-semibold mt-4">
          Rare Organs (d6)
        </h3>,
      );
      elements.push(
        <table key={i} className="w-full border-collapse text-sm my-4">
          <thead>
            <tr>
              <th className="border p-2">d6</th>
              <th className="border p-2">Organ (Benefit)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr key={idx}>
                <td className="border p-2">{r[0]}</td>
                <td className="border p-2">{r[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>,
      );
      i += next;
      continue;
    }
    if (line === 'Type of Mutation (d6)') {
      const { next } = parseMutationTable(lines.slice(i));
      elements.push(
        <p key={`mut${i}`}>
          <strong>Type of Mutation (d6)</strong>: 75 % Beastfolk, 15 % Body
          Modification, 10 % Perilous Mutation.
        </p>,
      );
      i += next;
      continue;
    }
    const para: string[] = [line];
    i += 1;
    while (
      i < lines.length &&
      lines[i] &&
      !lines[i].startsWith('### ') &&
      !lines[i].startsWith('- ') &&
      !/^\d/.test(lines[i]) &&
      lines[i] !== 'Range' &&
      lines[i] !== 'Monster Menu' &&
      lines[i] !== 'Monster Menu: Rare Organs (d6)' &&
      lines[i] !== 'Type of Mutation (d6)'
    ) {
      para.push(lines[i]);
      i += 1;
    }
    elements.push(<p key={i}>{para.join(' ')}</p>);
  }
  return elements;
};
