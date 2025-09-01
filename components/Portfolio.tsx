'use client'

import dynamic from 'next/dynamic'
import LoadingScreen from '@/components/LoadingScreen'

const Portfolio3D = dynamic(() => import('@/components/Portfolio3D'), {
  ssr: false,
  loading: () => <LoadingScreen />,
})

export default function Portfolio() {
  return <Portfolio3D />
}
