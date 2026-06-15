import { CheckCircleIcon, EyeIcon } from '@heroicons/react/24/solid'
import Modal from './Modal'

function ClassCard ({ course, handlePassed, handleTaken, handleUnlock }) {
  return (
    <div className={`${course.status === 'bloqueado' ? 'opacity-50 cursor-not-allowed' : ''}`}>
      <div className={`p-5 border border-blue-950 ${course.status === 'cursada' && 'border-blue-400'} ${course.status === 'aprobada' && 'border-green-400'} rounded-md bg-[#141e31] flex justify-between mb-5`}>
        <div>
          <p 
            className={`w-fit bg-gray-800 py-1 px-2 text-blue-400 ${course.status === 'bloqueado' && 'text-gray-500'} ${course.status === 'aprobada' && 'text-green-400'} rounded mb-5 uppercase text-xs font-medium`}
          >
            {course.status}
          </p>
          <p className='uppercase mb-3 font-medium text-2xl'>{course.name}</p>
          <p className='mb-1' id='passed'>aprobadas: {course.passedRequirements.map(el => el.name).join(', ') || 'ninguna'}</p>
          <p id='taken'>cursadas: {course.takenRequirements.map(el => el.name ).join(', ') || 'ninguna'}</p>
        </div>
        <div className='flex flex-col gap-2'>
          <button 
            className={`${course.status === 'bloqueado' ? 'cursor-not-allowed' : 'cursor-pointer'}`} 
            onClick={handlePassed}
            id='passedBtn'
          >
            <CheckCircleIcon 
              className={`h-6 w-6 hover:text-white ${course.status === 'aprobada' ? 'text-green-400' : 'text-gray-400'}`} 
            />
          </button>
          
          <button 
            className={`${course.status === 'bloqueado' ? 'cursor-not-allowed' : 'cursor-pointer'}`}
            onClick={handleTaken}
            id='takenBtn'
          >
            <EyeIcon className={`h-6 w-6 hover:text-white ${course.status === 'cursada' ? 'text-white' : 'text-gray-400'}`} />
          </button>

          {course.status === 'bloqueado' ? 
            <Modal handleUnlock={handleUnlock} course={course} /> : ''
          }
        </div>
      </div>
    </div>
  )
}

export default ClassCard
