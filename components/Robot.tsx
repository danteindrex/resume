'use client'

import { useFBX, useTexture } from '@react-three/drei'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'

export default function Robot() {
  const fbx = useFBX('/robot/source/Bot.fbx')
  const [ao, emission, metallic, normal, roughness, albedo] = useTexture([
    '/robot/textures/AO.png',
    '/robot/textures/Ee.png',
    '/robot/textures/M.png',
    '/robot/textures/N.png',
    '/robot/textures/R.png',
    '/robot/textures/T2.png',
  ])

  const group = useRef<THREE.Group>()
  const head = useRef<THREE.Object3D>()
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    fbx.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true
        child.receiveShadow = true
        child.material.map = albedo;
        child.material.aoMap = ao;
        child.material.emissiveMap = emission;
        child.material.metalnessMap = metallic;
        child.material.normalMap = normal;
        child.material.roughnessMap = roughness;
        child.material.needsUpdate = true;
      }
      // IMPORTANT: The bone names 'Head' and 'Neck' are placeholders
      // and need to be verified by inspecting the model in the console.
      if (child.name === 'Head') {
        head.current = child
      }
    })

    const handleMouseMove = (event: MouseEvent) => {
      mouse.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1,
      }
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [fbx, albedo, ao, emission, metallic, normal, roughness])

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, mouse.current.x * 0.2, 0.1)
    }
    if (head.current) {
      head.current.rotation.x = THREE.MathUtils.lerp(head.current.rotation.x, mouse.current.y * 0.2, 0.1)
      head.current.rotation.y = THREE.MathUtils.lerp(head.current.rotation.y, mouse.current.x * 0.4, 0.1)
    }
  })

  return <primitive ref={group} object={fbx} scale={0.01} />
}
