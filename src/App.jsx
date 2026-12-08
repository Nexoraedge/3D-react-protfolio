import React, { useEffect, useState } from 'react'
import './index.css'
import Hero from './pages/Hero'
import About from './pages/About'
import Projects from './pages/Projects'
import Clients from './pages/Clients'
import Contact from './pages/Contact'
import Footer from './pages/Footer'
import Experience from './pages/Experience'
import Rescue from './pages/Rescue'
import Agency from './pages/Agency'

const normalizePath = (pathname) => pathname.replace(/\/+$/, '') || '/';

const App = () => {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (to) => {
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
      setPathname(to);
      window.scrollTo(0, 0);
    }
  };

  const currentPath = normalizePath(pathname);

  if (currentPath === '/rescue') {
    return <Rescue onNavigate={navigate} />;
  }

  if (currentPath === '/agency' || currentPath === '/white-label') {
    return <Agency onNavigate={navigate} />;
  }

  return (
    <div className='bg-black  text-white w-full min-h-screen '>
      
      <Hero />
      <About />
      <Projects />
      <Clients />
       <Experience />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
