"use client"

import { useRef, useEffect, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import * as THREE from "three"

interface SphereProps {
  targetRotation?: { x: number; y: number }
  onRotationComplete?: () => void
  isRotating: boolean
}

function Sphere({ targetRotation, onRotationComplete, isRotating }: SphereProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const groupRef = useRef<THREE.Group>(null)
  const [cloudsTexture, setCloudsTexture] = useState<THREE.Texture | null>(null)
  const texturesRef = useRef<{
    albedo: THREE.Texture | null
    bump: THREE.Texture | null
  }>({
    albedo: null,
    bump: null,
  })

  useEffect(() => {
    const loader = new THREE.TextureLoader()

    // Load base Earth texture (albedo/color map)
    loader.load("/textures/earth-albedo.jpg", (texture) => {
      texturesRef.current.albedo = texture
      updateMaterials()
    })

    // Load bump map for terrain relief
    loader.load("/textures/earth-bump.jpg", (texture) => {
      texturesRef.current.bump = texture
      updateMaterials()
    })

    loader.load("/textures/earth-clouds.png", (texture) => {
      setCloudsTexture(texture)
    })
  }, [])

  const updateMaterials = () => {
    if (meshRef.current && texturesRef.current.albedo) {
      const material = meshRef.current.material as THREE.MeshStandardMaterial
      material.map = texturesRef.current.albedo
      material.bumpMap = texturesRef.current.bump
      material.bumpScale = 0.05
      material.needsUpdate = true
    }
  }

  // Auto-rotation and smooth transition to target
  useFrame(() => {
    if (groupRef.current) {
      if (targetRotation) {
        // Smooth rotation to target
        const rotationSpeed = 0.05
        const deltaX = targetRotation.x - groupRef.current.rotation.x
        const deltaY = targetRotation.y - groupRef.current.rotation.y

        groupRef.current.rotation.x += deltaX * rotationSpeed
        groupRef.current.rotation.y += deltaY * rotationSpeed

        // Check if rotation is complete
        if (Math.abs(deltaX) < 0.01 && Math.abs(deltaY) < 0.01) {
          onRotationComplete?.()
        }
      } else if (isRotating) {
        // Gentle auto-rotation only when isRotating is true
        groupRef.current.rotation.y += 0.001
      }
    }
  })

  return (
    <group ref={groupRef}>
      {/* Base Earth sphere with albedo and bump map */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[2.5, 128, 128]} />
        <meshStandardMaterial
          map={texturesRef.current.albedo}
          bumpMap={texturesRef.current.bump}
          bumpScale={0.05}
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      {cloudsTexture && (
        <mesh>
          <sphereGeometry args={[2.52, 128, 128]} />
          <meshStandardMaterial map={cloudsTexture} transparent opacity={0.5} depthWrite={false} roughness={0.9} />
        </mesh>
      )}
    </group>
  )
}

interface TexturedSphereProps {
  targetRotation?: { x: number; y: number }
  onRotationComplete?: () => void
  isRotating: boolean
}

export function TexturedSphere({ targetRotation, onRotationComplete, isRotating }: TexturedSphereProps) {
  return (
    <div className="h-screen w-full">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }} gl={{ antialias: true }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-10, -5, -10]} intensity={0.5} color="#4a90e2" />
        <directionalLight position={[5, 3, 5]} intensity={0.8} />

        <Sphere targetRotation={targetRotation} onRotationComplete={onRotationComplete} isRotating={isRotating} />

        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={4}
          maxDistance={10}
          enableDamping
          dampingFactor={0.05}
          rotateSpeed={0.5}
        />
      </Canvas>
    </div>
  )
}
