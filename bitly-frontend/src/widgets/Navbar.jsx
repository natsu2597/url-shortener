import React from 'react'
import { Link } from 'react-router-dom'


const Navbar = () => {
  return (
    <div className='flex items-center justify-between md:px-[217px] md:py-4 px-[55px] py-6'>
        <div className='cursor-pointer'>
            <img src="/logo.png" alt="" className='w-18 h-8 sm:w-22 sm:h-12'/>
        </div>
        <div className='md:flex hidden items-center gap-4'>
            <Link to="/">
              <p className='text-[18px] font-semibold'>Home</p>
            </Link>
            
            <p className='text-[18px] font-semibold'>About</p>
            <p className='text-[18px] font-semibold'>Platforms</p>
            <p className='text-[18px] font-semibold'>Resource</p>
        </div>
        <div className='flex gap-2 items-center'>
            <Link to="/login">
            <p className='md:text-[18px] tex-[12px] font-bold cursor-pointer'>Login</p>
            </Link>
            <Link to="/register">
              <button className='bg-[#E36414] py-2 px-2 font-semibold text-[#ffffff] rounded-md'>Sign up</button>
            </Link>
            
        </div>
    </div>
  )
}

export default Navbar