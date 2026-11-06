'use client';

import { useState, useRef } from 'react';
import * as THREE from 'three';
import { GameCanvas3D, type Canvas3DInitContext } from '../GameCanvas3D';
import { soundEffects } from '@/lib/games/sound';
import { Compass, BookOpen, Sparkles, CheckCircle2 } from 'lucide-react';

interface StoryAdventureProps {
  levelData: any;
  onSuccess: () => void;
  onMistake?: () => void;
}

export function StoryAdventure3D({ levelData, onSuccess, onMistake }: StoryAdventureProps) {
  const storyChapter = levelData?.chapter || 'The Secret of Whispering Island';
  const narrativePassage =
    levelData?.passage ||
    'The ancient parchment revealed three ancient doors guarded by stone glyphs. Which action demonstrates empathy and wisdom?';
  const choices = levelData?.choices || [
    { text: 'Offer fresh water to the tired mountain traveler', isCorrect: true },
    { text: 'Smash through the stone gate with brute force', isCorrect: false },
    { text: 'Take all the gold coins and run away alone', isCorrect: false },
  ];
  const moralLesson = levelData?.lesson || 'True courage and wisdom are demonstrated through kindness, empathy, and helping others.';

  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);

  const chestLidRef = useRef<THREE.Mesh | null>(null);

  const initScene = ({ scene, camera }: Canvas3DInitContext) => {
    scene.background = new THREE.Color(0x38bdf8); // Sky blue

    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight(0xfef08a, 1.2);
    sun.position.set(15, 20, 10);
    scene.add(sun);

    // 1. Ocean Water Plane
    const oceanGeo = new THREE.PlaneGeometry(80, 80);
    const oceanMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      roughness: 0.1,
      metalness: 0.4,
    });
    const ocean = new THREE.Mesh(oceanGeo, oceanMat);
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.y = -0.1;
    scene.add(ocean);

    // 2. Enchanted Island (sand beach & green hill)
    const islandGeo = new THREE.CylinderGeometry(12, 16, 2, 32);
    const islandMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.8 });
    const island = new THREE.Mesh(islandGeo, islandMat);
    island.position.y = 0.8;
    scene.add(island);

    // Sand rim
    const sandGeo = new THREE.RingGeometry(12, 16, 32);
    const sandMat = new THREE.MeshStandardMaterial({ color: 0xfde047, side: THREE.DoubleSide });
    const sand = new THREE.Mesh(sandGeo, sandMat);
    sand.rotation.x = Math.PI / 2;
    sand.position.y = 0.9;
    scene.add(sand);

    // 3. Ancient Stone Archway
    const archMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9 });
    [-2.5, 2.5].forEach((x) => {
      const pillarGeo = new THREE.BoxGeometry(0.8, 5, 0.8);
      const pillar = new THREE.Mesh(pillarGeo, archMat);
      pillar.position.set(x, 4, -4);
      scene.add(pillar);
    });
    const lintelGeo = new THREE.BoxGeometry(6.5, 0.8, 1);
    const lintel = new THREE.Mesh(lintelGeo, archMat);
    lintel.position.set(0, 6.5, -4);
    scene.add(lintel);

    // 4. Mysterious Treasure Chest
    const chestGroup = new THREE.Group();
    chestGroup.position.set(0, 2, -2);

    const boxGeo = new THREE.BoxGeometry(1.6, 0.8, 1.2);
    const boxMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.4 });
    const box = new THREE.Mesh(boxGeo, boxMat);
    chestGroup.add(box);

    // Lid
    const lidGeo = new THREE.CylinderGeometry(0.65, 0.65, 1.6, 16, 1, false, 0, Math.PI);
    const lidMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.6 });
    const lid = new THREE.Mesh(lidGeo, lidMat);
    lid.rotation.z = Math.PI / 2;
    lid.position.set(0, 0.4, 0);
    chestGroup.add(lid);
    chestLidRef.current = lid;

    scene.add(chestGroup);

    camera.position.set(0, 7, 12);
    camera.lookAt(0, 3, -1);
  };

  const handleFrame = (delta: number, elapsed: number) => {
    // If completed, open chest lid upwards
    if (isCompleted && chestLidRef.current) {
      if (chestLidRef.current.rotation.x > -Math.PI / 2.5) {
        chestLidRef.current.rotation.x -= delta * 2;
      }
    }
  };

  const selectChoice = (idx: number) => {
    if (isCompleted) return;
    setSelectedIdx(idx);
    soundEffects.playClick();

    if (choices[idx].isCorrect) {
      setIsCompleted(true);
      soundEffects.playVictoryFanfare();
      setFeedback(`CHAPTER UNLOCKED! ${moralLesson}`);
      setTimeout(() => {
        onSuccess();
      }, 1600);
    } else {
      soundEffects.playIncorrect();
      setFeedback(`That choice leads to an unexpected setback! Think about empathy and motives.`);
      if (onMistake) onMistake();
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <GameCanvas3D onInit={initScene} onFrame={handleFrame} />

      {/* Floating Story HUD */}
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
          border: '1px solid rgba(56, 189, 248, 0.3)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Compass size={18} color="#38bdf8" />
          <span style={{ fontWeight: 800, fontSize: 15, color: '#bae6fd' }}>{storyChapter}</span>
        </div>
        <div style={{ fontSize: 13, color: '#ffffff', fontWeight: 600 }}>{narrativePassage}</div>

        {/* Narrative Choices */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 8 }}>
          {choices.map((choice: any, idx: number) => {
            const isSel = selectedIdx === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => selectChoice(idx)}
                style={{
                  padding: '10px 14px',
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 600,
                  border: isSel ? '2px solid #38bdf8' : '1px solid #334155',
                  background: isSel ? '#0369a1' : '#1e293b',
                  color: isSel ? '#e0f2fe' : '#f1f5f9',
                  cursor: isCompleted ? 'default' : 'pointer',
                  textAlign: 'left',
                }}
              >
                📜 {choice.text}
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
            background: isCompleted ? 'rgba(22, 101, 52, 0.95)' : 'rgba(153, 27, 27, 0.95)',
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

