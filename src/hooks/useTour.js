import { useEffect } from 'react'
import { driver } from 'driver.js'

export function useTour() {
  useEffect(() => {
    const alreadySeen = localStorage.getItem('tour-completed')

    if (alreadySeen) return

    const driverObj = driver({
      showProgress: true,
      onDestroyed: () => {
        localStorage.setItem('tour-completed', 'true')
      },
      steps: [
        { popover: { title: 'Bienvenido', description: 'Te dare un pequeño tour para que entiendas como usar la app 😄' } },
        {element: '#mainContent', popover: { title: 'Materias', description: 'Aca podras ver todas tus materias y marcarlas como aprobadas o cursadas.' }},
        {element: '#passed', popover: {title: 'Materias aprobadas', description: 'Aca puedes ver las materias que necesitas tener aprobadas para poder cursar esta materia'}},
        {element: '#taken', popover: {title: 'Materias cursadas', description: 'Aca puedes ver las materias que debes tener cursadas para poder cursar la materia'}},
        {element: '#passedBtn', popover: {title: 'Aprobar materia', description: 'Haciendo click aca marcas la materia como APROBADA'}},
        {element: '#takenBtn', popover: {title: 'Materia cursada', description: 'Haciendo click aca marcas la materia como CURSADA'}},
        {element: '#unlockBtn', popover: {title: 'Desbloquear materia', description: 'Haciendo click aca desbloqueas la materia. Primero debes cumplir con todos sus requisitos o no te dejara.'}},
        {element: '#progress', popover: {title: 'Progreso', description: 'Aca puedes ver tu progreso en la carrera. No te desesperes! Poco a poco 😉'}},
        {element: '#resetBtn', popover: {title: 'Resetear progreso', description: 'Aca puedes resetear tu progreso en caso de que lo necesites.'}},
        {popover: {title: 'Datos', description: 'Los datos de tu progreso se guardan de manera local en tu navegador, por lo que si abres la app en otro navegador o dispositivo no tendras tus datos. Quizas en proximas versiones 🤓'}},
        {popover: {title: 'Gracias', description: 'Espero que esta app te sea de utilidad, la hice con mucho cariño para todos nosotros. Si te parece util, considera dejarle una estrellita ⭐ en github o dejarme una recomendacion en LinkedIn (o ambas 😁). Exito en tu camino! 💪'}},
      ]
    })

    driverObj.drive()
  }, [])
}