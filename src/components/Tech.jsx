import { motion } from 'framer-motion';
import { BallCanvas } from './canvas';
import { SectionWrapper } from '../hoc';
import { technologies, skills, copy } from '../data';
import { styles } from '../styles';
import { textVariant } from '../utils/motion';

const Tech = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubTextLight}>{copy.tech.subTitle}</p>
        <h2 className={styles.sectionHeadTextLight}>{copy.tech.title}</h2>
      </motion.div>

      <div className="flex flex-wrap justify-center gap-10 mt-14">
        {technologies.map((technology) => (
          <div className="w-28 h-28" key={technology.name}>
            <BallCanvas icon={technology.icon} name={technology.name} />
          </div>
        ))}
      </div>

      {skills.length > 0 && (
        <div className="mt-20 grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {skills.map((group) => (
            <div key={group.title}>
              <h3 className="text-timberWolf font-semibold font-inter text-[16px] tracking-wide mb-4">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-silver text-[14px] font-inter px-3 py-1 
                    rounded-md border border-jetGray bg-jet">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default SectionWrapper(Tech, 'tech');
