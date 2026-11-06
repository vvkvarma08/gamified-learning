'use client';

import { useState, useRef } from 'react';
import * as THREE from 'three';
import { GameCanvas3D, type Canvas3DInitContext } from '../GameCanvas3D';
import { soundEffects } from '@/lib/games/sound';
import { Globe, MapPin, Compass, CheckCircle2 } from 'lucide-react';

interface WorldExplorerProps {
  levelData: any;
  onSuccess: () => void;
  onMistake?: () => void;
}

export function WorldExplorer3D({ levelData, onSuccess, onMistake }: WorldExplorerProps) {
  const challengeTitle = levelData?.title || 'Locate the Equator & Tropical Zone';
  const geoQuestion =
    levelData?.question ||
    'Which imaginary geographic line divides Earth into the Northern and Southern Hemispheres at 0° latitude?';
  const targetKey = levelData?.targetGeo || 'equator';
  const explanation =
    levelData?.explanation ||
    'The Equator is the 0° latitude circle where the Sun stays highest throughout the year, creating warm tropical climates.';

  const locations = [
    { key: 'equator', name: 'The Equator (0° Latitude)', lat: 0, lon: 0, color: 0xef4444 },
    { key: 'prime-meridian', name: 'Prime Meridian (0° Longitude)', lat: 51, lon: 0, color: 0x38bdf8 },
    { key: 'tropic-cancer', name: 'Tropic of Cancer (23.5° N)', lat: 23.5, lon: 60, color: 0xf59e0b },
    { key: 'south-pole', name: 'South Pole (90° S)', lat: -90, lon: 0, color: 0xa855f7 },
  ];

  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isFound, setIsFound] = useState(false);

  const globeGroupRef = useRef<THREE.Group | null>(null);
  const pinMeshRef = useRef<THREE.Mesh | null>(null);

  const initScene = ({ scene, camera }: Canvas3DInitContext) => {
    scene.background = new THREE.Color(0x020617); // Deep space

    const ambient = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight(0xffedd5, 1.4);
    sun.position.set(20, 15, 20);
    scene.add(sun);

    // 1. Globe Group (Earth + Atmosphere + Lines)
    const globeGroup = new THREE.Group();

    // Ocean Sphere
    const oceanGeo = new THREE.SphereGeometry(5, 48, 48);
    const oceanMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      roughness: 0.2,
      metalness: 0.1,
    });
    const ocean = new THREE.Mesh(oceanGeo, oceanMat);
    globeGroup.add(ocean);

    // Continents Landmass Shapes (Low-poly stylized continents)
    const landColors = [0x16a34a, 0x15803d, 0x166534];
    for (let i = 0; i < 18; i++) {
      const landGeo = new THREE.DodecahedronGeometry(1.6 + Math.random() * 0.8, 1);
      const landMat = new THREE.MeshStandardMaterial({
        color: landColors[i % landColors.length],
        roughness: 0.8,
      });
      const land = new THREE.Mesh(landGeo, landMat);
      const phi = Math.random() * Math.PI;
      const theta = Math.random() * Math.PI * 2;
      land.position.setFromSphericalCoords(4.8, phi, theta);
      globeGroup.add(land);
    }

    // Latitude & Longitude Wire Grid
    const gridGeo = new THREE.SphereGeometry(5.08, 24, 12);
    const gridMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    const grid = new THREE.Mesh(gridGeo, gridMat);
    globeGroup.add(grid);

    // Glowing Equator Ring (0° Latitude)
    const eqGeo = new THREE.RingGeometry(5.15, 5.25, 64);
    const eqMat = new THREE.MeshBasicMaterial({
      color: 0xef4444,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.7,
    });
    const eq = new THREE.Mesh(eqGeo, eqMat);
    eq.rotation.x = Math.PI / 2;
    globeGroup.add(eq);

    // Atmospheric Glow
    const atmosGeo = new THREE.SphereGeometry(5.4, 32, 32);
    const atmosMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.1,
      side: THREE.BackSide,
    });
    const atmos = new THREE.Mesh(atmosGeo, atmosMat);
    globeGroup.add(atmos);

    scene.add(globeGroup);
    globeGroupRef.current = globeGroup;

    // Pin marker
    const pinGeo = new THREE.ConeGeometry(0.3, 1, 16);
    const pinMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xd97706 });
    const pin = new THREE.Mesh(pinGeo, pinMat);
    pin.position.set(0, 5.5, 0);
    globeGroup.add(pin);
    pinMeshRef.current = pin;

    camera.position.set(0, 4, 13);
    camera.lookAt(0, 0, 0);
  };

  const handleFrame = (delta: number) => {
    if (globeGroupRef.current) {
      globeGroupRef.current.rotation.y += delta * 0.25;
    }
  };

  const selectLocation = (key: string) => {
    if (isFound) return;
    setSelectedKey(key);
    soundEffects.playClick();

    if (key === targetKey) {
      setIsFound(true);
      soundEffects.playVictoryFanfare();
      setFeedback(`COORDINATE CONFIRMED! ${explanation}`);
      setTimeout(() => {
        onSuccess();
      }, 1600);
    } else {
      soundEffects.playIncorrect();
      setFeedback(`Incorrect geographical marker. Inspect latitude and hemisphere orientation!`);
      if (onMistake) onMistake();
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <GameCanvas3D onInit={initScene} onFrame={handleFrame} />

      {/* Floating Geography HUD */}
      <div
        style={{
          position: 'absolute',
          bottom: 16,
          left: 16,
          right: 16,
          background: 'rgba(15, 23, 42, 0.94)',
          backdropFilter: 'blur(12px)',
          borderRadius: 16,
          padding: '16px 20px',
          color: '#ffffff',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          border: '1px solid rgba(56, 189, 248, 0.3)',
        }}
      >
        <div style={{ flex: '1 1 280px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <Globe size={18} color="#38bdf8" />
            <span style={{ fontWeight: 800, fontSize: 15, color: '#bae6fd' }}>{challengeTitle}</span>
          </div>
          <div style={{ fontSize: 13, color: '#ffffff', fontWeight: 600 }}>{geoQuestion}</div>
        </div>

        {/* Geographic Markers */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          {locations.map((loc) => {
            const isSel = selectedKey === loc.key;
            return (
              <button
                key={loc.key}
                type="button"
                onClick={() => selectLocation(loc.key)}
                style={{
                  padding: '8px 14px',
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 700,
                  border: isSel ? '2px solid #38bdf8' : '1px solid #334155',
                  background: isSel ? '#0369a1' : '#1e293b',
                  color: isSel ? '#e0f2fe' : '#f1f5f9',
                  cursor: isFound ? 'default' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <MapPin size={14} color={isSel ? '#38bdf8' : '#94a3b8'} />
                <span>{loc.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {feedback && (
        <div
          style={{
            position: 'absolute',
            top: 16,
            left: '50%',
            transform: 'translateX(-50%)',
            background: isFound ? 'rgba(22, 101, 52, 0.95)' : 'rgba(153, 27, 27, 0.95)',
            color: '#ffffff',
            padding: '10px 20px',
            borderRadius: 30,
            fontWeight: 800,
            fontSize: 14,
            boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
            maxWidth: '90%',
            textAlign: 'center',
          }}
        >
          {feedback}
        </div>
      )}
    </div>
  );
}

