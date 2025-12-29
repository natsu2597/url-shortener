import { Link, LinkIcon } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'


const ShortenUrl = () => {

  const navigate = useNavigate();
  const token = useAuthStore((state) => state.token);

  const dashBoardNavigateHandler = () => {
    if (token) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  };

  return (
    <div className='flex flex-col items-center md:mt-10 mt-10 pb-[375px]'>
      <div className='flex items-center justify-center bg-white md:w-[225px] md:h-[75px] w-[100px] h-[50px] rounded-3xl gap-3 relative'>
        <Link className='text-black font-black size-8'/>
        <p className='text-black md:text-xl text-md font-light md:block hidden'>Shorten URL</p>
      </div>
      <div className='flex flex-col absolute md:translate-y-[55px] translate-y-[40px] bg-white md:w-[925px] w-[350px] rounded-3xl px-12 py-8'>
        <div className='flex flex-col gap-3'>
          <h1 className='text-black text-2xl font-light'>Shorten a long link</h1>
          <p className='text-[#00000088] font-normal'>No Credit card required</p>
        </div>
        <div className='flex flex-col mt-16 gap-3'>
          <p className='text-black font-semibold'>Paste your long link here</p>
          <input type="text" className='text-black border px-6 py-3 text-[16px]' placeholder='https://example.com'/>
        </div>

        <button className='bg-[#E36414] w-[226px] px-2 py-3 mt-5 rounded-md' onClick={dashBoardNavigateHandler}>Generate your link for free</button>
      </div>
      
    </div>
  )
}

export default ShortenUrl