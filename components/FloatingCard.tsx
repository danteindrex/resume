'use client'

import { Html } from '@react-three/drei'
import { Repository } from '@/types'

interface FloatingCardProps {
  repository: Repository
  position: [number, number, number]
}

export default function FloatingCard({ repository, position }: FloatingCardProps) {
  return (
    <mesh position={position}>
      <planeGeometry args={[2, 1]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0} />
      <Html transform center>
        <div className="bg-white/10 backdrop-blur-md border border-emerald-200/20 rounded-lg p-4 max-w-xs w-64">
          <h4 className="rubik text-sougen-h4 font-semibold text-emerald-600 mb-2">
            {repository.name}
          </h4>
          <p className="text-sougen-small text-gray-700 mb-2">
            {repository.description}
          </p>
          <div className="flex justify-between text-sougen-xs text-gray-600">
            <span>⭐ {repository.stargazers_count}</span>
            <span>{repository.language}</span>
          </div>
        </div>
      </Html>
    </mesh>
  )
}
