import React from 'react';

const MdEditor = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (e: { text: string }) => void;
}) => (
  <textarea
    value={value}
    onChange={(e) => onChange({ text: e.target.value })}
  />
);

export default MdEditor;
