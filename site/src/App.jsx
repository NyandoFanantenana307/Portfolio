import { Route, Routes } from 'react-router-dom'
import Navbar from './componets/Navbar'
import Accueil from './pages/Accueil'
import Apropos from './pages/Apropos'
import Contact from './pages/Contact'
export default function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Accueil/>} />
        <Route path='/apropos' element={<Apropos/>} />
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
    </div>
  )
}