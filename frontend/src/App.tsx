import { BrowserRouter, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary';
import AppRoutes from './components/AppRoutes';
import useTheme from './hooks/useTheme';
import useCharacters from './hooks/useCharacters';

function AppContent() {
  const { theme, cycle } = useTheme();
  const {
    characters,
    activeId,
    loaded,
    addCharacter,
    updateCharacter,
    deleteCharacter,
    setActiveId,
    exportAll,
    importFile,
  } = useCharacters();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (loaded && !characters.length && location.pathname === '/')
      navigate('/create', { replace: true });
  }, [loaded]);

  return (
    <>
      <Navbar
        theme={theme}
        onClick={cycle}
        onExport={exportAll}
        onImport={importFile}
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
      <ToastContainer />
    </BrowserRouter>
  );
}
