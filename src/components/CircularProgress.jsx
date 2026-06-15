function CircularProgress ({ value, thickness }) {
  return (
    <div id='progress'>
      <div 
        className="radial-progress text-green-400" 
        style={{ "--value": value, "--thickness": thickness }} 
        aria-valuenow={value} role="progressbar"
      >
        {value}%
      </div>
      <p className='text-center mt-3'>progreso</p>
    </div>
  )
}

export default CircularProgress
