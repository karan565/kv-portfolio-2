import React, { Suspense, useMemo } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import {
  Decal,
  Float,
  OrbitControls,
  Preload,
  useTexture,
} from '@react-three/drei';
import Loader from '../Loader';

const BallMesh = ({ map }) => (
  <Float speed={2.5} rotationIntensity={1} floatIntensity={2}>
    <ambientLight intensity={0.25} />
    <directionalLight position={[0, 0, 0.05]} />
    <mesh castShadow receiveShadow scale={2.75}>
      <icosahedronGeometry args={[1, 2]} />
      <meshStandardMaterial
        color="#3d3d3d"
        polygonOffset
        polygonOffsetFactor={-5}
        flatShading
      />
      <Decal
        position={[0, 0, 1]}
        rotation={[2 * Math.PI, 0, 6.25]}
        flatShading
        map={map}
      />
    </mesh>
  </Float>
);

// Ball with an image from the path given in data.js
const ImageBall = ({ imgUrl }) => {
  const [decal] = useTexture([imgUrl]);
  return <BallMesh map={decal} />;
};

// Ball with the technology name drawn on it (used when no icon is given)
const makeLabelTexture = (label) => {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#f4f4f6';
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2 - 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#1f1f1f';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  let fontSize = 64;
  ctx.font = `800 ${fontSize}px Poppins, Arial, sans-serif`;
  while (ctx.measureText(label).width > size * 0.7 && fontSize > 18) {
    fontSize -= 2;
    ctx.font = `800 ${fontSize}px Poppins, Arial, sans-serif`;
  }
  ctx.fillText(label, size / 2, size / 2);

  const texture = new THREE.CanvasTexture(canvas);
  if (THREE.sRGBEncoding !== undefined) texture.encoding = THREE.sRGBEncoding;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
};

const LabelBall = ({ label }) => {
  const map = useMemo(() => makeLabelTexture(label), [label]);
  return <BallMesh map={map} />;
};

const BallCanvas = ({ icon, name }) => {
  return (
    <Canvas frameloop="always" gl={{ preserveDrawingBuffer: true }}>
      <Suspense fallback={<Loader />}>
        <OrbitControls enableZoom={false} position0={0} />
        {icon ? <ImageBall imgUrl={icon} /> : <LabelBall label={name} />}
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default BallCanvas;
