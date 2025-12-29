import React from 'react'
import Graph from './Graph'
import { dummyData } from '../../dummyData/data'


const DashboardLayout = () => {
  return (
    <div className='h-96 md:px-[217px] md:py-4 px-[55px] py-6'><Graph graphData={dummyData}/></div>
  )
}

export default DashboardLayout