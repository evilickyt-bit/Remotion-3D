import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import type {ScenarioId, Speaker} from '../timeline';
import {Character3D} from './Character3D';
import {Scenarios3D} from './Scenarios3D';

interface SceneCanvasProps {
  width: number;
  height: number;
  scenario: ScenarioId;
  speaker: Speaker | null;
  focus?: 'default' | 'window-map' | 'router-cushions' | 'postits';
  segmentTime: number;
  isEndCard: boolean;
}

const CameraRig: React.FC<{
  focus?: 'default' | 'window-map' | 'router-cushions' | 'postits';
  isEndCard: boolean;
}> = ({focus = 'default', isEndCard}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Gentle breathing / orbital camera movement
  const swayX = Math.sin(t * 0.7) * 0.22 + (focus === 'window-map' ? 0.35 : 0);
  const swayY = 0.65 + Math.cos(t * 0.55) * 0.08;
  const distZ = isEndCard ? 5.6 : focus === 'postits' ? 3.8 : 4.25;

  return (
    <perspectiveCamera
      position={[swayX, swayY, distZ]}
      rotation={[-0.08, -swayX * 0.06, 0]}
    />
  );
};

export const SceneCanvas: React.FC<SceneCanvasProps> = ({
  width,
  height,
  scenario,
  speaker,
  focus = 'default',
  segmentTime,
  isEndCard,
}) => {
  const isSunny = scenario === 'orlando-antonio';
  const isMaria = scenario === 'supervision-maria';

  return (
    <ThreeCanvas
      width={width}
      height={height}
      shadows
      camera={{fov: 42, near: 0.1, far: 100, position: [0, 0.65, 4.25]}}
    >
      <CameraRig focus={focus} isEndCard={isEndCard} />

      {/* Soft lighting tuned per scenario */}
      <ambientLight intensity={isSunny ? 1.15 : isMaria ? 0.75 : 0.9} />
      <directionalLight
        position={[3, 5, 4]}
        intensity={isSunny ? 1.6 : 1.1}
        color={isSunny ? '#fef9c3' : isMaria ? '#e0e7ff' : '#fff7ed'}
        castShadow
      />
      <directionalLight position={[-3, 2, 2]} intensity={0.45} color="#cbd5e1" />

      {/* Active 3D scenario */}
      <Scenarios3D scenario={scenario} focus={focus} />

      {/* Active 3D character (Orlando shows WhatsApp 3D card, end card shows empty alley) */}
      {!isEndCard && speaker && speaker !== 'ANTONIO' && (
        <Character3D speaker={speaker} isTalking={true} segmentTime={segmentTime} />
      )}
    </ThreeCanvas>
  );
};
