import React ,{ useState } from 'react'
import logo from '../imgages/logo.jpeg'


 export default function Navbar()
{
  const[open, setOpen] =useState(false);
  return (
    <>
    <nav className='bg-white/30 backdrop-blur-2xl mt-5  w-full '>
      <div className='max-w-6xl mx-auto  flex flex-row items-center px-6 py-2 justify-between'>
        <div className=' flex items-center justify-start gap-x-1 md:gap-x-3'>
        <img src={logo} alt='logo'
        className=' w-7 sm:w-8 md:w-10 '/>
        <p className='text-sm sm:text-base md:text-xl font-semibold'>Prodmast</p>
      </div>
      <div className='hidden  md:flex mx-auto'>
        <ul className='list-none flex space-x-10 text-lg  '>
          <li className='cursor-pointer'>Home</li>
          <li className='cursor-pointer'>Contact</li>
          <li className='cursor-pointer'>Services</li>
          <li className='cursor-pointer'>About</li>
          
        </ul>
      </div>
      <div className='hidden md:block   '>
        <button type='button'
          className='cursor-pointer text-white bg-[#213C51] px-7 py-3  rounded-3xl font-sans font-semibold '>Sign Up</button>
      </div>
      <div>
        <button 
            className='md:hidden flex flex-col gap-1 mr-4'
            onClick={() => setOpen(!open)}
          >
             <span className={`w-6 h-0.5 bg-black transition-all duration-300 ease-in-out 
              ${open ? "rotate-45 translate-y-1.5" : ""}`}></span>
            <span className={`w-6 h-0.5 bg-black transition-all duration-300 ease-in-out 
              ${open ? "opacity-0" : ""}`}></span>
            <span className={`w-6 h-0.5 bg-black transition-all duration-300 ease-in-out 
              ${open ? "-rotate-45 -translate-y-1.5" : ""}`}></span>
          </button>
      </div>
      <div className={`absolute right-0 top-10 md:hidden flex flex-col items-center gap-6
          bg-[#132440]/70 py-14 px-10 text-white font-semibold shadow-lg transform transition-all duration-700 ease-in-out
          ${open ? "opacity-100 translate-x-0" : "opacity-0 translate-x-5 pointer-events-none"}`}>
       
          <p className={`cursor-pointer transition-all duration-500 
                ${open ? "opacity-100 translate-x-0 delay-100" : "opacity-0 translate-x-5"}`}>Home</p>
          <p className={`cursor-pointer transition-all duration-500 
              ${open ? "opacity-100 translate-x-0 delay-200" : "opacity-0 translate-x-5"}`}>Contact</p>
          <p className={`cursor-pointer transition-all duration-500 
              ${open ? "opacity-100 translate-x-0 delay-300" : "opacity-0 translate-x-5"}`}>Services</p>
          <p className={`cursor-pointer transition-all duration-500 
              ${open ? "opacity-100 translate-x-0 delay-400" : "opacity-0 translate-x-5"}`}>About</p>
          <button className={`mt-4 text-white bg-[#213C51] px-4 py-1.5 rounded-3xl
  transition-all duration-500 cursor-pointer
  ${open ? "opacity-100 translate-x-0 delay-500" : "opacity-0 translate-x-5"}
`}>
            Sign Up
          </button>
        </div>
    
      </div>
      
    </nav>
    
    </>
  )
}


