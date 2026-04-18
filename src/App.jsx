import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Cards from './components/Cards'
import Benefits from './components/Benefits'
import Features from './components/Features'
import Empower from './components/Empower'
import Last from './components/Last'
import Footer from './components/Footer'


export default function App()
{
  return (
    <div className='bg-white/90  mx-auto  max-w-full h-screen '>
      <Navbar/>
      <Hero/>
      <Cards/>
      <Benefits/>
      <Features/>
      <Empower/>
      <Last/>
      <Footer/>
    </div>
  )
}

