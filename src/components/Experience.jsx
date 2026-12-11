import {
  VerticalTimeline,
  VerticalTimelineElement,
} from 'react-vertical-timeline-component';
import { motion } from 'framer-motion';
import { useState } from 'react';
import 'react-vertical-timeline-component/style.min.css';
import { styles } from '../styles';
import { experiences, profile, copy } from '../data';
import { SectionWrapper } from '../hoc';
import { download, downloadHover, resume } from '../assets';
import { textVariant } from '../utils/motion';
import TimelineIcon from './TimelineIcon';

const contentStyle = {
  background: '#eaeaec',
  color: '#292929',
  boxShadow:
    'rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px',
};

const ExperienceCard = ({ experience }) => (
  <VerticalTimelineElement
    contentStyle={contentStyle}
    contentArrowStyle={{
      borderRight: '7px solid  #232631',
    }}
    date={
      <div>
        <h3 className="text-dim text-[14px] font-medium font-inter">
          {experience.date}
        </h3>
      </div>
    }
    iconStyle={{ background: experience.iconBg || '#333333' }}
    icon={<TimelineIcon src={experience.icon} label={experience.company_name} />}>
    <div>
      <h3 className="text-jetLight text-[19px] font-semibold font-inter tracking-tight">
        {experience.title}
      </h3>
      <p
        className="text-dim text-[16px] font-medium font-inter tracking-normal"
        style={{ margin: 0 }}>
        {experience.company_name}
      </p>
      {experience.location && (
        <p className="text-dim text-[14px] font-inter mt-1" style={{ margin: 0 }}>
          {experience.location}
        </p>
      )}

      {experience.tech && experience.tech.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {experience.tech.map((t) => (
            <span
              key={t}
              className="text-[12px] font-inter text-jetLight px-2 py-[2px] 
              rounded border border-french bg-platinumLight">
              {t}
            </span>
          ))}
        </div>
      )}

      {experience.points && experience.points.length > 0 && (
        <ul className="mt-4 list-none flex flex-col gap-2">
          {experience.points.map((point, i) => {
            const p = typeof point === 'string' ? { text: point } : point;
            return (
              <li
                key={i}
                className="text-onyx text-[14px] leading-[22px] font-inter pl-4 relative"
                style={{ padding: '0 0 0 16px' }}>
                <span className="absolute left-0 text-taupe">→</span>
                {p.text}
                {(p.links || []).map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-2 text-eerieBlack font-semibold underline underline-offset-2">
                    {l.label}
                  </a>
                ))}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  </VerticalTimelineElement>
);

const ResumeCard = () => {
  const [hover, setHover] = useState(false);
  return (
    <VerticalTimelineElement
      contentStyle={{
        ...contentStyle,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
      contentArrowStyle={{
        borderRight: '7px solid  #232631',
      }}
      iconStyle={{ background: '#333333' }}
      icon={
        <div className="flex justify-center items-center w-full h-full">
          <img
            src={resume}
            alt="resume"
            className="w-[45%] h-[45%] object-contain"
          />
        </div>
      }>
      <button
        className="live-demo flex justify-between 
        sm:text-[15px] text-[13px] text-timberWolf 
        font-semibold font-inter items-center py-5 pl-3 pr-3 
        whitespace-nowrap gap-1 sm:w-[148px] sm:h-[58px] 
        w-[125px] h-[46px] rounded-[10px] bg-jetLight 
        sm:mt-[22px] mt-[16px] hover:bg-battleGray 
        hover:text-eerieBlack transition duration-[0.2s] 
        ease-in-out"
        onClick={() => window.open(profile.resumeUrl, '_blank')}
        onMouseOver={() => setHover(true)}
        onMouseOut={() => setHover(false)}>
        {copy.resumeButton}
        <img
          src={hover ? downloadHover : download}
          alt="download"
          className="sm:w-[26px] sm:h-[26px] 
          w-[23px] h-[23px] object-contain"
        />
      </button>
    </VerticalTimelineElement>
  );
};

const Experience = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} sm:pl-16 pl-[2rem]`}>
          {copy.work.subTitle}
        </p>
        <h2 className={`${styles.sectionHeadText} sm:pl-16 pl-[2rem]`}>
          {copy.work.title}
        </h2>
      </motion.div>

      <div className="mt-20 flex flex-col">
        <VerticalTimeline className="vertical-timeline-custom-line">
          {experiences.map((experience, index) => (
            <ExperienceCard key={index} experience={experience} />
          ))}
          {profile.resumeUrl && <ResumeCard />}
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, 'work', 0.1);
