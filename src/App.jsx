import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Content from './components/Content'
import ContactDial from './components/ContactDial'
import { useTour } from './hooks/useTour'

function App() {
  useTour()
  
  return (
    <div className='h-screen bg-[#0c1528]'>
      <Header />
      <div className='flex flex-col sm:flex-row h-90/100'>
        <Sidebar />
        <Content />
      </div>
      <ContactDial />
    </div>
  )
}

export default App
