import React from 'react'
import pipe from '../imgages/pipe.avif'

export default function Hero() 
{
  return (
    <div className='container mx-auto pt-24'>
    {/* Heading Section */}
     <div className='flex flex-col gap-6 items-center '>
        <div className='text-center max-w-full md:max-220 mb-6'>
          <h1 className='text-3xl/snug sm:text-5xl/snug md:text-6xl/snug font-semibold mb-2 transition-all font-sans'>The Future of Manufacturing </h1>
          <span className='text-3xl/snug sm:text-5xl/snug md:text-6xl/snug font-semibold mt-20 transition-all font-sans'>with Latest Technology</span>
          <p className='text-black/70 text-lg mt-4 sm:text-xl md:text-2xl'>Expert tech to elevate your manufacturing. Let's take your business further.</p>
        </div>

        {/* Buttons */}
        <div className='flex flex-col gap-3 mt-4 sm:flex-row sm:space-x-3'>
          <button className='cursor-pointer text-white bg-[#213C51] px-6 py-3 rounded-3xl font-sans font-semibold'>Get started</button>
          <button className='cursor-pointer text-white bg-[#213C51] px-6 py-3 rounded-3xl font-sans font-semibold'>Try Demo</button>
        </div>

        {/* Cards */}
        <div className='flex flex-col w-full gap-6 mt-6 p-12 overflow-y-auto items-end lg:flex-row lg:items-end lg:justify-between'>
          
            <div className='hidden lg:block rounded-xl overflow-hidden  h-[360px] w-[240px] '>
              <img
                src={pipe}
                alt='Pipe'
                className='h-full w-full object-cover object-bottom'/>
            </div>
            <div className=' w-full lg:w-auto rounded-xl overflow-hidden py-5 h-75 flex-8 bg-teal-900'>
              <div className='space-y-2 px-4 h-full flex flex-col items-center justify-center text-center text-white'>
                <p className='font-bold text-4xl'>100+</p>
                <p className='text-white/70'>Our Esteemed Clients and Partners</p>
              </div>
            </div>
            <div className='w-full lg:w-auto rounded-xl overflow-hidden h-20 lg:h-50 flex-12 bg-[#F5F5F5]'>
              <div className='p-5 text-center lg:text-left'>
                <div className='hidden lg:flex rounded-md justify-center items-center w-10 h-10  mb-4'>
                  <i className="fa-solid fa-cubes"></i>
                </div>
                <p className='flex justify-center lg:justify-start font-medium text-black/70 mb-1 items-center'>Total Projects
                  <span className='ml-2 rounded-[50%] relative w-5 h-5 inline-block'><i className="fa-solid fa-square-arrow-up-right"></i></span>
                  <span className='ml-1 text-sm font-semibold text-teal-800'>8%</span>
                </p>
                <p className='font-bold text-3xl mb-2'>1951+</p>
                <p className='text-sm text-black/50'>Increse of <span className='text-green-400'>126</span> this month</p>
              </div>
            </div>
            <div className=' w-full lg:w-auto rounded-xl overflow-hidden py-5 h-75 flex-8 bg-[#E3F0AF]'>
              <div className='space-y-2 px-4 h-full flex flex-col items-center justify-center text-center text-black'>
                <p className='font-bold text-4xl'>6+</p>
                <p className='text-black/70'>Years of Dedicated Service</p>
              </div>
            </div>
            <div className=' w-full lg:w-auto rounded-xl overflow-hidden h-20 lg:h-90 text-center lg:text-left flex-10 bg-teal-900'>
              <div className='flex flex-col justify-end h-full p-6 text-white text-xl space-y-3 z-2'>
                <p className='text-lg text-white lg:text-white/80'>Achieve Optimal Efficiency and Boost Productivity</p>
              </div>
            </div>
         
          
        </div>
      
    </div>
        
       
      
    </div>
  )
}


