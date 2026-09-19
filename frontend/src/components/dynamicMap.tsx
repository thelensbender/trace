"use client"

import dynamic from 'next/dynamic';

const DynamicMap = dynamic(() => import('./vehicleMap'), {
  ssr: false,
})

export default function DynamicBusMap() {
  return(
    <div>
      <DynamicMap/>
    </div>
  )
}