import React, { createRef, useMemo, useRef } from 'react'
import { BallCanvas } from './canvas'
import { SectionWrapper } from '../hoc'
import { technologies } from '../constants'


const Tech = () => {
  const containerRef = useRef(null)
  const refs = useMemo(() => technologies.map(() => createRef()), [])

  return (
    <div ref={containerRef}>
      <div className='flex flex-row flex-wrap justify-center gap-10'>
        {technologies.map((tech, index) => (
          <div
            className='w-28 h-28 cursor-grab active:cursor-grabbing select-none'
            key={tech.name}
            ref={refs[index]}
            title={tech.name}
          />
        ))}
      </div>

      {/* One shared 3D canvas draws a ball into each box above */}
      <BallCanvas
        icons={technologies.map(tech => tech.icon)}
        refs={refs}
        containerRef={containerRef}
      />
    </div>
  )
}

export default SectionWrapper (Tech, "")
