import React from 'react'
import Tilt from 'react-parallax-tilt'
import { motion } from 'framer-motion'
import { styles} from '../styles'
import { github } from '../assets'
import { SectionWrapper } from '../hoc'
import { projects } from '../constants'
import { fadeIn, textVariant } from '../utils/motion'


const ProjectCard = ({ index, name, description, tags, image, source_code_link, live_link}) => {

  return (
    <motion.div className='purple-indigo-gradient' variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
      <Tilt tiltReverse options={{max: 45, scale: 1, speed: 450}} className='bg-tertiary p-5 rounded-2xl sm:w-[550px] w-full'>
        <div className='relative w-full h-[230px]'>
          <img src={image} alt={name} className='w-full h-full object-contain rounded-2xl'/>
          <div className='absolute inset-0 flex justify-end m-3 card-img_hover'>
            <div className='black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer' onClick={()=> window.open(source_code_link, "_blank")}>
              <img src={github} alt="github" className='w-1/2 h-1/2 object-contain'></img>
            </div>
          </div>
        </div>

        <div className='mt-5'>
          <h3 className='text-white font-bold text-[24px]'>{name}</h3>
          <p className='mt-2 text-secondary text-[14px]'>{description}</p>
        </div>

        {live_link && (
          <a
            href={live_link}
            target='_blank'
            rel='noopener noreferrer'
            className='mt-4 inline-flex items-center gap-2 rounded-full border border-[#915eff] bg-[#915eff]/15 px-4 py-2 text-[14px] font-semibold text-white transition-all duration-300 hover:bg-[#915eff] hover:shadow-[0_0_20px_rgba(145,94,255,0.45)]'
          >
            View live demo
            <svg viewBox='0 0 24 24' className='w-4 h-4' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
              <path d='M14 3h7v7' /><path d='M10 14 21 3' /><path d='M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5' />
            </svg>
          </a>
        )}

        <div className='mt-4 flex flex-wrap gap-2'>
          {tags.map((tag, index) => (
            <p key={tag.name} className={`text=[14px] ${tag.color}`}>
              #{tag.name}
            </p>
          ))}
        </div>
      </Tilt>
    </motion.div>
  )

}


const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}> 
        <p className={styles.sectionSubText}>My Work</p>
        <h2 className={styles.sectionHeadText}>Projects.</h2>
      </motion.div>

      <div className='w-full flex'>
        <motion.p variants={fadeIn("", "", 0.1, 1)} className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]">
          I have worked on a vast number of projects, ranging from web applications to desktop applications. Some of the best projects I have worked on have been listed below.
        </motion.p>
      </div>

      <div className='mt-20 flex flex-wrap gap-7'>
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}

      </div>
    
    
    </>
  )
}

export default SectionWrapper (Works, "")