"use client"

import dynamic from 'next/dynamic';

const DynamicMap = dynamic(() => import('./busMap'), {
  ssr: false,
})

export default function DynamicBusMap() {
  return(
    <div>
      <DynamicMap/>
    </div>
  )
}