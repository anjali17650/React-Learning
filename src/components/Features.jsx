import React from 'react'
import { featData } from '../constants/Array.jsx'


const Features = () => {
    const FeatData = ({heading,paragraph,money,feat1,feat2,feat3,feat4}) => {
  return (
   
      <div className='rounded-3xl  bg-gray-200/10 p-8 space-y-5 max-w-100'>
                    <div className='space-y-3'>
                        <h4 className='text-xl lg:text-2xl'>{heading}</h4>
                        <p className='text-sm text-gray-200/70'>{paragraph}</p>
                    </div>
                    <div className='flex flex-col gap-5'>
                        <span className='text-xl lg:text-3xl font-bold'>
                           {money}
                            <span className='text-sm text-gray-200/80 font-normal'>/month</span>
                        </span>
                        <button className='w-full border rounded-full border-lime-200/60 cursor-pointer py-2.5 font-light text-xs md:text-sm'>Get Started</button>
                    </div>
                    <div className='flex justify-center items-center mt-8'>
                        <hr className='border-t border-gray-200/20 max-w-25 grow'/>
                        <span className='px-4 text-gray-200/60 text-xs md:text-sm'>Features</span>
                        <hr className='border-t border-gray-200/20 max-w-25 grow'/>
                    </div>
                    <ul className='space-y-3 mt-5'>
                        <li className='flex items-center gap-2 md:gap-3'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 md:w-6" aria-hidden="true"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
                            <span className='text-white/80 font-light text-xs md:text-sm'>{feat1}</span>
                        </li>
                        <li className='flex items-center gap-2 md:gap-3'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 md:w-6" aria-hidden="true"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
                            <span className='text-white/80 font-light text-xs md:text-sm'>{feat2}</span>
                        </li>
                        <li className='flex items-center gap-2 md:gap-3'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 md:w-6" aria-hidden="true"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
                            <span className='text-white/80 font-light text-xs md:text-sm'>{feat3}</span>
                        </li>
                        <li className='flex items-center gap-2 md:gap-3'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-4 md:w-6" aria-hidden="true"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
                            <span className='text-white/80 font-light text-xs md:text-sm'>{feat4}</span>
                        </li>
                    </ul>
                </div>
    
  )
}
   
  return (
    <div>
      <section className='bg-[#0A0F12] text-white py-16 w-full'>
        <div className='container  px-4 max-w-216 mx-auto'>
            <div className='text-center maax-w-130 mx-auto space-y-5'>
                <h3 className='text-2xl lg:text-4xl font-semibold'>Tailored Plans for Your Manufacturing Scale</h3>
                <p className='text-gray-200/70'>Flexible pricing for any business size.</p>
            </div>
            <div className='mt-12 flex justify-center gap-8 flex-wrap'>
                
                
                    {featData.map((item,index) =>(
                        <FeatData
                        key={index}
                        heading={item.heading}
                        paragraph={item.paragraph}
                        money={item.money}
                        feat1={item.feat1}
                        feat2={item.feat2}
                        feat3={item.feat3}
                        feat4={item.feat4}
                        />
                    ))}
                <div className='bg-linear-to-t from-teal-950 to-teal-700 text-center p-8 space-y-4 mx-auto flex flex-col justify-center items-center mt-8 rounded-3xl'>
                    <h3 className='text-2xl'>Professional</h3>
                    <p className='max-w-100 text-gray-200/70'>Designed for greater flexibilty, this solution offers advanced tools for custom tailoring to your needs</p>
                    <button className='mt-2 py-2.5 cursor-pointer px-7 rounded-full text-sm bg-lime-300 text-black'>Get started</button>
                </div>
            </div>
            <div></div>
        </div>
      </section>
    </div>
  )
}

export default Features
