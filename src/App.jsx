import React from 'react'
import Navbar from './Components/Navbar'
import About from './Components/About'
import Hero from './Components/Hero'
import Service from './Components/Service'
import Projects from './Components/Projects'
import Contact from './Components/Contact'


const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <About/>
      <Service/>
      <Projects/>
      <Contact/>
    </div>
  )
}

export default App
