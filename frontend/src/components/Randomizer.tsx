import type { FC } from 'react';
interface Props {
  onCreate: () => void;
}

const Randomizer: FC<Props> = ({ onCreate }) => (
  <div className="w-full">
    <button
      onClick={onCreate}
      className="w-full px-4 py-2 bg-gold-500 rounded text-charred font-bold"
    >
      Create
    </button>
  </div>
);

export default Randomizer;
