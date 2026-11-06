'use client';

import { useState, useRef } from 'react';
import * as THREE from 'three';
import { GameCanvas3D, type Canvas3DInitContext } from '../GameCanvas3D';
import { soundEffects } from '@/lib/games/sound';
import { Search, FileText, CheckCircle2, HelpCircle } from 'lucide-react';

interface WordDetectiveProps {
  levelData: any;
  onSuccess: () => void;
  onMistake?: () => void;
}

export function WordDetective3D({ levelData, onSuccess, onMistake }: WordDetectiveProps) {
  const caseTitle = levelData?.caseTitle || 'The Case of the Missing Synonym';
  const clueSentence = levelData?.clue || 'The detective found a "meticulous" clue. Which word means the same?';
  const options = levelData?.options || [
    { text: 'Extremely careful and precise', isCorrect: true },
    { text: 'Hurried and careless', isCorrect: false },
    { text: 'Loud and aggressive', isCorrect: false },
    { text: 'Old and dusty', isCorrect: false },
  ];
  const explanation = levelData?.explanation || '"Meticulous" means showing great attention to detail; very careful and precise.';

  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSolved, setIsSolved] = useState(false);

  const glassMeshRef = useRef<THREE.Group | null>(null);

  const initScene = ({ scene, camera }: Canvas3DInitContext) => {
    scene.background = new THREE.Color(0x0f172a);

    // Warm atmospheric detective office lighting
    const ambient = new THREE.AmbientLight(0xffedd5, 0.5);
    scene.add(ambient);

    const deskLamp = new THREE.PointLight(0xfef08a, 2.2, 25);
    deskLamp.position.set(-2, 4.5, 0);
    scene.add(deskLamp);

    // 1. Mahogany Desk
    const deskGeo = new THREE.BoxGeometry(12, 0.6, 6);
    const deskMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.3 });
    const desk = new THREE.Mesh(deskGeo, deskMat);
    desk.position.set(0, 2, 0);
    scene.add(desk);

    // Desk Legs
    [-5, 5].forEach((x) => {
      [-2.4, 2.4].forEach((z) => {
        const legGeo = new THREE.CylinderGeometry(0.2, 0.2, 2, 8);
        const legMat = new THREE.MeshStandardMaterial({ color: 0x27170a });
        const leg = new THREE.Mesh(legGeo, legMat);
        leg.position.set(x, 1, z);
        scene.add(leg);
      });
    });

    // 2. Vintage Banker's Desk Lamp
    const lampGroup = new THREE.Group();
    lampGroup.position.set(-3.5, 2.3, -1);

    const lampBaseGeo = new THREE.CylinderGeometry(0.5, 0.6, 0.2, 16);
    const lampBaseMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.8 });
    const lampBase = new THREE.Mesh(lampBaseGeo, lampBaseMat);
    lampGroup.add(lampBase);

    const shadeGeo = new THREE.CylinderGeometry(0.4, 0.8, 0.5, 16);
    const shadeMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.2 });
    const shade = new THREE.Mesh(shadeGeo, shadeMat);
    shade.position.set(0, 1.2, 0);
    shade.rotation.z = 0.2;
    lampGroup.add(shade);

    scene.add(lampGroup);

    // 3. Case File Dossier Folder
    const folderGeo = new THREE.BoxGeometry(2.4, 0.1, 3.2);
    const folderMat = new THREE.MeshStandardMaterial({ color: 0xca8a04 });
    const folder = new THREE.Mesh(folderGeo, folderMat);
    folder.position.set(1, 2.35, 0);
    folder.rotation.y = 0.15;
    scene.add(folder);

    // 4. 3D Magnifying Glass
    const glassGroup = new THREE.Group();
    glassGroup.position.set(-0.5, 2.8, 0.5);

    const rimGeo = new THREE.TorusGeometry(0.9, 0.08, 16, 32);
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.9 });
    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.rotation.x = Math.PI / 2;
    glassGroup.add(rim);

    const lensGeo = new THREE.CylinderGeometry(0.85, 0.85, 0.04, 32);
    const lensMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.35,
      roughness: 0.1,
    });
    const lens = new THREE.Mesh(lensGeo, lensMat);
    glassGroup.add(lens);

    const handleGeo = new THREE.CylinderGeometry(0.1, 0.12, 1.4, 12);
    const handleMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.5 });
    const handle = new THREE.Mesh(handleGeo, handleMat);
    handle.position.set(0, 0, 1.4);
    handle.rotation.x = Math.PI / 2;
    glassGroup.add(handle);

    scene.add(glassGroup);
    glassMeshRef.current = glassGroup;

    camera.position.set(0, 6.5, 7.5);
    camera.lookAt(0, 2.5, 0);
  };

  const handleFrame = (delta: number, elapsed: number) => {
    // Magnifying glass gentle inspection hovering
    if (glassMeshRef.current) {
      glassMeshRef.current.position.y = 2.8 + Math.sin(elapsed * 2) * 0.1;
      glassMeshRef.current.rotation.y = Math.sin(elapsed * 1.5) * 0.1;
    }
  };

  const checkOption = (idx: number) => {
    if (isSolved) return;
    setSelectedIdx(idx);
    soundEffects.playClick();

    if (options[idx].isCorrect) {
      setIsSolved(true);
      soundEffects.playVictoryFanfare();
      setFeedback(`CASE SOLVED! Outstanding detective work. ${explanation}`);
      setTimeout(() => {
        onSuccess();
      }, 1600);
    } else {
      soundEffects.playIncorrect();
      setFeedback(`Clue mismatch! "${options[idx].text}" is not the right meaning. Inspect again!`);
      if (onMistake) onMistake();
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <GameCanvas3D onInit={initScene} onFrame={handleFrame} />

      {/* Floating Case Brief & Options */}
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
          flexDirection: 'column',
          gap: 12,
          border: '1px solid rgba(217, 119, 6, 0.3)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Search size={18} color="#f59e0b" />
          <span style={{ fontWeight: 800, fontSize: 15, color: '#fcd34d' }}>{caseTitle}</span>
        </div>
        <div style={{ fontSize: 13, color: '#ffffff', fontWeight: 600 }}>{clueSentence}</div>

        {/* Clue Option Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 8 }}>
          {options.map((opt: any, idx: number) => {
            const isSel = selectedIdx === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => checkOption(idx)}
                style={{
                  padding: '10px 14px',
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 600,
                  border: isSel ? '2px solid #f59e0b' : '1px solid #334155',
                  background: isSel ? '#78350f' : '#1e293b',
                  color: isSel ? '#fef08a' : '#f1f5f9',
                  cursor: isSolved ? 'default' : 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.15s ease',
                }}
              >
                🔎 {opt.text}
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
            background: isSolved ? 'rgba(22, 101, 52, 0.95)' : 'rgba(153, 27, 27, 0.95)',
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

