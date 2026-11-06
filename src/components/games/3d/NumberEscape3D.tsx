'use client';

import { useState, useRef } from 'react';
import * as THREE from 'three';
import { GameCanvas3D, type Canvas3DInitContext } from '../GameCanvas3D';
import { soundEffects } from '@/lib/games/sound';
import { KeyRound, ShieldAlert, CheckCircle2, Unlock } from 'lucide-react';

interface NumberEscapeProps {
  levelData: any;
  onSuccess: () => void;
  onMistake?: () => void;
}

export function NumberEscape3D({ levelData, onSuccess, onMistake }: NumberEscapeProps) {
  const challengeTitle = levelData?.challenge || 'Find the Prime Factors of 42';
  const targetCondition = levelData?.condition || 'Select crystals that multiply to 42: (2 × 3 × 7)';
  const crystals = levelData?.crystals || [
    { id: 'c1', val: 2, isCorrect: true },
    { id: 'c2', val: 3, isCorrect: true },
    { id: 'c3', val: 4, isCorrect: false },
    { id: 'c4', val: 5, isCorrect: false },
    { id: 'c5', val: 7, isCorrect: true },
    { id: 'c6', val: 9, isCorrect: false },
  ];

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const crystalMeshes = useRef<Map<string, THREE.Mesh>>(new Map());
  const laserBeams = useRef<THREE.Mesh[]>([]);

  const initScene = ({ scene, camera }: Canvas3DInitContext) => {
    // 1. Cyber Chamber Room
    scene.background = new THREE.Color(0x090d16);

    const ambient = new THREE.AmbientLight(0x38bdf8, 0.4);
    scene.add(ambient);

    const pointLight = new THREE.PointLight(0xa855f7, 2, 50);
    pointLight.position.set(0, 10, 0);
    scene.add(pointLight);

    // Floor with cyber hexagonal pattern
    const floorGeo = new THREE.CylinderGeometry(18, 18, 0.4, 6);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x1e1b4b,
      roughness: 0.2,
      metalness: 0.8,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = -0.2;
    scene.add(floor);

    // 2. Escape Laser Gate in the background
    const gateFrameGeo = new THREE.BoxGeometry(10, 10, 0.6);
    const gateFrameMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.9 });
    const gateFrame = new THREE.Mesh(gateFrameGeo, gateFrameMat);
    gateFrame.position.set(0, 5, -12);
    scene.add(gateFrame);

    // Glowing Laser Beams
    const beamColors = [0xef4444, 0xef4444, 0xef4444, 0xef4444];
    laserBeams.current = [];
    [-3, -1, 1, 3].forEach((posX, idx) => {
      const beamGeo = new THREE.CylinderGeometry(0.08, 0.08, 9, 12);
      const beamMat = new THREE.MeshBasicMaterial({
        color: beamColors[idx],
        transparent: true,
        opacity: 0.85,
      });
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.position.set(posX, 5, -11.8);
      scene.add(beam);
      laserBeams.current.push(beam);
    });

    // 3. Floating 3D Number Crystals arranged in semicircle
    crystalMeshes.current.clear();
    const radius = 8;
    crystals.forEach((c: any, idx: number) => {
      const angle = Math.PI * 0.2 + (idx / (crystals.length - 1)) * (Math.PI * 0.6);
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * (radius * 0.7) - 3;

      // Pedestal
      const pedGeo = new THREE.CylinderGeometry(0.7, 0.9, 2, 8);
      const pedMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7 });
      const ped = new THREE.Mesh(pedGeo, pedMat);
      ped.position.set(x, 1, z);
      scene.add(ped);

      // Glowing Polyhedral Crystal
      const cryGeo = new THREE.OctahedronGeometry(0.8, 0);
      const cryMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.4,
        roughness: 0.1,
        metalness: 0.9,
      });
      const crystal = new THREE.Mesh(cryGeo, cryMat);
      crystal.position.set(x, 2.8, z);
      crystal.name = c.id;
      scene.add(crystal);
      crystalMeshes.current.set(c.id, crystal);
    });

    camera.position.set(0, 7, 14);
    camera.lookAt(0, 3, -4);
  };

  const handleFrame = (delta: number, elapsed: number) => {
    // Spin crystals slowly
    crystalMeshes.current.forEach((mesh) => {
      mesh.rotation.y += delta * 1.2;
      mesh.rotation.x = Math.sin(elapsed * 2) * 0.15;
    });

    // Pulse laser beams
    laserBeams.current.forEach((beam, i) => {
      if (beam.material instanceof THREE.MeshBasicMaterial) {
        beam.material.opacity = isUnlocked ? 0 : 0.6 + Math.sin(elapsed * 8 + i) * 0.3;
      }
    });
  };

  const handleCrystalClick = (id: string) => {
    if (isUnlocked) return;
    soundEffects.playClick();

    const alreadySelected = selectedIds.includes(id);
    const newSelected = alreadySelected
      ? selectedIds.filter((item) => item !== id)
      : [...selectedIds, id];

    setSelectedIds(newSelected);

    // Update 3D crystal color
    const mesh = crystalMeshes.current.get(id);
    if (mesh && mesh.material instanceof THREE.MeshStandardMaterial) {
      if (!alreadySelected) {
        mesh.material.color.setHex(0xfacc15); // Golden selected
        mesh.material.emissive.setHex(0xd97706);
        mesh.material.emissiveIntensity = 0.8;
      } else {
        mesh.material.color.setHex(0x38bdf8); // Reset blue
        mesh.material.emissive.setHex(0x0284c7);
        mesh.material.emissiveIntensity = 0.4;
      }
    }
  };

  const verifySolution = () => {
    const requiredIds = crystals.filter((c: any) => c.isCorrect).map((c: any) => c.id);
    const isCorrect =
      requiredIds.length === selectedIds.length &&
      requiredIds.every((id: string) => selectedIds.includes(id));

    if (isCorrect) {
      setIsUnlocked(true);
      soundEffects.playVictoryFanfare();
      setFeedback('CYBER VAULT UNLOCKED! Laser security deactivated.');

      // Deactivate lasers
      laserBeams.current.forEach((beam) => {
        if (beam.material instanceof THREE.MeshBasicMaterial) {
          beam.material.opacity = 0;
        }
      });

      setTimeout(() => {
        onSuccess();
      }, 1500);
    } else {
      soundEffects.playIncorrect();
      setFeedback('Incorrect combination! Check factors and equation balance.');
      if (onMistake) onMistake();
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <GameCanvas3D onInit={initScene} onFrame={handleFrame} />

      {/* Floating Instructions & Crystal Selector HUD */}
      <div
        style={{
          position: 'absolute',
          bottom: 16,
          left: 16,
          right: 16,
          background: 'rgba(15, 23, 42, 0.92)',
          backdropFilter: 'blur(12px)',
          borderRadius: 16,
          padding: '16px 20px',
          color: '#ffffff',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          border: '1px solid rgba(56, 189, 248, 0.25)',
        }}
      >
        <div style={{ flex: '1 1 260px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <KeyRound size={18} color="#38bdf8" />
            <span style={{ fontWeight: 800, fontSize: 15, color: '#38bdf8' }}>{challengeTitle}</span>
          </div>
          <div style={{ fontSize: 12, color: '#94a3b8' }}>{targetCondition}</div>
        </div>

        {/* Crystal Number Pills */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          {crystals.map((c: any) => {
            const isSel = selectedIds.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => handleCrystalClick(c.id)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 10,
                  fontSize: 14,
                  fontWeight: 800,
                  border: isSel ? '2px solid #facc15' : '1px solid #334155',
                  background: isSel ? '#854d0e' : '#1e293b',
                  color: isSel ? '#fef08a' : '#e2e8f0',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                💎 {c.val}
              </button>
            );
          })}

          <button
            type="button"
            onClick={verifySolution}
            disabled={selectedIds.length === 0 || isUnlocked}
            style={{
              padding: '10px 20px',
              borderRadius: 12,
              background: isUnlocked ? '#16a34a' : 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
              color: '#ffffff',
              border: 'none',
              fontWeight: 800,
              fontSize: 13,
              cursor: selectedIds.length === 0 || isUnlocked ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 4px 12px rgba(2, 132, 199, 0.4)',
            }}
          >
            {isUnlocked ? <Unlock size={16} /> : <CheckCircle2 size={16} />}
            {isUnlocked ? 'Unlocked!' : 'Verify Key'}
          </button>
        </div>
      </div>

      {feedback && (
        <div
          style={{
            position: 'absolute',
            top: 16,
            left: '50%',
            transform: 'translateX(-50%)',
            background: isUnlocked ? 'rgba(22, 101, 52, 0.95)' : 'rgba(153, 27, 27, 0.95)',
            color: '#ffffff',
            padding: '10px 20px',
            borderRadius: 30,
            fontWeight: 800,
            fontSize: 14,
            boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
          }}
        >
          {feedback}
        </div>
      )}
    </div>
  );
}

