'use client';

import { useState, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { GameCanvas3D, type Canvas3DInitContext } from '../GameCanvas3D';
import { soundEffects } from '@/lib/games/sound';
import { Play, RotateCcw, Target, Sparkles, Sliders } from 'lucide-react';

interface ProjectileProps {
  levelData: any;
  onSuccess: () => void;
  onMistake?: () => void;
}

export function ProjectileTrajectory3D({ levelData, onSuccess, onMistake }: ProjectileProps) {
  // Target specs from level data
  const targetDistance = levelData?.targetDistance || 28;
  const targetHeight = levelData?.targetHeight || 2;
  const targetLabel = levelData?.targetLabel || 'Target: Solve 4x = 28';
  const targetValue = levelData?.targetValue || 7;
  const equationText = levelData?.equation || 'Angle × Velocity / Gravity = Distance';

  const [angle, setAngle] = useState(45); // degrees
  const [velocity, setVelocity] = useState(16); // m/s
  const [isFiring, setIsFiring] = useState(false);
  const [fireResult, setFireResult] = useState<string | null>(null);
  const [attemptCount, setAttemptCount] = useState(0);

  // Three.js object references
  const cannonBarrelRef = useRef<THREE.Mesh | null>(null);
  const ballMeshRef = useRef<THREE.Mesh | null>(null);
  const trajectoryLineRef = useRef<THREE.Line | null>(null);
  const targetGroupRef = useRef<THREE.Group | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);

  // Physics animation state
  const physicsState = useRef({
    active: false,
    t: 0,
    v0: 16,
    theta: 45 * (Math.PI / 180),
    g: 9.8,
    startX: -15,
    startY: 1,
    startZ: 0,
  });

  // Calculate predicted landing distance
  const rad = (angle * Math.PI) / 180;
  const predictedRange = ((velocity * velocity * Math.sin(2 * rad)) / 9.8).toFixed(1);

  const initScene = ({ scene, camera }: Canvas3DInitContext) => {
    // 1. Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xfff8e7, 1.2);
    dirLight.position.set(15, 25, 20);
    dirLight.castShadow = true;
    scene.add(dirLight);

    // 2. Grassy Ground with coordinate grid
    const groundGeo = new THREE.PlaneGeometry(80, 40);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x2e7d32,
      roughness: 0.8,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = 0;
    ground.receiveShadow = true;
    scene.add(ground);

    const grid = new THREE.GridHelper(80, 40, 0x81c784, 0x388e3c);
    grid.position.y = 0.02;
    scene.add(grid);

    // 3. 3D Cannon Base and Barrel
    const cannonGroup = new THREE.Group();
    cannonGroup.position.set(-15, 0.5, 0);

    const baseGeo = new THREE.CylinderGeometry(1.2, 1.4, 0.8, 16);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x374151, roughness: 0.4 });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    cannonGroup.add(baseMesh);

    const barrelGeo = new THREE.CylinderGeometry(0.4, 0.5, 3.2, 16);
    const barrelMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, metalness: 0.8 });
    const barrel = new THREE.Mesh(barrelGeo, barrelMat);
    barrel.position.set(0, 0.8, 0);
    barrel.rotation.z = -(Math.PI / 2 - (angle * Math.PI) / 180);
    cannonGroup.add(barrel);
    cannonBarrelRef.current = barrel;

    scene.add(cannonGroup);

    // 4. Cannonball (hidden initially)
    const ballGeo = new THREE.SphereGeometry(0.35, 24, 24);
    const ballMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.6,
      roughness: 0.2,
      emissive: 0xd97706,
      emissiveIntensity: 0.2,
    });
    const ball = new THREE.Mesh(ballGeo, ballMat);
    ball.position.set(-15, 1, 0);
    ball.castShadow = true;
    scene.add(ball);
    ballMeshRef.current = ball;

    // 5. Target Board at target distance
    const targetGroup = new THREE.Group();
    const targetX = -15 + targetDistance;
    targetGroup.position.set(targetX, targetHeight, 0);

    // Target Stand
    const standGeo = new THREE.CylinderGeometry(0.15, 0.2, targetHeight * 2, 12);
    const standMat = new THREE.MeshStandardMaterial({ color: 0x78350f });
    const stand = new THREE.Mesh(standGeo, standMat);
    stand.position.y = -targetHeight / 2;
    targetGroup.add(stand);

    // Target Bulls-eye Rings
    const ringColors = [0xef4444, 0xffffff, 0xef4444, 0xfacc15];
    const ringRadii = [1.6, 1.2, 0.8, 0.4];
    ringRadii.forEach((radius, i) => {
      const ringGeo = new THREE.CylinderGeometry(radius, radius, 0.1, 24);
      const ringMat = new THREE.MeshStandardMaterial({ color: ringColors[i] });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.z = 0.05 * i;
      targetGroup.add(ring);
    });

    scene.add(targetGroup);
    targetGroupRef.current = targetGroup;

    // Camera setup for cinematic view
    camera.position.set(0, 8, 22);
    camera.lookAt(targetX / 2, 4, 0);

    return () => {
      // Clean up meshes
    };
  };

  // Adjust barrel rotation whenever angle changes
  useEffect(() => {
    if (cannonBarrelRef.current) {
      cannonBarrelRef.current.rotation.z = -(Math.PI / 2 - (angle * Math.PI) / 180);
    }
  }, [angle]);

  const fireCannon = () => {
    if (isFiring) return;
    setIsFiring(true);
    setFireResult(null);
    setAttemptCount((prev) => prev + 1);

    soundEffects.playLaserOrLaunch();

    physicsState.current = {
      active: true,
      t: 0,
      v0: velocity,
      theta: (angle * Math.PI) / 180,
      g: 9.8,
      startX: -15,
      startY: 1,
      startZ: 0,
    };
  };

  const handleFrame = (delta: number) => {
    if (!physicsState.current.active || !ballMeshRef.current) return;

    physicsState.current.t += delta * 1.5;
    const { t, v0, theta, g, startX, startY } = physicsState.current;

    // Trajectory equation:
    const x = startX + v0 * Math.cos(theta) * t;
    const y = startY + (v0 * Math.sin(theta) * t - 0.5 * g * t * t);

    ballMeshRef.current.position.set(x, Math.max(0.3, y), 0);

    // Target position
    const targetX = -15 + targetDistance;
    const distanceToTarget = Math.sqrt(Math.pow(x - targetX, 2) + Math.pow(y - targetHeight, 2));

    // Hit detection (within 1.5 units radius of bulls-eye)
    if (distanceToTarget < 1.4) {
      physicsState.current.active = false;
      setIsFiring(false);
      soundEffects.playHit();
      soundEffects.playCorrect();
      setFireResult('BULLSEYE! Perfect Trajectory Calculation!');
      setTimeout(() => {
        onSuccess();
      }, 1200);
      return;
    }

    // Ground impact (missed target)
    if (y <= 0.35 && t > 0.3) {
      physicsState.current.active = false;
      setIsFiring(false);
      soundEffects.playIncorrect();

      const missedBy = (x - targetX).toFixed(1);
      const hintMsg =
        Number(missedBy) < 0
          ? `Landed short by ${Math.abs(Number(missedBy))}m! Increase velocity or angle.`
          : `Overshot by ${missedBy}m! Lower velocity or angle.`;
      setFireResult(hintMsg);
      if (onMistake) onMistake();
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* 3D Canvas */}
      <GameCanvas3D onInit={initScene} onFrame={handleFrame} />

      {/* Floating HUD Controls */}
      <div
        style={{
          position: 'absolute',
          bottom: 16,
          left: 16,
          right: 16,
          background: 'rgba(15, 23, 42, 0.88)',
          backdropFilter: 'blur(10px)',
          borderRadius: 16,
          padding: '16px 20px',
          color: '#ffffff',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        }}
      >
        <div style={{ flex: '1 1 280px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <span style={{ fontSize: 18 }}>🎯</span>
            <span style={{ fontWeight: 800, fontSize: 15, color: '#facc15' }}>{targetLabel}</span>
          </div>
          <div style={{ fontSize: 12, color: '#94a3b8' }}>
            Distance: <strong>{targetDistance}m</strong> | Target Height: <strong>{targetHeight}m</strong>
          </div>
          <div style={{ fontSize: 11, color: '#38bdf8', marginTop: 2 }}>
            Estimated Range: <strong>{predictedRange}m</strong> (Using gravity g = 9.8 m/s²)
          </div>
        </div>

        {/* Sliders for Angle and Velocity */}
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ minWidth: 140 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
              <span>Elevation: {angle}°</span>
            </div>
            <input
              type="range"
              min="15"
              max="80"
              value={angle}
              disabled={isFiring}
              onChange={(e) => setAngle(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#38bdf8', cursor: 'pointer' }}
            />
          </div>

          <div style={{ minWidth: 140 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
              <span>Velocity: {velocity} m/s</span>
            </div>
            <input
              type="range"
              min="8"
              max="28"
              value={velocity}
              disabled={isFiring}
              onChange={(e) => setVelocity(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#f59e0b', cursor: 'pointer' }}
            />
          </div>

          <button
            type="button"
            onClick={fireCannon}
            disabled={isFiring}
            style={{
              padding: '12px 24px',
              borderRadius: 12,
              background: isFiring ? '#64748b' : 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)',
              color: '#ffffff',
              border: 'none',
              fontWeight: 800,
              fontSize: 14,
              cursor: isFiring ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 4px 14px rgba(245, 158, 11, 0.4)',
              transition: 'transform 0.1s',
            }}
          >
            <Play size={16} /> {isFiring ? 'In Flight...' : 'Launch!'}
          </button>
        </div>
      </div>

      {/* Result feedback banner */}
      {fireResult && (
        <div
          style={{
            position: 'absolute',
            top: 16,
            left: '50%',
            transform: 'translateX(-50%)',
            background: fireResult.includes('BULLSEYE') ? 'rgba(22, 101, 52, 0.95)' : 'rgba(153, 27, 27, 0.95)',
            color: '#ffffff',
            padding: '10px 20px',
            borderRadius: 30,
            fontWeight: 800,
            fontSize: 14,
            boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
            animation: 'fadeIn 0.2s ease',
          }}
        >
          {fireResult}
        </div>
      )}
    </div>
  );
}

