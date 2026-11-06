'use client';

import { useState, useRef } from 'react';
import * as THREE from 'three';
import { GameCanvas3D, type Canvas3DInitContext } from '../GameCanvas3D';
import { soundEffects } from '@/lib/games/sound';
import { Landmark, Castle, Sparkles, CheckCircle2 } from 'lucide-react';

interface CivBuilderProps {
  levelData: any;
  onSuccess: () => void;
  onMistake?: () => void;
}

export function CivilizationBuilder3D({ levelData, onSuccess, onMistake }: CivBuilderProps) {
  const challengeTitle = levelData?.title || 'Construct the Harappan Granary & Drainage System';
  const civicPrompt =
    levelData?.prompt ||
    'Which ancient architectural achievement made the Indus Valley Civilization famous for public health and urban planning?';
  const targetKey = levelData?.targetStructure || 'drainage';
  const explanation =
    levelData?.explanation ||
    'Harappan cities featured advanced covered brick drainage networks and massive granaries for food security.';

  const structures = [
    { key: 'drainage', name: 'Covered Drainage & Granary', emoji: '🏛️', color: 0xb45309 },
    { key: 'pyramid', name: 'Step Pyramid Monument', emoji: '🔺', color: 0xd97706 },
    { key: 'aqueduct', name: 'Arched Aqueduct Bridge', emoji: '🌉', color: 0x64748b },
    { key: 'barracks', name: 'Heavy Military Fortress', emoji: '⚔️', color: 0x334155 },
  ];

  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isBuilt, setIsBuilt] = useState(false);

  const cityGroupRef = useRef<THREE.Group | null>(null);

  const initScene = ({ scene, camera }: Canvas3DInitContext) => {
    scene.background = new THREE.Color(0x78716c); // Warm earthen sky

    const ambient = new THREE.AmbientLight(0xffedd5, 0.7);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight(0xffedd5, 1.3);
    sun.position.set(16, 25, 15);
    scene.add(sun);

    // 1. Isometric River Valley Terrain
    const valleyGeo = new THREE.BoxGeometry(22, 1, 22);
    const valleyMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.9 });
    const valley = new THREE.Mesh(valleyGeo, valleyMat);
    valley.position.y = -0.5;
    scene.add(valley);

    // River Channel cutting through city
    const riverGeo = new THREE.BoxGeometry(4, 1.1, 22);
    const riverMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.2 });
    const river = new THREE.Mesh(riverGeo, riverMat);
    river.position.set(-6, -0.4, 0);
    scene.add(river);

    // 2. City Foundation Grid
    const cityGroup = new THREE.Group();
    cityGroup.position.set(2, 0, 0);

    // Initial basic homes
    [-3, 3].forEach((x) => {
      [-3, 3].forEach((z) => {
        const houseGeo = new THREE.BoxGeometry(2, 1.6, 2);
        const houseMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.6 });
        const house = new THREE.Mesh(houseGeo, houseMat);
        house.position.set(x, 0.8, z);
        cityGroup.add(house);
      });
    });

    scene.add(cityGroup);
    cityGroupRef.current = cityGroup;

    // Isometric Camera View
    camera.position.set(18, 18, 18);
    camera.lookAt(0, 1, 0);
  };

  const handleFrame = (delta: number, elapsed: number) => {
    if (cityGroupRef.current) {
      cityGroupRef.current.rotation.y = Math.sin(elapsed * 0.2) * 0.05;
    }
  };

  const constructStructure = (key: string) => {
    if (isBuilt) return;
    setSelectedKey(key);
    soundEffects.playClick();

    if (key === targetKey) {
      setIsBuilt(true);
      soundEffects.playVictoryFanfare();
      setFeedback(`CIVILIZATION FLOURISHES! ${explanation}`);

      // Spawn 3D Monument in the city center
      if (cityGroupRef.current) {
        const monGeo = new THREE.BoxGeometry(3.5, 3.2, 3.5);
        const monMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3 });
        const monument = new THREE.Mesh(monGeo, monMat);
        monument.position.set(0, 1.6, 0);
        cityGroupRef.current.add(monument);
      }

      setTimeout(() => {
        onSuccess();
      }, 1600);
    } else {
      soundEffects.playIncorrect();
      setFeedback(`This infrastructure did not solve the primary urban sanitation and civic challenge. Try again!`);
      if (onMistake) onMistake();
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <GameCanvas3D onInit={initScene} onFrame={handleFrame} />

      {/* Floating Civic Builder HUD */}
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
          border: '1px solid rgba(245, 158, 11, 0.3)',
        }}
      >
        <div style={{ flex: '1 1 280px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <Landmark size={18} color="#f59e0b" />
            <span style={{ fontWeight: 800, fontSize: 15, color: '#fde68a' }}>{challengeTitle}</span>
          </div>
          <div style={{ fontSize: 13, color: '#ffffff', fontWeight: 600 }}>{civicPrompt}</div>
        </div>

        {/* Structure Placement Cards */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          {structures.map((s) => {
            const isSel = selectedKey === s.key;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => constructStructure(s.key)}
                style={{
                  padding: '8px 14px',
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 700,
                  border: isSel ? '2px solid #f59e0b' : '1px solid #334155',
                  background: isSel ? '#78350f' : '#1e293b',
                  color: isSel ? '#fef08a' : '#f1f5f9',
                  cursor: isBuilt ? 'default' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span>{s.emoji}</span>
                <span>{s.name}</span>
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
            background: isBuilt ? 'rgba(22, 101, 52, 0.95)' : 'rgba(153, 27, 27, 0.95)',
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

