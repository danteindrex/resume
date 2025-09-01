'use client'

import { Suspense, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import { useResponsive } from '@/hooks/useResponsive'
import PersonalInfo from './PersonalInfo'
import ErrorBoundary from './ErrorBoundary'
import { useGitHubData } from '@/lib/github'
import { Stars } from '@react-three/drei'
import FloatingCard from './FloatingCard'
import Robot from './Robot'
import { Perf } from 'r3f-perf'

const isWebGLAvailable = () => {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch (e) {
    return false;
  }
};

const Fallback = () => (
  <div className="w-full h-screen flex items-center justify-center bg-gray-100">
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-2">3D Not Supported</h2>
      <p className="text-gray-600">Your browser does not support WebGL, which is required for the 3D experience.</p>
    </div>
  </div>
);

export default function Portfolio3D() {
  const { isMobile, isTablet, isDesktop } = useResponsive()
  const [githubData, setGithubData] = useState<any>(null)
  const [webGLSupported, setWebGLSupported] = useState(false);

  useEffect(() => {
    setWebGLSupported(isWebGLAvailable());
    // Fetch GitHub data
    useGitHubData().then(setGithubData)
  }, [])

  if (!webGLSupported && !isMobile) {
    return <Fallback />;
  }

  if (isMobile) {
    // Mobile 2D View - No 3D elements for performance
    return (
      <div className="relative w-full min-h-screen bg-gradient-to-br from-emerald-50 to-white">
        {/* Mobile Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-emerald-200 rounded-full blur-xl animate-[float_8s_ease-in-out_infinite]"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-emerald-300 rounded-full blur-xl animate-[float-alt_10s_ease-in-out_infinite]"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-emerald-100 rounded-full blur-2xl animate-[float_12s_ease-in-out_infinite]"></div>
        </div>

        {/* Mobile Content */}
        <div className="relative z-10 p-6 pt-12">
          <PersonalInfo />
        </div>
      </div>
    )
  }

  if (isTablet) {
    // Tablet View - Simplified 3D
    return (
      <div className="relative w-full h-screen">
        <ErrorBoundary fallback={<Fallback />}>
          {/* Simplified 3D Canvas for tablets */}
          <Canvas
            camera={{ position: [0, 0, 4], fov: 60 }}
            className="absolute inset-0"
            performance={{ min: 0.5 }}
          >
            <Suspense fallback={null}>
              {process.env.NODE_ENV === 'development' && <Perf position="top-left" />}
              <ambientLight intensity={0.6} />
              <pointLight position={[5, 5, 5]} intensity={0.5} />
              
              {/* Simplified 3D elements */}
              <mesh position={[2, 0, 0]} rotation={[0, 0, 0]}>
                <boxGeometry args={[0.8, 0.8, 0.8]} />
                <meshStandardMaterial color="#10b981" />
              </mesh>
              
              <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} />
            </Suspense>
          </Canvas>
        </ErrorBoundary>

        {/* Tablet UI Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="relative w-full h-full">
            <div className="absolute top-1/2 left-6 transform -translate-y-1/2 pointer-events-auto max-w-sm">
              <PersonalInfo />
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Desktop View - Full 3D Experience
  return (
    <div className="relative w-full h-screen">
      <ErrorBoundary fallback={<Fallback />}>
        {/* Full 3D Canvas for desktop */}
        <Canvas
          camera={{ position: [0, 1.5, 5], fov: 75 }}
          className="absolute inset-0"
          shadows
          performance={{ min: 0.8 }}
        >
          <Suspense fallback={null}>
            {process.env.NODE_ENV === 'development' && <Perf position="top-left" />}
            {/* Advanced lighting setup */}
            <ambientLight intensity={0.4} />
            <pointLight position={[10, 10, 10]} intensity={0.8} castShadow />
            <pointLight position={[-10, -10, -10]} intensity={0.3} color="#10b981" />
            
            {/* Environment for reflections */}
            <Environment preset="city" />
            
            <Robot />

            {githubData?.repositories.map((repo: any, index: number) => (
              <FloatingCard 
                key={repo.id} 
                repository={repo} 
                position={[(index % 4 - 2) * 2.5, Math.random() * 2 - 1, -index * 2]} />
            ))}

            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade />
            
            {/* Controls */}
            <OrbitControls 
              enableZoom={false} 
              enablePan={false} 
              autoRotate 
              autoRotateSpeed={0.5}
              maxPolarAngle={Math.PI / 2}
              minPolarAngle={Math.PI / 3}
            />
          </Suspense>
        </Canvas>
      </ErrorBoundary>

      {/* Desktop UI Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="relative w-full h-full">
          {/* Hero Section */}
          <div className="absolute top-1/2 left-8 transform -translate-y-1/2 pointer-events-auto">
            <PersonalInfo />
          </div>

          {/* GitHub Stats - Top Right */}
          {githubData && (
            <div className="absolute top-8 right-8 pointer-events-auto">
              <div className="bg-white/10 backdrop-blur-md border border-emerald-200/20 rounded-lg p-4 max-w-xs">
                <h4 className="rubik text-sougen-h4 font-semibold text-emerald-600 mb-2">
                  GitHub Stats
                </h4>
                <div className="space-y-1 text-sougen-small">
                  <div>📦 {githubData.stats?.public_repos || 0} Repositories</div>
                  <div>⭐ {githubData.stats?.total_stars || 0} Stars</div>
                  <div>👥 {githubData.stats?.followers || 0} Followers</div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation - Bottom */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 pointer-events-auto">
            <nav className="bg-white/10 backdrop-blur-md border border-emerald-200/20 rounded-full px-6 py-3">
              <div className="flex space-x-6 text-sougen-small">
                <button className="text-emerald-600 hover:text-emerald-700 transition-colors">
                  About
                </button>
                <button className="text-gray-600 hover:text-emerald-600 transition-colors">
                  Projects
                </button>
                <button className="text-gray-600 hover:text-emerald-600 transition-colors">
                  Skills
                </button>
                <button className="text-gray-600 hover:text-emerald-600 transition-colors">
                  Contact
                </button>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </div>
  )
}


