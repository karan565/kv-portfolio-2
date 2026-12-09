import {
  VerticalTimeline,
  VerticalTimelineElement,
} from 'react-vertical-timeline-component';
import { motion } from 'framer-motion';
import 'react-vertical-timeline-component/style.min.css';
import { styles } from '../styles';
import { education, copy } from '../data';
import { SectionWrapper } from '../hoc';
import { textVariant } from '../utils/motion';
import TimelineIcon from './TimelineIcon';

const EducationCard = ({ item }) => (
  <VerticalTimelineElement
    contentStyle={{
      background: '#eaeaec',
      color: '#292929',
      boxShadow:
        'rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px',
    }}
    contentArrowStyle={{
      borderRight: '7px solid  #232631',
    }}
    date={
      <div>
        <h3 className="text-dim text-[14px] font-medium font-inter">
          {item.date}
        </h3>
      </div>
    }
    iconStyle={{ background: item.iconBg || '#333333' }}
    icon={<TimelineIcon src={item.icon} label={item.institute} />}>
    <div>
      <h3 className="text-jetLight text-[18px] font-semibold font-inter tracking-tight">
        {item.title}
      </h3>
      <p
        className="text-dim text-[16px] font-medium font-inter tracking-normal"
        style={{ margin: 0 }}>
        {item.institute}
      </p>
      {item.location && (
        <p className="text-dim text-[14px] font-inter mt-1" style={{ margin: 0 }}>
          {item.location}
        </p>
      )}
      {item.note && (
        <p className="text-onyx text-[14px] font-inter mt-2" style={{ margin: '8px 0 0' }}>
          {item.note}
        </p>
      )}
    </div>
  </VerticalTimelineElement>
);

const Education = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} sm:pl-16 pl-[2rem]`}>
          {copy.education.subTitle}
        </p>
        <h2 className={`${styles.sectionHeadText} sm:pl-16 pl-[2rem]`}>
          {copy.education.title}
        </h2>
      </motion.div>

      <div className="mt-20 flex flex-col">
        <VerticalTimeline className="vertical-timeline-custom-line">
          {education.map((item, index) => (
            <EducationCard key={index} item={item} />
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Education, 'education');
