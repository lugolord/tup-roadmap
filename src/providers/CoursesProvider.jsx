import { CoursesContext } from '../context/CoursesContext'
import { courses as initial } from '../data/courses'
import { useEffect, useState } from 'react'

function CoursesProvider ({ children }) {
  const savedData = JSON.parse(
    localStorage.getItem('academic-tracker')
  )

  const [courses, setCourses] = useState(
    savedData?.courses ?? initial
  )

  const [passed, setPassed] = useState(
    savedData?.passed ?? []
  )

  const [taken, setTaken] = useState(
    savedData?.taken ?? []
  )

  useEffect(() => {
    localStorage.setItem(
      'academic-tracker',
      JSON.stringify({
        courses,
        passed,
        taken
      })
    )
  }, [courses, passed, taken])

  const getPassedPercentaje = () =>
    Math.round((passed.length / 18) * 100)

  const changeCourseStatus = (courseId, newStatus) => {
    setCourses(prev =>
      prev.map(course =>
        course.id === courseId
          ? { ...course, status: newStatus }
          : course
      )
    )
  }

  const addToPassed = (course) => {
    if (course.status === 'bloqueado') return

    changeCourseStatus(course.id, 'aprobada')

    setPassed(prev => {
      const exists = prev.some(
        item => item.id === course.id
      )

      if (exists) return prev

      return [...prev, course]
    })

    setTaken(prev => {
      const exists = prev.some(
        item => item.id === course.id
      )

      if (exists) return prev

      return [...prev, course]
    })
  }

  const addToTaken = (course) => {
    if (course.status === 'bloqueado') return

    changeCourseStatus(course.id, 'cursada')

    setTaken(prev => {
      const exists = prev.some(
        item => item.id === course.id
      )

      if (exists) return prev

      return [...prev, course]
    })

    setPassed(prev =>
      prev.filter(item => item.id !== course.id)
    )
  }

  const unlockCourse = (course) => {
    const hasTakenRequirements =
      course.takenRequirements.every(
        requirement =>
          taken.some(
            takenCourse =>
              takenCourse.id === requirement.id
          )
      )

    const hasPassedRequirements =
      course.passedRequirements.every(
        requirement =>
          passed.some(
            passedCourse =>
              passedCourse.id === requirement.id
          )
      )

    if (
      !hasTakenRequirements ||
      !hasPassedRequirements
    ) {
      return 'No cumples con los requisitos para desbloquear esta materia'
    }

    setCourses(prev =>
      prev.map(item =>
        item.id === course.id
          ? { ...item, status: 'disponible' }
          : item
      )
    )
  }

  const resetProgress = () => {
    localStorage.removeItem('academic-tracker')

    setCourses(initial)
    setPassed([])
    setTaken([])
  }

  const value = {
    courses,
    passed,
    taken,
    getPassedPercentaje,
    addToPassed,
    addToTaken,
    unlockCourse,
    resetProgress
  }

  return (
    <CoursesContext.Provider value={value}>
      {children}
    </CoursesContext.Provider>
  )
}

export default CoursesProvider
