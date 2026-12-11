import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.min.css';

import Navigation from '@header/navigation';
import Footer from '@footer/footer';
import Home from '@/pages/home';
import AlbumPage from '@/pages/albumPage';
import Scrollbar from '@/components/scrollbar/scrollbar';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

// HashRouter keeps album links working on static hosting (GitHub Pages) without server rewrites.
const App = () => {
  return <HashRouter>
    <ScrollToTop/>
    <Scrollbar/>
    <Navigation/>
    <main>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/album/:id" element={<AlbumPage/>}/>
        <Route path="*" element={<Home/>}/>
      </Routes>
    </main>
    <Footer/>
  </HashRouter>
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
