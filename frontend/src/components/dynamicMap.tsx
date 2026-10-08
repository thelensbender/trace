"use client"

import dynamic from 'next/dynamic';

const DynamicMap = dynamic(() => import('./vehicleMap'), {
  ssr: false,
})

export default function DynamicBusMap() {
  return(
    <div className='absolute inset-0 z-0'>
      <DynamicMap/>
    </div>
  )
}