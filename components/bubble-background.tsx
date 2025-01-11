'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Sphere } from '@react-three/drei'
import { useMemo } from 'react'

function Bubbles() {
  const bubbleCount = 20
  const bubbleData = useMemo(() => {
    return new Array(bubbleCount).fill(null).map(() => ({
      position: [
        Math.random() * 20 - 10,
        Math.random() * 20 - 10,
        Math.random() * 20 - 10
      ],
      scale: Math.random() * 0.5 + 0.5
    }))
  }, [])

  return (
    <>
      {bubbleData.map((data, index) => (
        <Sphere key={index} position={data.position as [number, number, number]} scale={data.scale}>
          <meshPhongMaterial
            color="#ffffff"
            transparent
            opacity={0.2}
            shininess={100}
          />
        </Sphere>
      ))}
    </>
  )
}

export default function BubbleBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 15] }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <Bubbles />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  )
}

