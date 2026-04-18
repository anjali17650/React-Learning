import React from 'react'
import { cardData } from '../constants/Array.jsx'


const Cards = () => {
    const CardData = ({icon,heading,para}) => {
  return (
    <div >
       
        {/* Cards */}
        
            <div className='bg-teal-900/50 rounded-lg p-10 max-w-sm h-70 flex flex-col justify-between overflow-hidden'>
                <div className='flex justify-between items-center'>
                    {icon}
                   <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="18" 
                        height="18" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        className="lucide lucide-arrow-up-right"
                    >
                        <path d="M7 7h10v10"></path>
                        <path d="M7 17 17 7"></path>
                    </svg>

                </div>
                <div>
                    <h3 className="text-xl font-semibold mb-3">{heading}</h3>
                    <p className="text-white/80 text-sm">{para}</p>
                </div>
            </div>
            
        
      
    </div>
  )
}
    
  return (
    <div className='bg-[#283739] mt-20 py-25 text-white w-full space-y-10 '>
         <div className='flex flex-col items-center gap-5 text-center'>
            <h2 className='text-2xl sm:text-3xl md:text-4xl/snug font-semibold sm:max-w-100 md:max-w-150'>Efficient and Integrated Manufacturing Services</h2>
            <p className='text-white/70 text-sm sm:text-lg md:text-xl'>Simplify operation with our efficient, quality-focused services.</p>
        </div>
        <div className='w-full flex flex-wrap gap-5 justify-center mx-auto '>
            {cardData.map((item,index) =>(
                <CardData
                    key={index}
                    icon={item.icon}
                    heading={item.heading}
                    para={item.para}
                />

            )

            )

            }
           
      
        </div>
        
        
    </div>
  )
}

export default Cards
