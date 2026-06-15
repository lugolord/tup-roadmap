import CircularProgress from './CircularProgress'
import { CoursesContext } from '../context/CoursesContext'
import { useContext } from 'react'
import { AcademicCapIcon } from '@heroicons/react/24/solid'

function Sidebar () {
  const { getPassedPercentaje } = useContext(CoursesContext)
  const percentaje = getPassedPercentaje()

  return (
    <aside className='bg-[#111b32] w-full md:w-30/100 lg:w-20/100 flex flex-col justify-between items-center py-5'>
      <div className='flex items-center hover:bg-gray-700 w-full px-5 cursor-pointer'>
        <AcademicCapIcon className='h-6 w-6' />
        <p className='w-full p-2'>Mi carrera</p>
      </div>
      <CircularProgress thickness={'3px'} value={percentaje} />
    </aside>
  )
}

export default Sidebar
