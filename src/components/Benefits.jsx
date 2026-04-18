import React from 'react'
import project from '../imgages/project.png'


const Benefits = () => {
  return (
    <div className='w-full py-20'>
        <div className='flex flex-col px-10 lg:px-30 lg:flex-row justify-center items-center space-y-20 lg:space-y-0 lg:space-x-30 md:max-w-7xl md:mx-auto'>
            <div className='p-10 lg:p-0 bg-gray-200/20 rounded-xl flex justify-center items-center'>
                <img src={project}
                    alt='Benefits image'
                    className='w-100 lg:w-150 '/>
            </div>
            <div className='flex flex-col space-y-8'>
                <div className='space-y-3'>
                    <h3 className='text-xl md:text-2xl lg:text-3xl font-bold transition-all'>Key Benefits of out System for your Business Efficiency</h3>
                    <p className='text-gray-500 md:text-base text-sm'>Our systems boost productivity, cut costs and drive business growth.</p>
                </div>
                <div className='space-y-8'>
                    <div className='flex items-start gap-4'>
                        <div>
                            <div className='flex items-center mb-3 space-x-3'> 
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-5 h-5 text-teal-800 shrink-0" aria-hidden="true"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
                                <h3 className='text-base md:text-xl font-semibold text-gray-900'>Boosting Quality with Tech</h3>
                            </div>
                            <p className='text-gray-500 leading-relaxed ml-8 md:text-base text-sm'>With advanced technology, we help you achieve top product quality. Discover how we can enhance your standards.</p>
                        </div>
                    </div>
                     <div className='flex items-start gap-4'>
                            <div>
                                <div className='flex items-center mb-3 space-x-3'> 
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-5 h-5 text-teal-800 shrink-0" aria-hidden="true"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
                                    <h3 className='text-base md:text-xl font-semibold text-gray-900'>Optimization Production Process</h3>
                                </div>
                                <p className='text-gray-500 leading-relaxed ml-8 md:text-base text-sm'> Boost factory efficiency and productivity with our innovative solutions See how the latest technology can maximize your output.</p>
                            </div>
                        </div>
                        <div className='flex items-start gap-4'>
                            <div>
                                <div className='flex items-center mb-3 space-x-3'> 
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-5 h-5 text-teal-800 shrink-0" aria-hidden="true"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
                                    <h3 className='text-base md:text-xl font-semibold text-gray-900'>Al-Driven Production</h3>
                                </div>
                                <p className='text-gray-500 leading-relaxed ml-8 md:text-base text-sm'>Leverage the power of Al to transform your manufacturing processes, achieving faster and more effective results.</p>
                            </div>
                        </div>
                    </div>
                </div>
            
            
        </div>
      
    </div>
  )
}

export default Benefits








