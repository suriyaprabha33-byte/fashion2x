import React, { useMemo } from 'react';
import * as THREE from 'three';

function Jacket({ color }) {
  const bodyGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.48, -0.96);
    shape.lineTo(0.48, -0.96);
    shape.lineTo(0.56, 0.53);
    shape.lineTo(0.79, 0.76);
    shape.lineTo(0.57, 0.99);
    shape.lineTo(0.28, 1.05);
    shape.lineTo(0.13, 0.88);
    shape.lineTo(-0.13, 0.88);
    shape.lineTo(-0.28, 1.05);
    shape.lineTo(-0.57, 0.99);
    shape.lineTo(-0.79, 0.76);
    shape.lineTo(-0.56, 0.53);
    shape.closePath();

    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.32,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: 0.035,
      bevelThickness: 0.035,
      curveSegments: 8,
    });
    geometry.translate(0, 0, -0.16);
    geometry.computeVertexNormals();
    return geometry;
  }, []);

  const lapelGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(
        [-0.13, 0.88, 0.19, -0.43, 0.64, 0.205, -0.06, 0.08, 0.205,
          0.13, 0.88, 0.19, 0.43, 0.64, 0.205, 0.06, 0.08, 0.205],
        3,
      ),
    );
    geometry.setIndex([0, 1, 2, 3, 4, 5]);
    geometry.computeVertexNormals();
    return geometry;
  }, []);

  const cloth = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color, roughness: 0.72, metalness: 0.03, clearcoat: 0.08 }),
    [color],
  );

  return (
    <group position={[0, -0.42, 0]}>
      <mesh geometry={bodyGeometry} material={cloth} castShadow receiveShadow />
      <mesh geometry={lapelGeometry} castShadow>
        <meshStandardMaterial color="#222125" roughness={0.48} metalness={0.12} side={THREE.DoubleSide} />
      </mesh>
      {[0.48, 0.25, 0.02, -0.21, -0.44].map((y) => (
        <mesh key={y} position={[0.025, y, 0.205]} castShadow>
          <sphereGeometry args={[0.027, 16, 12]} />
          <meshStandardMaterial color="#c5a85a" metalness={0.78} roughness={0.28} />
        </mesh>
      ))}
      <mesh position={[-0.7, 0.65, 0.015]} rotation={[0, 0, 0.42]} castShadow>
        <capsuleGeometry args={[0.2, 0.73, 6, 16]} />
        <primitive object={cloth} attach="material" />
      </mesh>
      <mesh position={[0.7, 0.65, 0.015]} rotation={[0, 0, -0.42]} castShadow>
        <capsuleGeometry args={[0.2, 0.73, 6, 16]} />
        <primitive object={cloth} attach="material" />
      </mesh>
      <mesh position={[-0.88, 0.12, 0.015]} rotation={[0, 0, 0.42]}>
        <cylinderGeometry args={[0.195, 0.195, 0.12, 24]} />
        <meshStandardMaterial color="#28282a" roughness={0.58} />
      </mesh>
      <mesh position={[0.88, 0.12, 0.015]} rotation={[0, 0, -0.42]}>
        <cylinderGeometry args={[0.195, 0.195, 0.12, 24]} />
        <meshStandardMaterial color="#28282a" roughness={0.58} />
      </mesh>
      <mesh position={[0, 0.72, 0.02]}>
        <boxGeometry args={[0.17, 0.15, 0.34]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
    </group>
  );
}

function Trousers({ color }) {
  const material = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color, roughness: 0.74, metalness: 0.02 }),
    [color],
  );
  return (
    <group position={[0, -0.3, 0]}>
      <mesh position={[0, 0.58, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.4, 0.34, 0.42, 32]} />
        <primitive object={material} attach="material" />
      </mesh>
      {[-0.19, 0.19].map((x) => (
        <mesh key={x} position={[x, -0.22, 0]} castShadow receiveShadow>
          <capsuleGeometry args={[0.2, 1.16, 6, 16]} />
          <primitive object={material} attach="material" />
        </mesh>
      ))}
      <mesh position={[0, 0.62, 0.21]}>
        <boxGeometry args={[0.025, 0.3, 0.02]} />
        <meshStandardMaterial color="#bca15a" metalness={0.78} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Sneaker({ color }) {
  const material = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color, roughness: 0.42, metalness: 0.04, clearcoat: 0.22 }),
    [color],
  );
  return (
    <group position={[0, -0.61, 0]} rotation={[0.18, 0, 0]}>
      <mesh position={[0, -0.3, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <capsuleGeometry args={[0.28, 1.12, 8, 24]} />
        <primitive object={material} attach="material" />
      </mesh>
      <mesh position={[0, -0.52, 0.015]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <capsuleGeometry args={[0.29, 1.2, 6, 24]} />
        <meshStandardMaterial color="#e8e5df" roughness={0.78} />
      </mesh>
      {[-0.23, -0.11, 0.01, 0.13].map((y) => (
        <mesh key={y} position={[0, y, 0.255]}>
          <boxGeometry args={[0.22, 0.025, 0.018]} />
          <meshStandardMaterial color="#c8c2b5" roughness={0.72} />
        </mesh>
      ))}
    </group>
  );
}

export default function ProceduralGarment({ product, color }) {
  const category = product?.category;
  if (category === 'trousers' || category === 'jeans') return <Trousers color={color} />;
  if (category === 'sneakers') return <Sneaker color={color} />;
  return <Jacket color={color} />;
}
