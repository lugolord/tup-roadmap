import { CoursesContext } from '../context/CoursesContext'
import { useContext } from 'react'
import { ArrowPathIcon, UserIcon } from '@heroicons/react/24/solid'

function Header () {
  const { resetProgress } = useContext(CoursesContext)

  return (
    <header className='h-10/100 border-b border-b-gray-800 flex items-center px-5 justify-between'>
      <h1 className='text-white text-2xl uppercase'>tup roadmap</h1>
      <div className='flex items-center'>
        <button 
          className='rounded-full p-3 bg-white mr-3 cursor-pointer' 
          onClick={() => resetProgress()}
          id='resetBtn'
        >
          <ArrowPathIcon color='black' className='h-4 w-4' />
        </button>
        <div className="avatar avatar-placeholder">
          <div className="bg-gray-500 text-neutral-content w-10 rounded-full">
            <UserIcon className='size-4' />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
