import { useEffect, useRef, useState } from 'react';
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
import {
  education,
  experiences,
  profile,
  projects,
  sections,
  services,
  technologies,
} from './data';
import * as assets from './assets';
import { WanderingEyes } from './components/wandering-eyes';

const imageSources = [
  ...Object.values(assets),
  profile.logo,
  profile.hero.image,
  ...services.map(({ icon }) => icon),
  ...technologies.map(({ icon }) => icon),
  ...projects.flatMap(({ image, images = [] }) => [image, ...images]),
  ...experiences.map(({ icon }) => icon),
  ...education.map(({ icon }) => icon),
].filter(Boolean);

const preloadImage = (src) =>
  new Promise((resolve) => {
    const image = new Image();
    let settled = false;

    const finish = (loaded) => {
      if (settled) return;
      settled = true;
      resolve({ src, loaded });
    };

    image.onload = () => finish(true);
    image.onerror = () => finish(false);
    image.src = src;

    if (image.complete) finish(image.naturalWidth > 0);
  });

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
  const [loadedImages, setLoadedImages] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const pageRef = useRef(null);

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

  useEffect(() => {
    let cancelled = false;
    const failedImages = [];

    Promise.all(
      imageSources.map((src) =>
        preloadImage(src).then((result) => {
          if (cancelled) return;
          if (!result.loaded) failedImages.push(result.src);
          setLoadedImages((count) => count + 1);
        }),
      ),
    ).then(() => {
      if (cancelled) return;
      if (failedImages.length > 0) {
        console.error('Failed to preload portfolio images:', failedImages);
      }
      setIsReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (pageRef.current) pageRef.current.inert = !isReady;

    const previousOverflow = document.body.style.overflow;
    if (!isReady) document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isReady]);

  const loadingPercent = Math.round((loadedImages / imageSources.length) * 100);

  return (
    <BrowserRouter>
      <div
        ref={pageRef}
        aria-busy={!isReady}
        aria-hidden={!isReady}
        className={`relative z-0 transition-[filter] duration-300 ${isReady ? '' : 'pointer-events-none select-none blur-sm'
          }`}>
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
      {!isReady && (
        <div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black/70 text-white backdrop-blur-md"
          role="status"
          aria-live="polite">
          <WanderingEyes
            className="h-12 w-[108px]"
            style={{ '--duration': '2.5s' }}
          />
          <p className="mt-5 text-center font-inter text-lg font-semibold text-white">
            Putting the pieces in place...
          </p>
          <p className="mt-1 font-inter text-sm text-white/75">
            {loadingPercent}%
          </p>
        </div>
      )}
    </BrowserRouter>
  );
};

export default App;
