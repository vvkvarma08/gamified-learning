'use client';

import { useState, useRef } from 'react';
import * as THREE from 'three';
import { GameCanvas3D, type Canvas3DInitContext } from '../GameCanvas3D';
import { soundEffects } from '@/lib/games/sound';
import { Rocket, Orbit, Sparkles, Compass, CheckCircle2 } from 'lucide-react';

interface SpaceMissionProps {
  levelData: any;
  onSuccess: () => void;
  onMistake?: () => void;
}

export function SpaceMission3D({ levelData, onSuccess, onMistake }: SpaceMissionProps) {
  const missionBrief = levelData?.missionBrief || 'Navigate probe to the "Red Planet" rich in iron oxide.';
  const targetPlanetKey = levelData?.targetPlanet || 'mars';
  const explanation = levelData?.explanation || 'Mars is nicknamed the Red Planet due to ubiquitous iron oxide (rust) on its surface.';

  const planets = [
    { key: 'mercury', name: 'Mercury', dist: 7, size: 0.6, color: 0x9ca3af, speed: 0.8 },
    { key: 'venus', name: 'Venus', dist: 11, size: 0.9, color: 0xfde047, speed: 0.6 },
    { key: 'earth', name: 'Earth', dist: 16, size: 1.0, color: 0x38bdf8, speed: 0.4 },
    { key: 'mars', name: 'Mars', dist: 22, size: 0.7, color: 0xef4444, speed: 0.3 },
    { key: 'jupiter', name: 'Jupiter', dist: 30, size: 2.2, color: 0xf59e0b, speed: 0.15 },
    { key: 'saturn', name: 'Saturn', dist: 40, size: 1.8, color: 0xfef08a, speed: 0.1 },
  ];

  const [selectedPlanet, setSelectedPlanet] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isLanded, setIsLanded] = useState(false);

  const planetMeshes = useRef<Map<string, { mesh: THREE.Mesh; dist: number; speed: number }>>(new Map());
  const probeMeshRef = useRef<THREE.Group | null>(null);

  const initScene = ({ scene, camera }: Canvas3DInitContext) => {
    scene.background = new THREE.Color(0x030712);

    // 1. Starfield Particles
    const starGeo = new THREE.BufferGeometry();
    const starCount = 1200;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i++) {
      starPositions[i] = (Math.random() - 0.5) * 200;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.6 });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // 2. Central Sun
    const sunGeo = new THREE.SphereGeometry(3.5, 32, 32);
    const sunMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    const sun = new THREE.Mesh(sunGeo, sunMat);
    sun.position.set(-25, 0, 0);
    scene.add(sun);

    const sunLight = new THREE.PointLight(0xffedd5, 3, 150);
    sunLight.position.set(-25, 0, 0);
    scene.add(sunLight);

    const ambient = new THREE.AmbientLight(0x1e293b, 0.6);
    scene.add(ambient);

    // 3. Planets with Orbit Lines
    planetMeshes.current.clear();
    planets.forEach((p) => {
      // Orbit Ring
      const orbitGeo = new THREE.RingGeometry(p.dist - 0.05, p.dist + 0.05, 64);
      const orbitMat = new THREE.MeshBasicMaterial({
        color: 0x334155,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.4,
      });
      const orbit = new THREE.Mesh(orbitGeo, orbitMat);
      orbit.rotation.x = Math.PI / 2;
      scene.add(orbit);

      // Planet Sphere
      const pGeo = new THREE.SphereGeometry(p.size, 24, 24);
      const pMat = new THREE.MeshStandardMaterial({
        color: p.color,
        roughness: 0.7,
      });
      const mesh = new THREE.Mesh(pGeo, pMat);
      mesh.position.set(p.dist, 0, 0);
      mesh.name = p.key;
      scene.add(mesh);

      // Saturn Rings
      if (p.key === 'saturn') {
        const ringGeo = new THREE.RingGeometry(2.2, 3.4, 32);
        const ringMat = new THREE.MeshStandardMaterial({
          color: 0xd97706,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.7,
        });
        const rings = new THREE.Mesh(ringGeo, ringMat);
        rings.rotation.x = Math.PI / 2.5;
        mesh.add(rings);
      }

      planetMeshes.current.set(p.key, { mesh, dist: p.dist, speed: p.speed });
    });

    // 4. Exploration Spacecraft Probe
    const probeGroup = new THREE.Group();
    const bodyGeo = new THREE.ConeGeometry(0.5, 1.6, 8);
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.8 });
    const probeBody = new THREE.Mesh(bodyGeo, bodyMat);
    probeBody.rotation.z = -Math.PI / 2;
    probeGroup.add(probeBody);

    // Solar panels
    const panelGeo = new THREE.BoxGeometry(0.1, 1.4, 0.4);
    const panelMat = new THREE.MeshStandardMaterial({ color: 0x0284c7 });
    const panel = new THREE.Mesh(panelGeo, panelMat);
    probeGroup.add(panel);

    probeGroup.position.set(0, 3, 10);
    scene.add(probeGroup);
    probeMeshRef.current = probeGroup;

    camera.position.set(0, 24, 30);
    camera.lookAt(0, 0, 0);
  };

  const handleFrame = (delta: number, elapsed: number) => {
    // Revolve planets around origin
    planetMeshes.current.forEach(({ mesh, dist, speed }) => {
      const theta = elapsed * speed * 0.4;
      mesh.position.x = Math.cos(theta) * dist;
      mesh.position.z = Math.sin(theta) * dist;
      mesh.rotation.y += delta * 0.8;
    });

    // Probe gentle float
    if (probeMeshRef.current) {
      probeMeshRef.current.position.y = 3 + Math.sin(elapsed * 1.5) * 0.4;
    }
  };

  const dispatchProbe = (key: string) => {
    if (isLanded) return;
    setSelectedPlanet(key);
    soundEffects.playLaserOrLaunch();

    const targetData = planetMeshes.current.get(key);
    if (targetData && probeMeshRef.current) {
      // Fly probe towards planet
      const targetPos = targetData.mesh.position;
      probeMeshRef.current.position.set(targetPos.x, targetPos.y + 2, targetPos.z);
    }

    if (key === targetPlanetKey) {
      setIsLanded(true);
      soundEffects.playVictoryFanfare();
      setFeedback(`MISSION ACCOMPLISHED! Probe in orbit. ${explanation}`);
      setTimeout(() => {
        onSuccess();
      }, 1600);
    } else {
      soundEffects.playIncorrect();
      setFeedback(`Navigated to ${key.toUpperCase()}. Mission target is not here! Try again.`);
      if (onMistake) onMistake();
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <GameCanvas3D onInit={initScene} onFrame={handleFrame} />

      {/* Floating Mission Navigation HUD */}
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
        <div style={{ flex: '1 1 280px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <Rocket size={18} color="#38bdf8" />
            <span style={{ fontWeight: 800, fontSize: 15, color: '#38bdf8' }}>Orbit Navigation</span>
          </div>
          <div style={{ fontSize: 13, color: '#f1f5f9' }}>{missionBrief}</div>
        </div>

        {/* Planet Navigation Targets */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          {planets.map((p) => {
            const isSel = selectedPlanet === p.key;
            return (
              <button
                key={p.key}
                type="button"
                onClick={() => dispatchProbe(p.key)}
                style={{
                  padding: '8px 14px',
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 700,
                  border: isSel ? '2px solid #38bdf8' : '1px solid #334155',
                  background: isSel ? '#075985' : '#1e293b',
                  color: isSel ? '#e0f2fe' : '#e2e8f0',
                  cursor: isLanded ? 'default' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span>🪐</span>
                <span>{p.name}</span>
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
            background: isLanded ? 'rgba(22, 101, 52, 0.95)' : 'rgba(153, 27, 27, 0.95)',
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

