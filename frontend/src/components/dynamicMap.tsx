"use client"

import dynamic from 'next/dynamic';

const DynamicMap = dynamic(() => import('./vehicleMap'), {
  ssr: false,
})

export default function DynamicBusMap() {
  return(
    <div className='absolute scrollbar-none w-full h-full z-1'>
      <DynamicMap/>
    </div>
  )
}