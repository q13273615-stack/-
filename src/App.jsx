import { HashRouter as BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import MusicPlayer from './components/MusicPlayer';
import Home from './pages/Home';
import Manual from './pages/Manual';
import Characters from './pages/Characters';
import Script from './pages/Script';
import Evidence from './pages/Evidence';
import Discussion from './pages/Discussion';
import Truth from './pages/Truth';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/manual" element={<Manual />} />
        <Route path="/characters" element={<Characters />} />
        <Route path="/script/:id" element={<Script />} />
        <Route path="/evidence" element={<Evidence />} />
        <Route path="/discussion" element={<Discussion />} />
        <Route path="/truth" element={<Truth />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <AnimatedRoutes />
      <MusicPlayer />
      <Toaster
        position="bottom-left"
        toastOptions={{
          style: {
            background: '#2a2018',
            color: '#e8d5b0',
            border: '1px solid #3a2e22',
            borderRadius: '12px',
            fontFamily: '"Noto Sans TC", sans-serif',
            fontSize: '14px',
          },
          success: {
            iconTheme: { primary: '#c39070', secondary: '#1a1510' },
          },
          error: {
            iconTheme: { primary: '#e06060', secondary: '#1a1510' },
          },
        }}
      />
    </BrowserRouter>
  );
}
