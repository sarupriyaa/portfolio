import { BrowserRouter , Routes, Route } from 'react-router-dom'
import './App.css'
import NavBar from './Components/NavBar'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Footer from './pages/Footer'
import Card from './Components/Card'
import Projects from './pages/Projects'
import Skills from './pages/Skills'
import { FaArrowRight } from "react-icons/fa6";


function App() {
  return (
    <>
     
     <BrowserRouter>
     <NavBar/>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/projects' element={<Projects/>} /> 
      <Route path='/skills' element={<Skills/>}/>
      <Route path='/contact' element={<Contact/>}/>
     </Routes> 
           <Footer/>
      </BrowserRouter>
       {/* <NavBar/>
      <Home/>
      <About/>
      <Projects/>
      <div className='app-container'>
      <Card  title="Project1" 
      describe="Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero, ad."
      image="https://astro-fe-portfolio.netlify.app/_astro/project.d2edbfe1_ZuohRd.png"
      react="#react" css="#css"/>
      <Card  title="Project2" 
      describe="Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero, ad."
      image="https://astro-fe-portfolio.netlify.app/_astro/project.d2edbfe1_ZuohRd.png"
      react="#react" css="#css"/>
      <Card  title="Project3" 
      describe="Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero, ad."
      image="https://astro-fe-portfolio.netlify.app/_astro/project.d2edbfe1_ZuohRd.png"
      react="#react" css="#css"/>
      </div>
      <p className='view'>View full private projects archive<FaArrowRight className='arrow'/></p>
           <Contact/>
          <Footer/> */}
 
    </> 
  )
}

export default App
