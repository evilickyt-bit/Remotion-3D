import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import type {Speaker} from '../timeline';

interface Character3DProps {
  speaker: Exclude<Speaker, 'ANTONIO'>;
  isTalking: boolean;
  /** Time within the current dialogue segment (seconds) */
  segmentTime: number;
}

/**
 * Stylized articulated 3D characters built with Three.js primitives.
 * Includes breathing torso, head rotation/tilt, arm gestures, props, blinking,
 * and basic lip-sync driven deterministically by Remotion's frame clock.
 *
 * NOTE: When ready to plug in custom .glb models placed in public/models/:
 *   import {useGLTF} from '@react-three/drei';
 *   const {scene} = useGLTF(staticFile(`models/${speaker.toLowerCase()}.glb`));
 *   return <primitive object={scene} position={[0, -1.2, 0]} scale={1.1} />;
 */
export const Character3D: React.FC<Character3DProps> = ({
  speaker,
  isTalking,
  segmentTime,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Breathing motion (torso & shoulders)
  const breath = Math.sin(t * 2.6) * 0.035;
  const shoulderLift = Math.sin(t * 2.6 + 0.4) * 0.015;

  // Blinking every ~3.2 seconds
  const blinkPhase = t % 3.2;
  const eyeScaleY = blinkPhase > 3.04 && blinkPhase < 3.16 ? 0.12 : 1;

  // Basic deterministic lip-sync while talking
  const mouthOpen = isTalking
    ? 0.035 + Math.abs(Math.sin(t * 14.5)) * 0.065 + Math.abs(Math.sin(t * 9.2)) * 0.025
    : 0.018;

  // Head motion according to dialogue intention
  const headRotY =
    speaker === 'DIXON'
      ? Math.sin(t * 2.1) * 0.14
      : speaker === 'LISKEY'
        ? Math.sin(t * 1.4) * 0.1 - 0.08
        : Math.sin(t * 3.2) * 0.16;

  const headRotZ =
    speaker === 'LISKEY'
      ? 0.08 + Math.sin(t * 1.8) * 0.03 // skeptical tilt
      : speaker === 'MARIA'
        ? Math.sin(t * 4.5) * 0.05 // stressed shake
        : Math.sin(t * 2.4) * 0.04;

  const headRotX = Math.sin(t * 2.8) * 0.04 + (isTalking ? 0.02 : 0);

  // Per-character appearance
  const palette = {
    DIXON: {
      skin: '#b87a52',
      hair: '#1c1917',
      shirt: '#1e3a8a', // navy polo
      pants: '#1e293b',
      torsoScale: [1.05, 1.0, 0.72] as [number, number, number], // medium-chubby
    },
    LISKEY: {
      skin: '#c9936d',
      hair: '#29201c',
      shirt: '#365314', // dark olive/lime accent
      pants: '#1f2937',
      torsoScale: [0.82, 0.92, 0.56] as [number, number, number], // petite
    },
    MARIA: {
      skin: '#c68f68',
      hair: '#231b18',
      shirt: '#6b21a8', // purple supervisor blazer
      pants: '#111827',
      torsoScale: [1.12, 1.08, 0.72] as [number, number, number], // tall & curvy
    },
  }[speaker];

  // Arm gesture animations
  const dixonPhoneArmX = -0.65 + Math.sin(t * 3.4) * 0.18;
  const dixonPhoneArmZ = -0.3 + Math.sin(t * 2.2) * 0.08;

  const liskeyMugArmX = -0.55 + Math.sin(t * 1.5) * 0.06;
  const liskeyOtherArmZ = 0.25 + Math.sin(segmentTime * 2.0) * 0.12;

  const mariaVibe = Math.sin(t * 28) * 0.035; // rapid phone vibration
  const mariaLeftArmX = -0.75 + Math.sin(t * 5.2) * 0.14;
  const mariaRightArmX = -0.75 + Math.cos(t * 5.6) * 0.14;

  return (
    <group position={[0, -1.15, 0]}>
      {/* Legs */}
      <mesh position={[-0.22, 0.45, 0]} castShadow>
        <capsuleGeometry args={[0.13, 0.65, 6, 12]} />
        <meshStandardMaterial color={palette.pants} roughness={0.85} />
      </mesh>
      <mesh position={[0.22, 0.45, 0]} castShadow>
        <capsuleGeometry args={[0.13, 0.65, 6, 12]} />
        <meshStandardMaterial color={palette.pants} roughness={0.85} />
      </mesh>

      {/* Shoes */}
      <mesh position={[-0.22, 0.06, 0.08]} castShadow>
        <boxGeometry args={[0.24, 0.12, 0.36]} />
        <meshStandardMaterial color="#1f2937" roughness={0.6} />
      </mesh>
      <mesh position={[0.22, 0.06, 0.08]} castShadow>
        <boxGeometry args={[0.24, 0.12, 0.36]} />
        <meshStandardMaterial color="#1f2937" roughness={0.6} />
      </mesh>

      {/* Torso (breathing) */}
      <group position={[0, 1.32 + breath, 0]}>
        <mesh scale={palette.torsoScale} castShadow>
          <capsuleGeometry args={[0.38, 0.48, 8, 16]} />
          <meshStandardMaterial color={palette.shirt} roughness={0.75} />
        </mesh>

        {/* Dixon lanyard badge */}
        {speaker === 'DIXON' && (
          <group position={[0, 0.05, 0.29]}>
            <mesh>
              <boxGeometry args={[0.16, 0.22, 0.03]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.4} />
            </mesh>
            <mesh position={[0, 0.05, 0.02]}>
              <boxGeometry args={[0.1, 0.05, 0.01]} />
              <meshStandardMaterial color="#2563eb" />
            </mesh>
          </group>
        )}

        {/* Maria white shirt collar under purple blazer */}
        {speaker === 'MARIA' && (
          <mesh position={[0, 0.12, 0.27]}>
            <boxGeometry args={[0.22, 0.56, 0.04]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.5} />
          </mesh>
        )}

        {/* Head group */}
        <group
          position={[0, 0.72 + shoulderLift, 0]}
          rotation={[headRotX, headRotY, headRotZ]}
        >
          {/* Head sphere */}
          <mesh castShadow>
            <sphereGeometry args={[0.36, 24, 24]} />
            <meshStandardMaterial color={palette.skin} roughness={0.65} />
          </mesh>

          {/* Hair */}
          <mesh position={[0, 0.12, -0.04]} castShadow>
            <sphereGeometry args={[0.375, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
            <meshStandardMaterial color={palette.hair} roughness={0.9} />
          </mesh>

          {/* Liskey straight side hair */}
          {speaker === 'LISKEY' && (
            <>
              <mesh position={[-0.31, -0.08, -0.04]}>
                <capsuleGeometry args={[0.1, 0.34, 4, 8]} />
                <meshStandardMaterial color={palette.hair} roughness={0.9} />
              </mesh>
              <mesh position={[0.31, -0.08, -0.04]}>
                <capsuleGeometry args={[0.1, 0.34, 4, 8]} />
                <meshStandardMaterial color={palette.hair} roughness={0.9} />
              </mesh>
            </>
          )}

          {/* Maria messy bun */}
          {speaker === 'MARIA' && (
            <mesh position={[0, 0.42, -0.14]} castShadow>
              <sphereGeometry args={[0.17, 16, 16]} />
              <meshStandardMaterial color={palette.hair} roughness={0.9} />
            </mesh>
          )}

          {/* Eyes (blinking) */}
          <group position={[-0.12, 0.04, 0.31]} scale={[1, eyeScaleY, 1]}>
            <mesh>
              <sphereGeometry args={[0.055, 12, 12]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
            <mesh position={[0, 0, 0.038]}>
              <sphereGeometry args={[0.028, 10, 10]} />
              <meshStandardMaterial color="#111827" />
            </mesh>
          </group>
          <group position={[0.12, 0.04, 0.31]} scale={[1, eyeScaleY, 1]}>
            <mesh>
              <sphereGeometry args={[0.055, 12, 12]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
            <mesh position={[0, 0, 0.038]}>
              <sphereGeometry args={[0.028, 10, 10]} />
              <meshStandardMaterial color="#111827" />
            </mesh>
          </group>

          {/* Eyebrows */}
          <mesh
            position={[-0.12, 0.14, 0.32]}
            rotation={[0, 0, speaker === 'MARIA' ? 0.25 : speaker === 'LISKEY' ? -0.15 : 0.05]}
          >
            <boxGeometry args={[0.12, 0.028, 0.02]} />
            <meshStandardMaterial color="#1c1917" />
          </mesh>
          <mesh
            position={[0.12, 0.14, 0.32]}
            rotation={[0, 0, speaker === 'MARIA' ? -0.25 : speaker === 'LISKEY' ? 0.22 : -0.05]}
          >
            <boxGeometry args={[0.12, 0.028, 0.02]} />
            <meshStandardMaterial color="#1c1917" />
          </mesh>

          {/* Mouth (lip-sync) */}
          <mesh position={[0, -0.13, 0.33]}>
            <boxGeometry args={[0.16, mouthOpen, 0.03]} />
            <meshStandardMaterial color="#7f1d1d" roughness={0.6} />
          </mesh>
        </group>

        {/* Arms + Props */}
        {speaker === 'DIXON' && (
          <>
            {/* Left arm relaxed */}
            <group position={[-0.48, 0.22 + shoulderLift, 0]} rotation={[0, 0, 0.22]}>
              <mesh position={[0, -0.26, 0]} castShadow>
                <capsuleGeometry args={[0.1, 0.42, 6, 12]} />
                <meshStandardMaterial color={palette.shirt} />
              </mesh>
              <mesh position={[0, -0.52, 0]}>
                <sphereGeometry args={[0.095, 12, 12]} />
                <meshStandardMaterial color={palette.skin} />
              </mesh>
            </group>
            {/* Right arm holding smartphone */}
            <group
              position={[0.48, 0.22 + shoulderLift, 0.05]}
              rotation={[dixonPhoneArmX, 0, dixonPhoneArmZ]}
            >
              <mesh position={[0, -0.26, 0]} castShadow>
                <capsuleGeometry args={[0.1, 0.42, 6, 12]} />
                <meshStandardMaterial color={palette.shirt} />
              </mesh>
              <mesh position={[0, -0.54, 0]}>
                <sphereGeometry args={[0.095, 12, 12]} />
                <meshStandardMaterial color={palette.skin} />
              </mesh>
              {/* Smartphone */}
              <mesh position={[0, -0.58, 0.08]} rotation={[0.4, 0, 0]}>
                <boxGeometry args={[0.15, 0.28, 0.03]} />
                <meshStandardMaterial color="#111827" roughness={0.3} />
              </mesh>
              <mesh position={[0, -0.58, 0.1]} rotation={[0.4, 0, 0]}>
                <boxGeometry args={[0.12, 0.22, 0.01]} />
                <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={0.6} />
              </mesh>
            </group>
          </>
        )}

        {speaker === 'LISKEY' && (
          <>
            {/* Left arm slightly skeptical */}
            <group
              position={[-0.38, 0.2 + shoulderLift, 0]}
              rotation={[-0.15, 0, liskeyOtherArmZ]}
            >
              <mesh position={[0, -0.24, 0]} castShadow>
                <capsuleGeometry args={[0.085, 0.38, 6, 12]} />
                <meshStandardMaterial color={palette.shirt} />
              </mesh>
              <mesh position={[0, -0.48, 0]}>
                <sphereGeometry args={[0.085, 12, 12]} />
                <meshStandardMaterial color={palette.skin} />
              </mesh>
            </group>
            {/* Right arm holding coffee mug */}
            <group
              position={[0.38, 0.2 + shoulderLift, 0.12]}
              rotation={[liskeyMugArmX, -0.2, -0.25]}
            >
              <mesh position={[0, -0.24, 0]} castShadow>
                <capsuleGeometry args={[0.085, 0.38, 6, 12]} />
                <meshStandardMaterial color={palette.shirt} />
              </mesh>
              <mesh position={[0, -0.48, 0]}>
                <sphereGeometry args={[0.085, 12, 12]} />
                <meshStandardMaterial color={palette.skin} />
              </mesh>
              {/* Coffee mug */}
              <mesh position={[-0.04, -0.52, 0.12]}>
                <cylinderGeometry args={[0.1, 0.09, 0.2, 16]} />
                <meshStandardMaterial color="#f5f5f4" roughness={0.4} />
              </mesh>
            </group>
          </>
        )}

        {speaker === 'MARIA' && (
          <>
            {/* Left arm shaking buzzing phone */}
            <group
              position={[-0.5 + mariaVibe, 0.24 + shoulderLift, 0.08]}
              rotation={[mariaLeftArmX, 0, 0.22]}
            >
              <mesh position={[0, -0.26, 0]} castShadow>
                <capsuleGeometry args={[0.105, 0.42, 6, 12]} />
                <meshStandardMaterial color={palette.shirt} />
              </mesh>
              <mesh position={[0, -0.54, 0]}>
                <sphereGeometry args={[0.095, 12, 12]} />
                <meshStandardMaterial color={palette.skin} />
              </mesh>
              <mesh position={[0, -0.58, 0.08]}>
                <boxGeometry args={[0.15, 0.28, 0.03]} />
                <meshStandardMaterial color="#111827" />
              </mesh>
              <mesh position={[0, -0.58, 0.1]}>
                <boxGeometry args={[0.12, 0.22, 0.01]} />
                <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={0.8} />
              </mesh>
            </group>
            {/* Right arm shaking second buzzing phone */}
            <group
              position={[0.5 - mariaVibe, 0.24 + shoulderLift, 0.08]}
              rotation={[mariaRightArmX, 0, -0.22]}
            >
              <mesh position={[0, -0.26, 0]} castShadow>
                <capsuleGeometry args={[0.105, 0.42, 6, 12]} />
                <meshStandardMaterial color={palette.shirt} />
              </mesh>
              <mesh position={[0, -0.54, 0]}>
                <sphereGeometry args={[0.095, 12, 12]} />
                <meshStandardMaterial color={palette.skin} />
              </mesh>
              <mesh position={[0, -0.58, 0.08]}>
                <boxGeometry args={[0.15, 0.28, 0.03]} />
                <meshStandardMaterial color="#111827" />
              </mesh>
              <mesh position={[0, -0.58, 0.1]}>
                <boxGeometry args={[0.12, 0.22, 0.01]} />
                <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.8} />
              </mesh>
            </group>
          </>
        )}
      </group>
    </group>
  );
};
