import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.min.css';

import Navigation from '@header/navigation';
import Footer from '@footer/footer';
import Home from '@/pages/home';
import AlbumPage from '@/pages/albumPage';
import NotFound from '@/pages/notFound';
import Scrollbar from '@/components/scrollbar/scrollbar';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

// Clean URLs (/album/<id>). Static hosts can serve them because the build writes a copy of
// index.html for every album (see webpack.config.js), plus a 404.html for anything else.
const App = () => {
  return <BrowserRouter>
    <ScrollToTop/>
    <Scrollbar/>
    <Navigation/>
    <main>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/album/:id" element={<AlbumPage/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </main>
    <Footer/>
  </BrowserRouter>
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
