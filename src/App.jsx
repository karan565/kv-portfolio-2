import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import {
  About,
  Contact,
  Education,
  Experience,
  Hero,
  Navbar,
  Tech,
  Projects,
} from './components';
import { profile, sections } from './data';

// How each section id from data.js is drawn (component + its background wrapper).
const registry = {
  about: {
    Component: About,
    wrap: (c) => <div className="bg-about bg-cover bg-center bg-no-repeat">{c}</div>,
  },
  tech: {
    Component: Tech,
    wrap: (c) => (
      <div className="bg-tech bg-cover bg-center bg-no-repeat pb-10">{c}</div>
    ),
  },
  projects: { Component: Projects, wrap: (c) => c },
  work: { Component: Experience, wrap: (c) => <TimelineBg>{c}</TimelineBg> },
  education: { Component: Education, wrap: (c) => <TimelineBg>{c}</TimelineBg> },
  contact: {
    Component: Contact,
    wrap: (c) => <div className="relative z-0">{c}</div>,
  },
};

const TimelineBg = ({ children }) => (
  <div
    className="bg-experience bg-cover bg-center bg-no-repeat 
      rounded-tl-[150px] rounded-br-[150px]">
    <div
      className="bg-experienceLight bg-cover bg-center 
      bg-no-repeat rounded-tl-[150px] rounded-br-[130px]">
      {children}
    </div>
  </div>
);

const App = () => {
  useEffect(() => {
    document.title = profile.pageTitle || profile.name;
    if (profile.favicon) {
      let link = document.querySelector("link[rel='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = profile.favicon;
    }
  }, []);

  return (
    <BrowserRouter>
      <div className="relative z-0">
        <div>
          <Navbar />
          <Hero />
        </div>

        {sections.map(({ id }) => {
          const entry = registry[id];
          if (!entry) {
            console.warn(`Unknown section id "${id}" in data.js`);
            return null;
          }
          const { Component, wrap } = entry;
          return <div key={id}>{wrap(<Component />)}</div>;
        })}
      </div>
    </BrowserRouter>
  );
};

export default App;
