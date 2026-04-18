import React from 'react'
import empower from '../imgages/empower.png'

const Empower = () => {
  return (
   <section className='w-full py-20 bg-white'>
    <div className='flex flex-col-reverse px-10 lg:px-30 lg:flex-row justify-center items-center gap-5 lg:gap-15 md:max-w-7xl md:mx-auto'>
        <div className='space-y-6'>
            <h3 className='text-xl/snug md:text-2xl/snug lg:text-3xl/snug font-bold transition-all'>Empowering Top Companies with Seamless Integrations</h3>
            <p className='text-gray-400 md:text-base/relaxed text-sm/normal'>Experience seamless connections with our innovative solutions, designed to effortlessly integrate with your existing systems, enhance productivity, and drive your business towards greater success.</p>
            <button className='px-8 py-3 bg-lime-300 border border-gray-300/20 rounded-full'>Work With Us</button>
        </div>
        <div className='p-0 lg:p-10 rounded-xl flex justify-center items-center'>
            <img src={empower}
                className='w-200 lg:w-350'/>
        </div>

    </div>

   </section>
  )
}

export default Empower
