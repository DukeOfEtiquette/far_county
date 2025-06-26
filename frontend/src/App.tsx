import { BrowserRouter, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary';
import AppRoutes from './components/AppRoutes';
import useTheme from './hooks/useTheme';
import useCharacters from './hooks/useCharacters';
import { exportCharacters, importCharacters } from './utils/storage';

function AppContent() {
  const { theme, cycle } = useTheme();
  // prettier-ignore
  const { characters, activeId, loaded, addCharacter, updateCharacter, deleteCharacter, appendCharacters, setActiveId } = useCharacters();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (loaded && !characters.length && location.pathname === '/')
      navigate('/create', { replace: true });
  }, [loaded]);

  const handleExport = () => exportCharacters(characters);
  const handleImport = async (file: File) => {
    const imported = await importCharacters(file, characters);
    appendCharacters(imported);
  };

  return (
    <>
      <Navbar
        theme={theme}
        onClick={cycle}
        onExport={handleExport}
        onImport={handleImport}
      />
      <div className="min-h-screen pt-24 p-4 container-custom">
        <ErrorBoundary>
          <AppRoutes
            theme={theme}
            characters={characters}
            activeId={activeId}
            addCharacter={addCharacter}
            updateCharacter={updateCharacter}
            deleteCharacter={deleteCharacter}
            setActiveId={setActiveId}
          />
        </ErrorBoundary>
        <ScrollToTop theme={theme} />
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
