'use client';

import { useState, useRef } from 'react';
import * as THREE from 'three';
import { GameCanvas3D, type Canvas3DInitContext } from '../GameCanvas3D';
import { soundEffects } from '@/lib/games/sound';
import { Bot, Play, RotateCcw, Plus, Trash2, CheckCircle2 } from 'lucide-react';

interface CodingRobotProps {
  levelData: any;
  onSuccess: () => void;
  onMistake?: () => void;
}

type CommandType = 'FORWARD' | 'TURN_LEFT' | 'TURN_RIGHT' | 'COLLECT';

export function CodingRobot3D({ levelData, onSuccess, onMistake }: CodingRobotProps) {
  const challengeTitle = levelData?.title || 'Program Byte to Collect the Quantum Core';
  const targetInstructions = levelData?.objective || 'Assemble the right sequence: Move Forward -> Collect Core -> Turn -> Reach Gate!';
  const expectedCommands: CommandType[] = levelData?.solution || ['FORWARD', 'FORWARD', 'COLLECT'];

  const [commands, setCommands] = useState<CommandType[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const robotGroupRef = useRef<THREE.Group | null>(null);
  const gemMeshRef = useRef<THREE.Mesh | null>(null);

  const initScene = ({ scene, camera }: Canvas3DInitContext) => {
    scene.background = new THREE.Color(0x0a0e1a);

    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0x38bdf8, 1.2);
    dirLight.position.set(10, 20, 15);
    scene.add(dirLight);

    // 1. Cyber Grid Arena (5x5 tiles)
    const gridSize = 5;
    const tileSize = 2.4;
    const gridGroup = new THREE.Group();

    for (let x = 0; x < gridSize; x++) {
      for (let z = 0; z < gridSize; z++) {
        const tileGeo = new THREE.BoxGeometry(tileSize - 0.2, 0.3, tileSize - 0.2);
        const isTarget = x === 2 && z === 4;
        const tileMat = new THREE.MeshStandardMaterial({
          color: isTarget ? 0x065f46 : (x + z) % 2 === 0 ? 0x1e293b : 0x0f172a,
          roughness: 0.4,
          metalness: 0.6,
        });
        const tile = new THREE.Mesh(tileGeo, tileMat);
        tile.position.set((x - 2) * tileSize, 0, (z - 2) * tileSize);
        gridGroup.add(tile);
      }
    }
    scene.add(gridGroup);

    // 2. Quantum Gem Core (at tile x=2, z=4)
    const gemGeo = new THREE.OctahedronGeometry(0.7, 0);
    const gemMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.7,
      metalness: 0.8,
    });
    const gem = new THREE.Mesh(gemGeo, gemMat);
    gem.position.set(0, 1.4, (4 - 2) * tileSize);
    scene.add(gem);
    gemMeshRef.current = gem;

    // 3. Robot "Byte" (Starting at tile x=2, z=1)
    const robot = new THREE.Group();
    robot.position.set(0, 0.5, (1 - 2) * tileSize);

    // Robot Body
    const bodyGeo = new THREE.BoxGeometry(1.2, 1.2, 1.2);
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8 });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = 0.6;
    robot.add(body);

    // Head
    const headGeo = new THREE.BoxGeometry(0.9, 0.8, 0.9);
    const headMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.9 });
    const head = new THREE.Mesh(headGeo, headMat);
    head.position.y = 1.6;
    robot.add(head);

    // Cyan Visor Eyes
    const visorGeo = new THREE.BoxGeometry(0.7, 0.25, 0.1);
    const visorMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const visor = new THREE.Mesh(visorGeo, visorMat);
    visor.position.set(0, 1.6, 0.46);
    robot.add(visor);

    // Antenna
    const antGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.5);
    const antMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    const ant = new THREE.Mesh(antGeo, antMat);
    ant.position.set(0, 2.2, 0);
    robot.add(ant);

    scene.add(robot);
    robotGroupRef.current = robot;

    camera.position.set(0, 14, 16);
    camera.lookAt(0, 1, 0);
  };

  const handleFrame = (delta: number, elapsed: number) => {
    // Spin Gem
    if (gemMeshRef.current) {
      gemMeshRef.current.rotation.y += delta * 1.5;
      gemMeshRef.current.position.y = 1.4 + Math.sin(elapsed * 3) * 0.15;
    }
  };

  const addCommand = (cmd: CommandType) => {
    if (isRunning || isSuccess) return;
    if (commands.length >= 8) return;
    soundEffects.playClick();
    setCommands([...commands, cmd]);
  };

  const removeLast = () => {
    if (isRunning || isSuccess) return;
    soundEffects.playClick();
    setCommands(commands.slice(0, -1));
  };

  const runCode = async () => {
    if (isRunning || commands.length === 0 || isSuccess) return;
    setIsRunning(true);
    setFeedback(null);

    const robot = robotGroupRef.current;
    if (!robot) return;

    // Reset position
    robot.position.set(0, 0.5, (1 - 2) * 2.4);
    robot.rotation.y = 0;

    let success = true;
    for (let i = 0; i < commands.length; i++) {
      setActiveStep(i);
      const cmd = commands[i];
      soundEffects.playRobotBeep();

      if (cmd === 'FORWARD') {
        robot.translateZ(2.4);
      } else if (cmd === 'TURN_LEFT') {
        robot.rotation.y += Math.PI / 2;
      } else if (cmd === 'TURN_RIGHT') {
        robot.rotation.y -= Math.PI / 2;
      } else if (cmd === 'COLLECT') {
        if (gemMeshRef.current) {
          gemMeshRef.current.scale.set(0, 0, 0);
        }
      }

      await new Promise((r) => setTimeout(r, 600));
    }

    setActiveStep(null);
    setIsRunning(false);

    // Verify program logic matches solution
    const matchesSolution =
      commands.length === expectedCommands.length &&
      commands.every((c, i) => c === expectedCommands[i]);

    if (matchesSolution) {
      setIsSuccess(true);
      soundEffects.playVictoryFanfare();
      setFeedback('ALGORITHM SUCCESS! Byte collected the core and reached destination.');
      setTimeout(() => {
        onSuccess();
      }, 1600);
    } else {
      soundEffects.playIncorrect();
      setFeedback('Program terminated without reaching goal. Check step sequence and loops!');
      if (onMistake) onMistake();
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <GameCanvas3D onInit={initScene} onFrame={handleFrame} />

      {/* Floating Coding Workspace HUD */}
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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Bot size={18} color="#38bdf8" />
            <span style={{ fontWeight: 800, fontSize: 15, color: '#38bdf8' }}>{challengeTitle}</span>
          </div>
          <span style={{ fontSize: 12, color: '#94a3b8' }}>{targetInstructions}</span>
        </div>

        {/* Command Sequence Tray */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            minHeight: 44,
            padding: '6px 12px',
            background: '#0f172a',
            borderRadius: 12,
            border: '1px dashed #334155',
            overflowX: 'auto',
          }}
        >
          {commands.length === 0 ? (
            <span style={{ fontSize: 13, color: '#64748b' }}>Click command blocks below to construct algorithm...</span>
          ) : (
            commands.map((cmd, idx) => (
              <span
                key={idx}
                style={{
                  padding: '6px 12px',
                  borderRadius: 8,
                  fontSize: 12,
                  fontWeight: 800,
                  background: activeStep === idx ? '#f59e0b' : '#1e293b',
                  color: activeStep === idx ? '#0f172a' : '#38bdf8',
                  border: '1px solid #38bdf8',
                  whiteSpace: 'nowrap',
                }}
              >
                {idx + 1}. {cmd}
              </span>
            ))
          )}
        </div>

        {/* Command Palette Buttons & Run Control */}
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => addCommand('FORWARD')}
              disabled={isRunning || isSuccess}
              style={cmdBtnStyle}
            >
              ⬆️ Forward
            </button>
            <button
              type="button"
              onClick={() => addCommand('TURN_LEFT')}
              disabled={isRunning || isSuccess}
              style={cmdBtnStyle}
            >
              ↩️ Turn Left
            </button>
            <button
              type="button"
              onClick={() => addCommand('TURN_RIGHT')}
              disabled={isRunning || isSuccess}
              style={cmdBtnStyle}
            >
              ↪️ Turn Right
            </button>
            <button
              type="button"
              onClick={() => addCommand('COLLECT')}
              disabled={isRunning || isSuccess}
              style={cmdBtnStyle}
            >
              💎 Collect Core
            </button>
            {commands.length > 0 && (
              <button
                type="button"
                onClick={removeLast}
                disabled={isRunning || isSuccess}
                style={{ ...cmdBtnStyle, color: '#f87171' }}
              >
                <Trash2 size={13} />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={runCode}
            disabled={commands.length === 0 || isRunning || isSuccess}
            style={{
              padding: '10px 22px',
              borderRadius: 12,
              background: isSuccess ? '#16a34a' : 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
              color: '#ffffff',
              border: 'none',
              fontWeight: 800,
              fontSize: 13,
              cursor: commands.length === 0 || isRunning || isSuccess ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 4px 14px rgba(2, 132, 199, 0.4)',
            }}
          >
            <Play size={15} /> {isRunning ? 'Executing Program...' : isSuccess ? 'Goal Reached!' : 'Run Algorithm'}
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
            background: isSuccess ? 'rgba(22, 101, 52, 0.95)' : 'rgba(153, 27, 27, 0.95)',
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

const cmdBtnStyle: React.CSSProperties = {
  padding: '8px 12px',
  borderRadius: 8,
  fontSize: 12,
  fontWeight: 700,
  border: '1px solid #334155',
  background: '#1e293b',
  color: '#e2e8f0',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  gap: 4,
};

