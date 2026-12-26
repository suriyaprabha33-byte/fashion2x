import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Center, Html, OrbitControls, useGLTF } from '@react-three/drei';
import ProceduralGarment from './GarmentMeshes';
import SmartImage from '../ui/SmartImage';

function canRenderWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

class ViewerBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    this.props.onError?.(error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function GLBAsset({ url, color }) {
  const { scene } = useGLTF(url);
  const object = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((node) => {
      if (!node.isMesh) return;
      node.castShadow = true;
      node.receiveShadow = true;
      const originalMaterials = Array.isArray(node.material) ? node.material : [node.material];
      const materials = originalMaterials.map((original) => {
        const material = original.clone();
        if (material.color) material.color.set(color);
        return material;
      });
      node.material = Array.isArray(node.material) ? materials : materials[0];
    });
    return clone;
  }, [scene, color]);

  return (
    <Center>
      <primitive object={object} scale={2.15} />
    </Center>
  );
}

function ModelLoading() {
  return (
    <Html center>
      <div className="flex items-center gap-3 whitespace-nowrap rounded-full border border-white/10 bg-obsidian/90 px-4 py-3 text-[10px] font-futuristic uppercase tracking-[0.18em] text-silver shadow-elevated">
        <span className="h-3 w-3 animate-spin rounded-full border border-gold/30 border-t-gold" />
        Preparing garment
      </div>
    </Html>
  );
}

function RotatingModel({ product, color, autoRotate, onModelError }) {
  const group = useRef();
  useFrame((_, delta) => {
    if (autoRotate && group.current) group.current.rotation.y += delta * 0.26;
  });

  const procedural = <ProceduralGarment product={product} color={color} />;

  return (
    <group ref={group}>
      {product.modelUrl ? (
        <ViewerBoundary key={product.modelUrl} fallback={procedural} onError={onModelError}>
          <Suspense fallback={<ModelLoading />}>
            <GLBAsset url={product.modelUrl} color={color} />
          </Suspense>
        </ViewerBoundary>
      ) : (
        procedural
      )}
    </group>
  );
}

function Stage({ product, color, autoRotate, controlsRef, onModelError }) {
  const isSneaker = product.category === 'sneakers';
  const targetY = isSneaker ? -0.62 : -0.38;
  const floorY = isSneaker ? -1.02 : -1.42;

  return (
    <>
      <color attach="background" args={['#111110']} />
      <ambientLight intensity={1.05} />
      <directionalLight position={[3.5, 5, 4]} intensity={3.3} color="#fff0d2" castShadow />
      <directionalLight position={[-4, 2, -3]} intensity={2.1} color="#bfcde1" />
      <pointLight position={[0, -1, 3]} intensity={1.2} color="#d4af37" distance={7} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, floorY, 0]} receiveShadow>
        <circleGeometry args={[2.6, 64]} />
        <meshStandardMaterial color="#171716" roughness={0.84} metalness={0.18} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, floorY + 0.015, 0]}>
        <ringGeometry args={[1.95, 2.01, 72]} />
        <meshBasicMaterial color="#8e7537" transparent opacity={0.48} />
      </mesh>
      <RotatingModel product={product} color={color} autoRotate={autoRotate} onModelError={onModelError} />
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minDistance={2.8}
        maxDistance={7}
        minPolarAngle={0.45}
        maxPolarAngle={Math.PI - 0.45}
        target={[0, targetY, 0]}
      />
    </>
  );
}

export default function GarmentViewer({ product, color, autoRotate = false, className = '' }) {
  const [webgl, setWebgl] = useState(null);
  const [assetFailed, setAssetFailed] = useState(false);
  const controls = useRef();
  const colorHex = useMemo(
    () => product.colors.find((variant) => variant.name === color)?.hex || product.colors[0]?.hex || '#28282a',
    [product.colors, color],
  );
  const targetY = product.category === 'sneakers' ? -0.62 : -0.38;

  useEffect(() => setAssetFailed(false), [product.modelUrl]);

  useEffect(() => {
    setWebgl(canRenderWebGL());
  }, []);

  const setView = (view) => {
    if (!controls.current) return;
    const distance = controls.current.object.position.length() || 4.8;
    const positions = {
      front: [0, targetY + 0.1, distance],
      back: [0, targetY + 0.1, -distance],
      side: [distance, targetY + 0.1, 0],
      reset: [0, targetY + 0.1, 4.8],
    };
    controls.current.object.position.set(...positions[view]);
    controls.current.target.set(0, targetY, 0);
    controls.current.update();
  };

  if (webgl === null) {
    return <div className={`min-h-[430px] animate-pulse bg-[#111110] ${className}`} aria-label="Loading 3D showroom" />;
  }

  if (!webgl) {
    return (
      <div className={`relative min-h-[430px] overflow-hidden bg-[#111110] ${className}`}>
        <SmartImage
          src={product.image}
          alt={product.name}
          className="h-full min-h-[430px] w-full object-cover opacity-70"
          containerClassName="absolute inset-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-obsidian/25" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
          <p className="text-[10px] font-futuristic uppercase tracking-[0.22em] text-gold">3D unavailable</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-ivory/80">
            This browser or device cannot start WebGL. A product photograph is shown in its place.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative min-h-[430px] overflow-hidden bg-[#111110] ${className}`}>
      <Canvas
        camera={{ position: [0, targetY + 0.1, 4.8], fov: 36, near: 0.1, far: 50 }}
        dpr={[1, 1.5]}
        shadows
        gl={{ antialias: true, alpha: false, powerPreference: 'low-power' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (event) => {
            event.preventDefault();
            setWebgl(false);
          });
        }}
        aria-label={`Interactive 3D view of ${product.name}`}
      >
        <Stage
          product={product}
          color={colorHex}
          autoRotate={autoRotate}
          controlsRef={controls}
          onModelError={() => setAssetFailed(true)}
        />
      </Canvas>
      <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2 border border-white/10 bg-obsidian/70 px-3 py-2 backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-gold-sm" />
        <span className="text-[9px] font-futuristic uppercase tracking-[0.2em] text-silver">
          {assetFailed ? 'Asset unavailable · Generated model' : product.modelUrl ? 'GLB garment model' : 'Generated 3D model'}
        </span>
      </div>
      <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-obsidian/55 px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-silver/75 backdrop-blur-sm">
        Drag to rotate · Scroll or pinch to zoom
      </div>
      <div className="absolute right-4 top-4 flex flex-col gap-1.5 sm:right-5 sm:top-auto sm:bottom-5 sm:flex-row">
        {[
          ['front', 'Front'],
          ['back', 'Back'],
          ['side', 'Side'],
          ['reset', 'Reset'],
        ].map(([view, label]) => (
          <button
            key={view}
            type="button"
            onClick={() => setView(view)}
            className="border border-white/15 bg-obsidian/80 px-2.5 py-2 text-[9px] font-futuristic uppercase tracking-[0.12em] text-silver transition-colors hover:border-gold/70 hover:text-gold focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
            aria-label={`Show ${label.toLowerCase()} view`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
