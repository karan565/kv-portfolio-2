import React, { useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { SectionWrapper } from '../hoc';
import { styles } from '../styles';
import { github, pineapple, pineappleHover } from '../assets';
import { projects, copy } from '../data';
import { fadeIn, textVariant, staggerContainer } from '../utils/motion';
import ImageViewer from './ImageViewer';

const ProjectCard = ({
  index,
  name,
  description,
  tags = [],
  image,
  images = [],
  repo,
  demo,
  links = [],
  active,
  handleClick,
}) => {
  const [imgIdx, setImgIdx] = useState(0);
  const [viewerIndex, setViewerIndex] = useState(null);
  const [demoHover, setDemoHover] = useState(false);
  const [broken, setBroken] = useState({});
  const cardRef = useRef(null);
  const [cardSize, setCardSize] = useState({ width: 0, height: 0 });

  // all images from data.js (`images` list and/or single `image`), skipping broken paths
  const gallery = [].concat(images || [], image || []).filter(Boolean);
  const usable = gallery.filter((src) => !broken[src]);
  const cover = usable[Math.min(imgIdx, usable.length - 1)];
  const isActive = active === index;
  const rotateCollapsedCover = !isActive && Boolean(cover);

  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!rotateCollapsedCover || !card) return undefined;

    const updateSize = () => {
      const { width, height } = card.getBoundingClientRect();
      setCardSize((current) =>
        current.width === width && current.height === height
          ? current
          : { width, height },
      );
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(card);
    return () => observer.disconnect();
  }, [rotateCollapsedCover]);

  return (
    <motion.div
      ref={cardRef}
      variants={fadeIn('right', 'spring', index * 0.5, 0.75)}
      className={`relative ${isActive ? 'lg:flex-[3.5] flex-[10]' : 'lg:flex-[0.5] flex-[2]'
        } flex items-center justify-center min-w-[170px]
      h-[420px] cursor-pointer card-shadow`}
      onClick={() => handleClick(index)}>
      <div
        className="absolute top-0 left-0 z-10 bg-jetLight 
      h-full w-full opacity-[0.9] rounded-[24px] pointer-events-none"></div>

      {cover ? (
        <img
          src={cover}
          alt={name}
          className={`absolute object-cover rounded-[24px] ${rotateCollapsedCover
              ? 'left-1/2 top-1/2 max-w-none'
              : 'w-full h-full'
            } ${isActive ? 'cursor-zoom-in' : ''}`}
          style={
            rotateCollapsedCover && cardSize.width > 0 && cardSize.height > 0
              ? {
                width: cardSize.height,
                height: cardSize.width,
                transform: 'translate(-50%, -50%) rotate(-90deg)',
              }
              : undefined
          }
          onClick={(event) => {
            if (isActive) {
              event.stopPropagation();
              setViewerIndex(imgIdx);
            }
          }}
          onError={() => setBroken((b) => ({ ...b, [cover]: true }))}
        />
      ) : (
        <div className="absolute w-full h-full rounded-[24px] bg-gradient-to-br from-jet to-night" />
      )}

      {viewerIndex !== null && usable.length > 0 && (
        <ImageViewer
          images={usable}
          initialIndex={Math.min(viewerIndex, usable.length - 1)}
          onClose={() => setViewerIndex(null)}
        />
      )}

      {!isActive ? (
        <div className="flex items-center justify-start pr-[4.5rem]">
          <h3
            className="font-semibold font-inter w-[200px] h-[30px] 
        whitespace-nowrap text-center sm:text-[20px] text-[16px] text-timberWolf font-semibold tracking-normal
        absolute left-1/2 -translate-x-1/2 z-0
        lg:left-auto lg:translate-x-0 lg:text-left
        lg:bottom-[7rem] lg:rotate-[-90deg] lg:origin-[0,0]
        leading-none z-20">
            {name}
          </h3>
        </div>
      ) : (
        <>
          {/* thumbnails — only when a project has more than one image */}
          {usable.length > 1 && (
            <div className="absolute top-4 left-4 right-4 z-30 flex gap-2 overflow-x-auto overscroll-x-contain">
              {usable.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`${name} ${i + 1}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setImgIdx(i);
                  }}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    setViewerIndex(i);
                  }}
                  className={`w-12 h-12 shrink-0 object-cover rounded-lg cursor-pointer border-2 ${i === imgIdx ? 'border-timberWolf' : 'border-transparent opacity-70'
                    }`}
                />
              ))}
            </div>
          )}

          <div
            className="absolute bottom-0 max-h-[70%] overflow-y-auto overscroll-contain p-8 justify-start w-full
            flex-col bg-[rgba(122,122,122,0.5)] rounded-b-[24px] z-20
            md:max-h-none md:overflow-visible">
            {repo && (
              <div className="absolute inset-0 flex justify-end m-3 pointer-events-none">
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(repo, '_blank');
                  }}
                  className="bg-night sm:w-11 sm:h-11 w-10 h-10 rounded-full 
                  flex justify-center items-center cursor-pointer pointer-events-auto
                  sm:opacity-[0.9] opacity-[0.8]">
                  <img
                    src={github}
                    alt="source code"
                    className="w-4/5 h-4/5 object-contain"
                  />
                </div>
              </div>
            )}

            <h2
              className="font-semibold sm:text-[26px] text-[22px] 
              text-timberWolf font-inter sm:mt-0 -mt-[1rem]">
              {name}
            </h2>
            <p
              className="text-silver sm:text-[14px] text-[12px] 
              max-w-3xl sm:leading-[24px] leading-[18px]
              font-inter tracking-normal">
              {description}
            </p>

            {tags.length > 0 && (
              <p className="mt-2 flex flex-wrap gap-x-3 text-french sm:text-[13px] text-[11px] font-inter">
                {tags.map((t) => (
                  <span key={t}>#{t}</span>
                ))}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3">
              {demo && (
                <button
                  className="live-demo flex justify-between 
                  sm:text-[14px] text-[13px] text-timberWolf 
                  font-semibold font-inter items-center py-5 pl-2 pr-3 
                  whitespace-nowrap gap-1 sm:w-[138px] sm:h-[50px] 
                  w-[125px] h-[46px] rounded-[10px] glassmorphism 
                  sm:mt-[22px] mt-[16px] hover:bg-battleGray 
                  hover:text-eerieBlack transition duration-[0.2s] 
                  ease-in-out"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(demo, '_blank');
                  }}
                  onMouseOver={() => setDemoHover(true)}
                  onMouseOut={() => setDemoHover(false)}>
                  <img
                    src={demoHover ? pineappleHover : pineapple}
                    alt="live demo"
                    className="sm:w-[34px] sm:h-[34px] 
                    w-[30px] h-[30px] object-contain"
                  />
                  Live demo
                </button>
              )}

              {links.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="live-demo glassmorphism sm:mt-[22px] mt-[16px] 
                  px-4 h-[40px] flex items-center rounded-[10px] 
                  text-timberWolf font-semibold font-inter sm:text-[14px] 
                  text-[14px] hover:bg-battleGray 
                  hover:text-eerieBlack transition duration-[0.2s]">
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
};

const Projects = () => {
  const [active, setActive] = useState(0);

  return (
    <div className="-mt-[6rem]">
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} `}>{copy.projects.subTitle}</p>
        <h2 className={`${styles.sectionHeadTextLight}`}>{copy.projects.title}</h2>
      </motion.div>

      <div className="w-full flex">
        <motion.p
          variants={fadeIn('', '', 0.1, 1)}
          className="mt-4 text-taupe sm:text-[17px] text-[15px] max-w-3xl leading-[28px]">
          {copy.projects.text}
        </motion.p>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className={`${styles.innerWidth} mx-auto flex flex-col`}>
        <div className="mt-[50px] flex lg:flex-row flex-col min-h-[70vh] gap-5">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              index={index}
              {...project}
              active={active}
              handleClick={setActive}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Projects, 'projects');
