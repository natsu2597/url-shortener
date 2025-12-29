import React from 'react'

const Tools = () => {
  return (
    <div className='flex mt-16 gap-12'>
        <div className='flex items-center gap-3'>
            <img src="/spring.png" alt=""  className='size-9'/>
            <p className='text-[#D9D9D9] font-semibold text-nowrap'>Spring Boot</p>
        </div>
        <div className='flex items-center gap-3'>
            <img src="/react.png" alt=""  className='size-10'/>
            <p className='text-[#D9D9D9] font-semibold text-nowrap'>React.js</p>
        </div>
        <div className='flex items-center gap-3'>
            <img src="/security.png" alt=""  className='w-7 h-10'/>
            <p className='text-[#D9D9D9] font-semibold text-nowrap'>Spring Security</p>
        </div>
        <div className='flex items-center gap-3'>
            <img src="/tailwind.png" alt=""  className='w-10 h-6'/>
            <p className='text-[#D9D9D9] font-semibold text-nowrap'>Tailwind CSS</p>
        </div>
        <div className='flex items-center gap-3'>
            <img src="/axios.png" alt=""  className='w-5 h-8'/>
            <p className='text-[#D9D9D9] font-semibold text-nowrap'>Axios</p>
        </div>
    </div>
  )
}

export default Tools