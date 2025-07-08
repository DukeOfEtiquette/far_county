import { Route } from 'react-router-dom';
import CharactersPage from './CharactersPage';
import CreatePage from './CreatePage';
import RulesPage from './RulesPage';
import ClassesPage from './ClassesPage';
import ImprovementsPage from './ImprovementsPage';
import ItemsPage from './ItemsPage';
import SpellsPage from './SpellsPage';
import NotFoundPage from './NotFoundPage';
import { Character } from '@src/types';
import { Theme } from '@src/hooks/useTheme';

export default function getRoutes(
  theme: Theme,
  characters: Character[],
  activeId: string | null,
  addCharacter: (c: Character) => void,
  updateCharacter: (c: Character) => void,
  deleteCharacter: (id: string) => void,
  setActiveId: (id: string | null) => void,
) {
  return [
    <Route
      key="home"
      path="/"
      element={
        <CharactersPage
          characters={characters}
          activeId={activeId}
          onSelect={setActiveId}
          onUpdate={updateCharacter}
          onDelete={deleteCharacter}
          theme={theme}
        />
      }
    />,
    <Route
      key="create"
      path="/create"
      element={<CreatePage onCreate={addCharacter} theme={theme} />}
    />,
    <Route key="rules" path="/rules" element={<RulesPage theme={theme} />} />,
    <Route
      key="spells"
      path="/spells"
      element={<SpellsPage theme={theme} />}
    />,
    <Route
      key="improvements"
      path="/improvements"
      element={<ImprovementsPage theme={theme} />}
    />,
    <Route key="items" path="/items" element={<ItemsPage theme={theme} />} />,
    <Route
      key="classes"
      path="/classes"
      element={<ClassesPage theme={theme} />}
    />,
    <Route key="notfound" path="*" element={<NotFoundPage theme={theme} />} />,
  ];
}
