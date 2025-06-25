export interface Section {
  name: string;
  lines: string[];
}

export interface RulesData {
  title: string;
  author: string;
  version: string;
  sections: Section[];
}

export const parseRules = (md: string): RulesData => {
  const lines = md.split(/\r?\n/).map((l) => l.trim());
  const title = lines[0].replace(/^#\s*/, '');
  const author = lines[1] || '';
  const versionLine = lines.find((l) => l.startsWith('Version')) || '';
  const sections: Section[] = [];
  let currentName = '';
  let buffer: string[] = [];
  for (const line of lines.slice(2)) {
    if (line.startsWith('## ')) {
      if (currentName) {
        sections.push({ name: currentName, lines: buffer });
      }
      currentName = line.slice(3);
      buffer = [];
    } else {
      buffer.push(line);
    }
  }
  if (currentName) {
    sections.push({ name: currentName, lines: buffer });
  }
  return {
    title,
    author,
    version: versionLine.replace('Version:', '').trim(),
    sections,
  };
};
