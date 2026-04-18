import React from 'react'
import logo from '../imgages/logo.jpeg'
import { footData } from '../constants/Array.jsx'


const Footer = () => {
    const FootData = ({heading,foot1,foot2,foot3,foot4}) => {
  return (
    <div className='flex flex-col gap-2'>
         <h4 className='text-white font-semibold mb-4'>{heading}</h4>
         < a href='#' className='text-white/70 hover:text-white transition'>{foot1}</a>
         < a href='#' className='text-white/70 hover:text-white transition'>{foot2}</a>
         < a href='#' className='text-white/70 hover:text-white transition'>{foot3}</a>
         < a href='#' className='text-white/70 hover:text-white transition'>{foot4}</a>
    </div>
  )
}
   
  return (
    <footer className='p-12 bg-[#0A0F12]'>
        <div className='flex flex-col md:flex-row   justify-between gap-8'>
            <div className='gap-4 flex flex-col'>
                <div className='flex items-center gap-3'>
                    <img src={logo} alt='logo'
                        className=' w-10 '/>
                    <h3 className='text-xl  text-white'>Prodmast</h3>
                </div>
            </div>
                <p className='text-white/70 max-w-56'>Our solutions make production faster and cheaper. Contact us for more information</p>
                {footData.map((item,index) =>(
                    <FootData
                        key={index}
                        heading={item.heading}
                        foot1={item.foot1}
                        foot2={item.foot2}
                        foot3={item.foot3}
                        foot4={item.foot4}/>
                ))}
                <div className="flex flex-col gap-2">
                    <h4 className="text-white font-semibold mb-4">Company</h4>
                    <a href="mailto:hallo@prodmast.com" className="text-white/70 hover:text-white transition">hallo@prodmast.com</a>
                    <div className="flex justify-between mt-3">
                        <div className="bg-white/20 p-2 rounded-xl">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin-icon lucide-linkedin text-white"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                        </div>
                        <div className="bg-white/20 p-2 rounded-xl">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram-icon lucide-instagram text-white"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
                        </div>
                        <div className="bg-white/20 p-2 rounded-xl">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook-icon lucide-facebook text-white"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                        </div>
                    </div>
                </div>
            

        </div>
        <hr className='my-10 '/>
        <div className="flex justify-between">
            <p className="text-white text-sm">© 2024 ProdMast. All rights reserved.</p>
            <div className="flex gap-6">
                <a href="#" className="text-white/70 hover:text-white transition text-sm">Privacy Policy</a>
                <a href="#" className="text-white/70 hover:text-white transition text-sm">Terms of Service</a>
                <a href="#" className="text-white/70 hover:text-white transition text-sm">Cookie Policy</a>
            </div>
        </div>

    </footer>
  )
}

export default Footer
