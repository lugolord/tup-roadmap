import { useContext } from 'react'
import { CoursesContext } from '../context/CoursesContext'
import ClassCard from './ClassCard'

function Content () {
  const { courses, addToPassed, addToTaken, unlockCourse } = useContext(CoursesContext)

  return (
    <main className='w-full overflow-y-scroll' id='mainContent'>
      <div className='p-5'>
        <h2 className='text-2xl font-medium'>Tecnicatura Universitaria en Programacion Path</h2>
        <p className='text-gray-400'>Navega por tu ruta academica</p>
      </div>
      <div className='mt-5 px-2 md:px-15 lg:px-30'>
        {courses.map(course => (
          <ClassCard
            course={course} 
            key={course.id} 
            handlePassed={() => addToPassed(course)}
            handleTaken={() => addToTaken(course)}
            handleUnlock={unlockCourse}
          />
        ))}
      </div>
    </main>
  )
}

export default Content
