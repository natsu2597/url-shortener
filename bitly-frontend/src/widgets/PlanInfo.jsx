import { CheckCircle } from 'lucide-react'
import React from 'react'

const PlanInfo = () => {
  return (
    <div className='flex flex-col items-center gap-2'>
        <h2 className='md:text-2xl text-md font-bold'>Sign up for free. Your Free Plan Includes</h2>
        <div className='flex md:flex-row flex-col  gap-2 mt-5'>
            <div className='flex gap-2 items-center'>
                <CheckCircle color='#FFA500' size={28}/>
                <p className='font-light text-[#D9CECE]'>5 Short Links/month</p>
            </div>
            <div className='flex gap-2 items-center'>
                <CheckCircle color='#FFA500' size={28}/>
                <p className='font-light text-[#D9CECE]'>Get free analytics</p>
            </div>
            <div className='flex gap-2 items-center'>
                <CheckCircle color='#FFA500' size={28}/>
                <p className='font-light text-[#D9CECE]'>Unlimited Clicks</p>
            </div>
            <div className='flex gap-2 items-center'>
                <CheckCircle color='#FFA500' size={28}/>
                <p className='font-light text-[#D9CECE]'>Unlimited link generations</p>
            </div>
        </div>
        
    </div>
  )
}

export default PlanInfo