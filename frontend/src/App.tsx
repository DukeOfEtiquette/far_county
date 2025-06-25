import { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import CharactersPage from './components/CharactersPage';
import CreatePage from './components/CreatePage';
import Navbar from './components/Navbar';
import RulesPage from './components/RulesPage';
import ClassesPage from './components/ClassesPage';
import AbilitiesPage from './components/AbilitiesPage';
import ItemsPage from './components/ItemsPage';
import SpellsPage from './components/SpellsPage';
import NotFoundPage from './components/NotFoundPage';
import { Character } from './types';
import { loadCharacters, saveCharacters } from './utils/storage';
import Header from './components/Header';
import ScrollToTop from './components/ScrollToTop';
import useTheme from './hooks/useTheme';

function AppContent() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const { theme, cycle } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const chars = loadCharacters();
    setCharacters(chars);
    if (chars.length > 0) setActiveId(chars[0].id);
    setLoaded(true);
    if (chars.length === 0 && location.pathname === '/') {
      navigate('/create', { replace: true });
    }
  }, []);

  useEffect(() => {
    if (loaded) {
      saveCharacters(characters);
    }
  }, [characters, loaded]);

  const addCharacter = (c: Character) => {
    setCharacters((prev) => [...prev, c]);
    setActiveId(c.id);
  };

  const updateCharacter = (c: Character) => {
    setCharacters((prev) => prev.map((ch) => (ch.id === c.id ? c : ch)));
  };

  const deleteCharacter = (id: string) => {
    setCharacters((prev) => {
      const filtered = prev.filter((c) => c.id !== id);
      if (activeId === id) setActiveId(filtered[0]?.id ?? null);
      return filtered;
    });
  };

  const wrapperClasses = 'fixed top-0 left-0 right-0 z-20 flex justify-center';

  const innerClasses = `container-custom pt-4 pb-0 px-4 backdrop-blur-sm border-b space-y-2 ${
    theme === 'light'
      ? 'bg-white/80 border-gray-300'
      : theme === 'western'
        ? 'bg-charred/80 border-bronze'
        : theme === 'eldritch'
          ? 'bg-purple-900/80 border-green-500'
          : 'bg-gray-900/80 border-gray-700'
  }`;

  return (
    <>
      <div className={wrapperClasses}>
        <div className={innerClasses}>
          <Header onClick={cycle} theme={theme} />
          <Navbar theme={theme} />
        </div>
      </div>
      <div className="min-h-screen pt-32 p-4 container-custom">
        <ErrorBoundary>
          <Routes>
            <Route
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
            />
            <Route
              path="/create"
              element={<CreatePage onCreate={addCharacter} theme={theme} />}
            />
            <Route path="/rules" element={<RulesPage theme={theme} />} />
            <Route path="/spells" element={<SpellsPage theme={theme} />} />
            <Route
              path="/abilities"
              element={<AbilitiesPage theme={theme} />}
            />
            <Route path="/items" element={<ItemsPage theme={theme} />} />
            <Route path="/classes" element={<ClassesPage theme={theme} />} />
            <Route path="*" element={<NotFoundPage theme={theme} />} />
          </Routes>
        </ErrorBoundary>
        <ScrollToTop theme={theme} />
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
