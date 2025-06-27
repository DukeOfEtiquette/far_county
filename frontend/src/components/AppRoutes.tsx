import { Routes } from 'react-router-dom';
import getRoutes from './getRoutes';
import { Character } from '@src/types';
import { Theme } from '@src/hooks/useTheme';

type Props = {
  theme: Theme;
  characters: Character[];
  activeId: string | null;
  addCharacter(c: Character): void;
  updateCharacter(c: Character): void;
  deleteCharacter(id: string): void;
  setActiveId(id: string | null): void;
};

export default function AppRoutes(props: Props) {
  return (
    <Routes>
      {getRoutes(
        props.theme,
        props.characters,
        props.activeId,
        props.addCharacter,
        props.updateCharacter,
        props.deleteCharacter,
        props.setActiveId,
      )}
    </Routes>
  );
}
