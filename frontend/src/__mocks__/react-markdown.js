/* eslint-disable */
const React = require('react');
module.exports = function ReactMarkdown({ children }) {
  const text =
    typeof children === 'string'
      ? children
      : Array.isArray(children)
        ? children.join('')
        : '';
  const lines = text.split(/\n+/);
  const slug = (str) =>
    str
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  const elements = lines.map((line, i) => {
    if (line.startsWith('### ')) {
      const text = line.slice(4);
      return React.createElement('h3', { key: i, id: slug(text) }, text);
    }
    if (line.startsWith('## ')) {
      const text = line.slice(3);
      return React.createElement('h2', { key: i, id: slug(text) }, text);
    }
    if (line.startsWith('# ')) {
      const text = line.slice(2);
      return React.createElement('h1', { key: i, id: slug(text) }, text);
    }
    return line ? React.createElement('p', { key: i }, line) : null;
  });
  return React.createElement(React.Fragment, null, elements);
};
