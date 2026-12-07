import React from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import { Home, Work, Skills, Resources, DeveloperSetup } from './pages/Pages';
import { basicInfo } from './data/content';

const links = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/skills', label: 'Skills' },
  { to: '/resources', label: 'Resources' },
  { to: '/setup', label: 'Developer Setup' },
];

export default function App() {
  return (
    <>
      <NavBar name={basicInfo.name} links={links} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/setup" element={<DeveloperSetup />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <footer>
        © {new Date().getFullYear()} {basicInfo.name}
      </footer>
    </>
  );
}
