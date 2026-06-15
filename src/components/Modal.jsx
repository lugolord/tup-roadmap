import { LockOpenIcon } from '@heroicons/react/24/solid'

function Modal ({ handleUnlock, course }) {
  const handleOpen = () => {
    handleUnlock(course)
    document.getElementById('unlockModal').showModal()
  }

  return (
    <>
      <button onClick={handleOpen} id='unlockBtn'>
        <LockOpenIcon />
      </button>
      <dialog id="unlockModal" className="modal">
        <div className="modal-box bg-[#0c1528]">
          <h3 className="font-bold text-lg uppercase">faltan requisitos</h3>
          <p className="py-4">No cumples con los requisitos para desbloquear esta materia</p>
          <div className="modal-action">
            <form method="dialog">
              {/* if there is a button in form, it will close the modal */}
              <button className="btn">Cerrar</button>
            </form>
          </div>
        </div>
      </dialog>
    </>
  )
}

export default Modal
