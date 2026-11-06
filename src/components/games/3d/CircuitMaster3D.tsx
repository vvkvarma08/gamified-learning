'use client';

import { useState, useRef } from 'react';
import * as THREE from 'three';
import { GameCanvas3D, type Canvas3DInitContext } from '../GameCanvas3D';
import { soundEffects } from '@/lib/games/sound';
import { Cpu, Zap, Lightbulb, CheckCircle2 } from 'lucide-react';

interface CircuitMasterProps {
  levelData: any;
  onSuccess: () => void;
  onMistake?: () => void;
}

export function CircuitMaster3D({ levelData, onSuccess, onMistake }: CircuitMasterProps) {
  const challengeTitle = levelData?.title || 'Connect the Logic Circuit';
  const gateType = levelData?.gate || 'AND'; // 'AND' | 'OR' | 'NOT'
  const objectivePrompt =
    levelData?.prompt ||
    'Power the LED using an AND gate: both Switch A and Switch B must be closed (ON).';
  const explanation =
    levelData?.explanation ||
    'An AND gate produces a HIGH (1) output only when both input signals are HIGH (1).';

  const [switchA, setSwitchA] = useState(false);
  const [switchB, setSwitchB] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isPowered, setIsPowered] = useState(false);

  // Compute logic gate output
  const gateOutput =
    gateType === 'AND'
      ? switchA && switchB
      : gateType === 'OR'
      ? switchA || switchB
      : gateType === 'NOT'
      ? !switchA
      : false;

  const ledBulbRef = useRef<THREE.Mesh | null>(null);
  const ledLightRef = useRef<THREE.PointLight | null>(null);
  const wireMatRef = useRef<THREE.MeshStandardMaterial | null>(null);

  const initScene = ({ scene, camera }: Canvas3DInitContext) => {
    scene.background = new THREE.Color(0x0f172a);

    const ambient = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambient);

    const workLamp = new THREE.DirectionalLight(0xffffff, 1.0);
    workLamp.position.set(5, 15, 10);
    scene.add(workLamp);

    // 1. Electronic Breadboard Base
    const boardGeo = new THREE.BoxGeometry(16, 0.8, 10);
    const boardMat = new THREE.MeshStandardMaterial({
      color: 0x065f46, // Classic green PCB
      roughness: 0.4,
      metalness: 0.2,
    });
    const board = new THREE.Mesh(boardGeo, boardMat);
    board.position.y = 0;
    scene.add(board);

    // 2. 9V Battery Pack
    const batteryGeo = new THREE.BoxGeometry(2.4, 2.8, 1.4);
    const batteryMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8 });
    const battery = new THREE.Mesh(batteryGeo, batteryMat);
    battery.position.set(-6, 1.8, -2.5);
    scene.add(battery);

    // Battery Terminals
    const termGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.4, 12);
    const termPos = new THREE.Mesh(termGeo, new THREE.MeshStandardMaterial({ color: 0xef4444 }));
    termPos.position.set(-5.6, 3.4, -2.5);
    scene.add(termPos);

    // 3. Logic Gate IC Chip (Center)
    const chipGeo = new THREE.BoxGeometry(3.6, 0.6, 2.2);
    const chipMat = new THREE.MeshStandardMaterial({ color: 0x020617, metalness: 0.9 });
    const chip = new THREE.Mesh(chipGeo, chipMat);
    chip.position.set(0, 0.7, 0);
    scene.add(chip);

    // 4. Output LED Bulb (Right)
    const ledGeo = new THREE.SphereGeometry(0.8, 24, 24);
    const ledMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      emissive: 0x000000,
      roughness: 0.1,
      transparent: true,
      opacity: 0.85,
    });
    const led = new THREE.Mesh(ledGeo, ledMat);
    led.position.set(5.5, 1.5, 0);
    scene.add(led);
    ledBulbRef.current = led;

    const ledLight = new THREE.PointLight(0x22c55e, 0, 15);
    ledLight.position.set(5.5, 2.2, 0);
    scene.add(ledLight);
    ledLightRef.current = ledLight;

    // 5. Conductive Wires
    const wireGeo = new THREE.CylinderGeometry(0.06, 0.06, 6, 8);
    const wireMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      emissive: 0x000000,
      metalness: 0.9,
    });
    wireMatRef.current = wireMat;

    const wire1 = new THREE.Mesh(wireGeo, wireMat);
    wire1.rotation.z = Math.PI / 2;
    wire1.position.set(-3, 0.45, -1);
    scene.add(wire1);

    const wire2 = new THREE.Mesh(wireGeo, wireMat);
    wire2.rotation.z = Math.PI / 2;
    wire2.position.set(2.8, 0.45, 0);
    scene.add(wire2);

    camera.position.set(0, 12, 12);
    camera.lookAt(0, 1, 0);
  };

  const handleFrame = (delta: number) => {
    // Animate LED glow depending on gateOutput
    if (ledBulbRef.current && ledLightRef.current && wireMatRef.current) {
      if (gateOutput) {
        ledBulbRef.current.material = new THREE.MeshStandardMaterial({
          color: 0x4ade80,
          emissive: 0x22c55e,
          emissiveIntensity: 1.2,
        });
        ledLightRef.current.intensity = 3;
        wireMatRef.current.emissive.setHex(0x38bdf8);
        wireMatRef.current.emissiveIntensity = 0.8;
      } else {
        ledBulbRef.current.material = new THREE.MeshStandardMaterial({
          color: 0x475569,
          emissive: 0x000000,
          roughness: 0.2,
        });
        ledLightRef.current.intensity = 0;
        wireMatRef.current.emissive.setHex(0x000000);
        wireMatRef.current.emissiveIntensity = 0;
      }
    }
  };

  const toggleSwitch = (target: 'A' | 'B') => {
    if (isPowered) return;
    soundEffects.playClick();

    if (target === 'A') {
      const nextA = !switchA;
      setSwitchA(nextA);
      checkPower(nextA, switchB);
    } else {
      const nextB = !switchB;
      setSwitchB(nextB);
      checkPower(switchA, nextB);
    }
  };

  const checkPower = (valA: boolean, valB: boolean) => {
    const output =
      gateType === 'AND'
        ? valA && valB
        : gateType === 'OR'
        ? valA || valB
        : gateType === 'NOT'
        ? !valA
        : false;

    if (output) {
      setIsPowered(true);
      soundEffects.playVictoryFanfare();
      setFeedback(`CIRCUIT POWERED! ${explanation}`);
      setTimeout(() => {
        onSuccess();
      }, 1600);
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <GameCanvas3D onInit={initScene} onFrame={handleFrame} />

      {/* Floating Workbench Controls */}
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
          border: '1px solid rgba(74, 222, 128, 0.3)',
        }}
      >
        <div style={{ flex: '1 1 280px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <Cpu size={18} color="#4ade80" />
            <span style={{ fontWeight: 800, fontSize: 15, color: '#bbf7d0' }}>
              {challengeTitle} ({gateType} Gate)
            </span>
          </div>
          <div style={{ fontSize: 13, color: '#ffffff', fontWeight: 600 }}>{objectivePrompt}</div>
        </div>

        {/* Tactile Switch Controls */}
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <button
            type="button"
            onClick={() => toggleSwitch('A')}
            disabled={isPowered}
            style={{
              padding: '10px 18px',
              borderRadius: 12,
              fontSize: 13,
              fontWeight: 800,
              border: switchA ? '2px solid #22c55e' : '1px solid #475569',
              background: switchA ? '#14532d' : '#1e293b',
              color: switchA ? '#86efac' : '#94a3b8',
              cursor: isPowered ? 'default' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Zap size={15} /> Switch A: {switchA ? 'ON (1)' : 'OFF (0)'}
          </button>

          {gateType !== 'NOT' && (
            <button
              type="button"
              onClick={() => toggleSwitch('B')}
              disabled={isPowered}
              style={{
                padding: '10px 18px',
                borderRadius: 12,
                fontSize: 13,
                fontWeight: 800,
                border: switchB ? '2px solid #22c55e' : '1px solid #475569',
                background: switchB ? '#14532d' : '#1e293b',
                color: switchB ? '#86efac' : '#94a3b8',
                cursor: isPowered ? 'default' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Zap size={15} /> Switch B: {switchB ? 'ON (1)' : 'OFF (0)'}
            </button>
          )}

          <div
            style={{
              padding: '10px 16px',
              borderRadius: 12,
              fontSize: 13,
              fontWeight: 800,
              background: gateOutput ? '#15803d' : '#334155',
              color: gateOutput ? '#ffffff' : '#94a3b8',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Lightbulb size={16} color={gateOutput ? '#facc15' : '#94a3b8'} />
            LED: {gateOutput ? 'LIT!' : 'OFF'}
          </div>
        </div>
      </div>

      {feedback && (
        <div
          style={{
            position: 'absolute',
            top: 16,
            left: '50%',
            transform: 'translateX(-50%)',
            background: isPowered ? 'rgba(22, 101, 52, 0.95)' : 'rgba(153, 27, 27, 0.95)',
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

