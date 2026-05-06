
import './App.css'
import Navbar from './components/NavbarComponent/Navbar'
import Filter from './components/FilterComponent/Filter'
import NewProducts from './components/NewProductsComponent/NewProducts'
import MainProducts from './components/MainProductsComponent/MainProducts'
import AboutUs from './components/AboutUsComponent/AboutUs.jsx'
import Contact from './components/ContactComponent/Contact.jsx'
import Copy from './components/CopyComponent/Copy.jsx'

function App() {
  

  return (
    <>
      <Navbar/>
      <Filter/>
      <NewProducts/>
      <MainProducts/>
      <AboutUs/>
      <Contact/>
      <Copy/>
    </>
  )
}

export default App
