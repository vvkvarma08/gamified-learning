'use client';

import { useState, useRef } from 'react';
import * as THREE from 'three';
import { GameCanvas3D, type Canvas3DInitContext } from '../GameCanvas3D';
import { soundEffects } from '@/lib/games/sound';
import { Activity, Heart, Eye, Sparkles, CheckCircle2 } from 'lucide-react';

interface HumanBodyProps {
  levelData: any;
  onSuccess: () => void;
  onMistake?: () => void;
}

export function HumanBodyExplorer3D({ levelData, onSuccess, onMistake }: HumanBodyProps) {
  const challengeQuestion = levelData?.question || 'Which organ pumps oxygenated blood throughout the human body?';
  const targetOrganKey = levelData?.targetOrgan || 'heart';
  const explanation = levelData?.explanation || 'The Heart contracts ~70 times/min pumping blood through arteries and veins.';

  const organsList = [
    { key: 'brain', name: 'Brain', emoji: '🧠', pos: [0, 6.2, 0], color: 0xf472b6 },
    { key: 'lungs', name: 'Lungs', emoji: '🫁', pos: [0, 4.0, 0], color: 0x60a5fa },
    { key: 'heart', name: 'Heart', emoji: '❤️', pos: [-0.4, 3.8, 0.4], color: 0xef4444 },
    { key: 'stomach', name: 'Stomach', emoji: '🥣', pos: [0.5, 2.2, 0.3], color: 0xf59e0b },
    { key: 'skeleton', name: 'Spine & Ribs', emoji: '🦴', pos: [0, 3.2, -0.2], color: 0xe2e8f0 },
  ];

  const [selectedOrgan, setSelectedOrgan] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const heartMeshRef = useRef<THREE.Mesh | null>(null);
  const lungsGroupRef = useRef<THREE.Group | null>(null);
  const organMeshes = useRef<Map<string, THREE.Object3D>>(new Map());

  const initScene = ({ scene, camera }: Canvas3DInitContext) => {
    scene.background = new THREE.Color(0x0a0f1d);

    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0x38bdf8, 1.2);
    keyLight.position.set(5, 10, 8);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xa855f7, 1.5, 20);
    rimLight.position.set(-5, 5, -5);
    scene.add(rimLight);

    // 1. Semi-transparent Holographic Human Body Silhouette
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.15,
      roughness: 0.2,
      wireframe: true,
    });

    // Head
    const headGeo = new THREE.SphereGeometry(1.2, 16, 16);
    const head = new THREE.Mesh(headGeo, bodyMat);
    head.position.set(0, 6.2, 0);
    scene.add(head);

    // Torso
    const torsoGeo = new THREE.CylinderGeometry(1.4, 1.1, 4.5, 16);
    const torso = new THREE.Mesh(torsoGeo, bodyMat);
    torso.position.set(0, 3.4, 0);
    scene.add(torso);

    // 2. Anatomical Organs
    // Brain
    const brainGeo = new THREE.SphereGeometry(0.8, 20, 20);
    const brainMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.5 });
    const brain = new THREE.Mesh(brainGeo, brainMat);
    brain.position.set(0, 6.2, 0);
    brain.name = 'brain';
    scene.add(brain);
    organMeshes.current.set('brain', brain);

    // Lungs (Left & Right lobes)
    const lungsGroup = new THREE.Group();
    lungsGroup.position.set(0, 4.0, 0);

    const lungGeo = new THREE.ConeGeometry(0.8, 1.8, 16);
    const lungMat = new THREE.MeshStandardMaterial({ color: 0x60a5fa, roughness: 0.6 });

    const leftLung = new THREE.Mesh(lungGeo, lungMat);
    leftLung.position.set(-0.9, 0, 0);
    leftLung.rotation.z = 0.2;
    lungsGroup.add(leftLung);

    const rightLung = new THREE.Mesh(lungGeo, lungMat);
    rightLung.position.set(0.9, 0, 0);
    rightLung.rotation.z = -0.2;
    lungsGroup.add(rightLung);

    lungsGroup.name = 'lungs';
    scene.add(lungsGroup);
    lungsGroupRef.current = lungsGroup;
    organMeshes.current.set('lungs', lungsGroup);

    // Heart (Anatomical cardio shape)
    const heartGeo = new THREE.DodecahedronGeometry(0.65, 1);
    const heartMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0x991b1b,
      emissiveIntensity: 0.5,
      roughness: 0.3,
    });
    const heart = new THREE.Mesh(heartGeo, heartMat);
    heart.position.set(-0.35, 3.8, 0.4);
    heart.name = 'heart';
    scene.add(heart);
    heartMeshRef.current = heart;
    organMeshes.current.set('heart', heart);

    // Stomach
    const stomachGeo = new THREE.TorusGeometry(0.6, 0.3, 12, 24, Math.PI * 0.9);
    const stomachMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4 });
    const stomach = new THREE.Mesh(stomachGeo, stomachMat);
    stomach.position.set(0.4, 2.2, 0.3);
    stomach.rotation.z = Math.PI * 0.3;
    stomach.name = 'stomach';
    scene.add(stomach);
    organMeshes.current.set('stomach', stomach);

    // Camera
    camera.position.set(0, 4.2, 8.5);
    camera.lookAt(0, 4.0, 0);
  };

  const handleFrame = (delta: number, elapsed: number) => {
    // Heart rhythmic pulsing (systole & diastole)
    if (heartMeshRef.current) {
      const pulse = 1 + 0.12 * Math.sin(elapsed * 7) * Math.sin(elapsed * 7);
      heartMeshRef.current.scale.set(pulse, pulse, pulse);
    }

    // Lungs breathing expansion
    if (lungsGroupRef.current) {
      const breath = 1 + 0.08 * Math.sin(elapsed * 2.2);
      lungsGroupRef.current.scale.set(breath, breath, breath);
    }
  };

  const selectOrgan = (key: string) => {
    if (isAnswered) return;
    setSelectedOrgan(key);
    soundEffects.playClick();

    if (key === targetOrganKey) {
      setIsAnswered(true);
      soundEffects.playVictoryFanfare();
      setFeedback(`CORRECT! ${explanation}`);
      setTimeout(() => {
        onSuccess();
      }, 1600);
    } else {
      soundEffects.playIncorrect();
      setFeedback(`Not quite! That is the ${organsList.find((o) => o.key === key)?.name}. Try again!`);
      if (onMistake) onMistake();
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <GameCanvas3D onInit={initScene} onFrame={handleFrame} />

      {/* Floating Organ Inspection HUD */}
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
          border: '1px solid rgba(244, 114, 182, 0.25)',
        }}
      >
        <div style={{ flex: '1 1 300px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <Activity size={18} color="#ef4444" />
            <span style={{ fontWeight: 800, fontSize: 15, color: '#fbcfe8' }}>Anatomy Challenge</span>
          </div>
          <div style={{ fontSize: 13, color: '#ffffff', fontWeight: 600 }}>{challengeQuestion}</div>
        </div>

        {/* Organ Selector Chips */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          {organsList.map((org) => {
            const isSelected = selectedOrgan === org.key;
            return (
              <button
                key={org.key}
                type="button"
                onClick={() => selectOrgan(org.key)}
                style={{
                  padding: '8px 14px',
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 700,
                  border: isSelected ? '2px solid #ef4444' : '1px solid #334155',
                  background: isSelected ? '#7f1d1d' : '#1e293b',
                  color: isSelected ? '#fecaca' : '#e2e8f0',
                  cursor: isAnswered ? 'default' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span>{org.emoji}</span>
                <span>{org.name}</span>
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
            background: isAnswered ? 'rgba(22, 101, 52, 0.95)' : 'rgba(153, 27, 27, 0.95)',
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

