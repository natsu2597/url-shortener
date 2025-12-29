import React from 'react'
import Navbar from '../widgets/Navbar'
import Hero from '../widgets/Hero'
import ShortenUrl from '../widgets/ShortenUrl'
import PlanInfo from '../widgets/PlanInfo'
import Tools from '../widgets/Tools'
import { useAuthStore } from '../stores/authStore.js'
import { useNavigate } from 'react-router-dom'

const LandingPage = () => {
    

  return (
    <div className=''>
      
        <div className='min-h-screen md:px-[217px] md:py-4 px-[55px] py-6'>
          <Hero />
          <ShortenUrl />
          <PlanInfo />
          <Tools />
        </div>
    </div>
    
    
  )
}

export default LandingPage