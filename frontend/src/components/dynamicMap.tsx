"use client"

import dynamic from 'next/dynamic';

const DynamicMap = dynamic(() => import('./vehicleMap'), {
  ssr: false,
})

export default function DynamicBusMap() {
  return(
    <div className='relative z-1'>
      <DynamicMap/>
    </div>
  )
}