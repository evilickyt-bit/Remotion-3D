import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import type {ScenarioId} from '../timeline';

interface ScenarioProps {
  scenario: ScenarioId;
  focus?: 'default' | 'window-map' | 'router-cushions' | 'postits';
}

export const Scenarios3D: React.FC<ScenarioProps> = ({scenario, focus = 'default'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  if (scenario === 'oficina-dixon') {
    return (
      <group>
        {/* Back wall */}
        <mesh position={[0, 1.5, -2.8]} receiveShadow>
          <planeGeometry args={[12, 8]} />
          <meshStandardMaterial color="#e8d5b5" roughness={0.9} />
        </mesh>
        {/* Wood floor */}
        <mesh position={[0, -1.16, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[14, 12]} />
          <meshStandardMaterial color="#8b5e34" roughness={0.8} />
        </mesh>
        {/* Window showing daytime sky & mountain */}
        <group position={[1.55, 1.25, -2.72]}>
          <mesh>
            <boxGeometry args={[2.1, 2.2, 0.08]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <planeGeometry args={[1.88, 1.98]} />
            <meshBasicMaterial color="#7dd3fc" />
          </mesh>
          {/* Mountain silhouette */}
          <mesh position={[-0.35, -0.55, 0.06]}>
            <coneGeometry args={[0.95, 1.0, 4]} />
            <meshBasicMaterial color="#15803d" />
          </mesh>
          <mesh position={[0.45, -0.65, 0.06]}>
            <coneGeometry args={[0.8, 0.85, 4]} />
            <meshBasicMaterial color="#166534" />
          </mesh>
        </group>

        {/* Poster "4tech · NetUno" on left wall */}
        <group position={[-1.65, 1.35, -2.72]}>
          <mesh>
            <boxGeometry args={[1.35, 1.75, 0.06]} />
            <meshStandardMaterial color="#1e3a8a" />
          </mesh>
          <mesh position={[0, 0.35, 0.04]}>
            <boxGeometry args={[1.1, 0.35, 0.02]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.4} />
          </mesh>
          <mesh position={[0, -0.25, 0.04]}>
            <boxGeometry args={[0.95, 0.14, 0.02]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
          <mesh position={[0, -0.52, 0.04]}>
            <boxGeometry args={[0.7, 0.12, 0.02]} />
            <meshStandardMaterial color="#facc15" />
          </mesh>
        </group>

        {/* Commercial desk in front/side */}
        <group position={[0, -0.78, 0.95]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[3.4, 0.14, 0.9]} />
            <meshStandardMaterial color="#b47b47" roughness={0.6} />
          </mesh>
          {/* Open laptop */}
          <group position={[-0.95, 0.08, 0]}>
            <mesh>
              <boxGeometry args={[0.62, 0.03, 0.42]} />
              <meshStandardMaterial color="#1f2937" />
            </mesh>
            <mesh position={[0, 0.22, -0.2]} rotation={[-0.25, 0, 0]}>
              <boxGeometry args={[0.62, 0.42, 0.03]} />
              <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={0.35} />
            </mesh>
          </group>
          {/* Fiber flyers stack */}
          <mesh position={[0.95, 0.09, 0.1]} rotation={[0, 0.2, 0]}>
            <boxGeometry args={[0.42, 0.04, 0.56]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
          <mesh position={[0.95, 0.115, 0.1]} rotation={[0, 0.2, 0]}>
            <boxGeometry args={[0.38, 0.01, 0.2]} />
            <meshStandardMaterial color="#2563eb" />
          </mesh>
        </group>

        {/* Subtle warm sun highlight when focusing window */}
        {focus === 'window-map' && (
          <pointLight position={[1.5, 1.8, -1.0]} intensity={1.8} color="#fef08a" />
        )}
      </group>
    );
  }

  if (scenario === 'cafe-liskey') {
    const routerBlink = Math.sin(t * 9) > 0 ? 1.8 : 0.2;
    return (
      <group>
        {/* Warm olive-tinted office wall */}
        <mesh position={[0, 1.5, -2.8]} receiveShadow>
          <planeGeometry args={[12, 8]} />
          <meshStandardMaterial color="#d9d2b6" roughness={0.9} />
        </mesh>
        {/* Floor */}
        <mesh position={[0, -1.16, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[14, 12]} />
          <meshStandardMaterial color="#7c5636" roughness={0.85} />
        </mesh>

        {/* Coverage Map board behind Liskey */}
        <group position={[-1.4, 1.35, -2.72]}>
          <mesh>
            <boxGeometry args={[1.9, 1.4, 0.06]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
          {/* Red marker "Sin caja NAP" */}
          <mesh position={[0.35, 0.15, 0.05]}>
            <sphereGeometry args={[0.14, 16, 16]} />
            <meshStandardMaterial color="#dc2626" emissive="#dc2626" emissiveIntensity={0.6} />
          </mesh>
          <mesh position={[-0.3, -0.2, 0.04]}>
            <boxGeometry args={[0.9, 0.08, 0.01]} />
            <meshStandardMaterial color="#65a30d" />
          </mesh>
        </group>

        {/* Desk with coffee thermos, laptop & blinking green router */}
        <group position={[0, -0.78, 0.92]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[3.4, 0.14, 0.92]} />
            <meshStandardMaterial color="#a47148" roughness={0.65} />
          </mesh>
          {/* Coffee thermos */}
          <mesh position={[-1.15, 0.28, -0.05]} castShadow>
            <cylinderGeometry args={[0.13, 0.14, 0.44, 16]} />
            <meshStandardMaterial color="#365314" roughness={0.4} />
          </mesh>
          {/* Router with blinking green light */}
          <group position={[1.0, 0.13, 0.05]}>
            <mesh castShadow>
              <boxGeometry args={[0.48, 0.12, 0.3]} />
              <meshStandardMaterial color="#1f2937" roughness={0.5} />
            </mesh>
            {/* Antennas */}
            <mesh position={[-0.16, 0.2, -0.1]}>
              <cylinderGeometry args={[0.015, 0.015, 0.32, 8]} />
              <meshStandardMaterial color="#111827" />
            </mesh>
            <mesh position={[0.16, 0.2, -0.1]}>
              <cylinderGeometry args={[0.015, 0.015, 0.32, 8]} />
              <meshStandardMaterial color="#111827" />
            </mesh>
            {/* Blinking green LED */}
            <mesh position={[0, 0.01, 0.16]}>
              <sphereGeometry args={[0.04, 12, 12]} />
              <meshStandardMaterial
                color="#22c55e"
                emissive="#22c55e"
                emissiveIntensity={routerBlink}
              />
            </mesh>
          </group>
        </group>

        {/* Visible cushions near back right (especially highlighted in 00:44-00:50) */}
        <group position={[1.55, -0.35, -1.9]}>
          <mesh position={[0, 0, 0]} rotation={[0, -0.3, 0.2]}>
            <boxGeometry args={[0.58, 0.58, 0.22]} />
            <meshStandardMaterial color={focus === 'router-cushions' ? '#f97316' : '#d97706'} />
          </mesh>
          <mesh position={[0.48, -0.05, 0.12]} rotation={[0, -0.5, -0.18]}>
            <boxGeometry args={[0.52, 0.52, 0.22]} />
            <meshStandardMaterial color={focus === 'router-cushions' ? '#ec4899' : '#be185d'} />
          </mesh>
        </group>
      </group>
    );
  }

  if (scenario === 'supervision-maria') {
    const alertPulse = 0.5 + Math.abs(Math.sin(t * 5)) * 0.8;
    return (
      <group>
        {/* Cooler, slightly tense supervision office wall */}
        <mesh position={[0, 1.5, -2.8]} receiveShadow>
          <planeGeometry args={[12, 8]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.85} />
        </mesh>
        <mesh position={[0, -1.16, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[14, 12]} />
          <meshStandardMaterial color="#475569" roughness={0.8} />
        </mesh>

        {/* Whiteboard "META DEL MES" with yellow post-its (pending tickets) */}
        <group position={[-1.25, 1.35, -2.7]}>
          <mesh>
            <boxGeometry args={[2.2, 1.5, 0.08]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
          {/* Yellow post-its representing 14 pending tickets */}
          {Array.from({length: 8}).map((_, i) => (
            <mesh
              key={i}
              position={[
                -0.75 + (i % 4) * 0.48,
                i < 4 ? 0.25 : -0.25,
                0.05,
              ]}
              rotation={[0, 0, ((i % 3) - 1) * 0.08]}
            >
              <boxGeometry args={[0.28, 0.28, 0.015]} />
              <meshStandardMaterial color="#facc15" />
            </mesh>
          ))}
        </group>

        {/* Wall screen with "★ 1 estrella" alert */}
        <group position={[1.45, 1.45, -2.68]}>
          <mesh>
            <boxGeometry args={[1.55, 0.95, 0.08]} />
            <meshStandardMaterial color="#111827" />
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <planeGeometry args={[1.38, 0.78]} />
            <meshStandardMaterial
              color="#7f1d1d"
              emissive="#ef4444"
              emissiveIntensity={alertPulse}
            />
          </mesh>
        </group>

        {/* Subtle intense overhead red/purple tint */}
        <pointLight position={[1.4, 1.8, -1.2]} intensity={focus === 'postits' ? 2.2 : 1.4} color="#f87171" />
      </group>
    );
  }

  if (scenario === 'orlando-antonio') {
    const sway = Math.sin(t * 2.2) * 0.1;
    return (
      <group>
        {/* Sunny Orlando sky backdrop */}
        <mesh position={[0, 1.2, -5.0]}>
          <planeGeometry args={[18, 12]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
        {/* Warm sun */}
        <mesh position={[2.2, 2.6, -4.6]}>
          <sphereGeometry args={[0.75, 24, 24]} />
          <meshBasicMaterial color="#fde047" />
        </mesh>
        {/* Sunny ground / highway */}
        <mesh position={[0, -1.6, -1.5]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[18, 12]} />
          <meshStandardMaterial color="#eab308" roughness={0.9} />
        </mesh>

        {/* City skyline silhouette */}
        {[-3.2, -2.1, -1.2, 1.6, 2.6, 3.4].map((x, idx) => (
          <mesh key={idx} position={[x, -0.4 + (idx % 3) * 0.35, -3.9]}>
            <boxGeometry args={[0.75, 2.2 + (idx % 3) * 0.7, 0.6]} />
            <meshStandardMaterial color="#0284c7" />
          </mesh>
        ))}

        {/* Two swaying 3D palm trees */}
        {[-2.2, 2.1].map((px, i) => (
          <group key={i} position={[px, -1.55, -2.2]} rotation={[0, 0, sway * (i === 0 ? 1 : -1)]}>
            <mesh position={[0, 1.4, 0]}>
              <cylinderGeometry args={[0.1, 0.18, 2.8, 10]} />
              <meshStandardMaterial color="#78350f" />
            </mesh>
            {[0, 1.2, 2.4, 3.6, 4.8].map((ang, k) => (
              <mesh
                key={k}
                position={[Math.cos(ang) * 0.45, 2.85, Math.sin(ang) * 0.45]}
                rotation={[0.35, -ang, 0.8]}
              >
                <boxGeometry args={[0.9, 0.08, 0.25]} />
                <meshStandardMaterial color="#16a34a" />
              </mesh>
            ))}
          </group>
        ))}

        {/* Floating 3D WhatsApp Voice Note Card */}
        <group position={[0, 0.35 + Math.sin(t * 2.0) * 0.06, 0.4]}>
          <mesh castShadow>
            <boxGeometry args={[3.1, 1.5, 0.16]} />
            <meshStandardMaterial color="#dcfce7" roughness={0.4} />
          </mesh>
          {/* Green avatar sphere */}
          <mesh position={[-1.05, 0.28, 0.11]}>
            <cylinderGeometry args={[0.26, 0.26, 0.06, 20]} />
            <meshStandardMaterial color="#16a34a" />
          </mesh>
          {/* Animated 3D green audio wave bars */}
          {Array.from({length: 10}).map((_, i) => {
            const barH = 0.18 + Math.abs(Math.sin(t * 10 + i * 0.7)) * 0.55;
            return (
              <mesh key={i} position={[-0.45 + i * 0.18, -0.25, 0.11]}>
                <boxGeometry args={[0.1, barH, 0.06]} />
                <meshStandardMaterial
                  color="#16a34a"
                  emissive="#22c55e"
                  emissiveIntensity={0.45}
                />
              </mesh>
            );
          })}
        </group>
      </group>
    );
  }

  // Final transition: narrow dead-end residential alley with far utility pole & dog warning sign
  return (
    <group>
      <mesh position={[0, 1.5, -8]}>
        <planeGeometry args={[20, 14]} />
        <meshBasicMaterial color="#1e293b" />
      </mesh>
      {/* Alley ground */}
      <mesh position={[0, -1.4, -3]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.5, 16]} />
        <meshStandardMaterial color="#334155" roughness={0.95} />
      </mesh>
      {/* Left & right narrow residential walls */}
      <mesh position={[-2.6, 0.8, -3]}>
        <boxGeometry args={[0.5, 4.8, 16]} />
        <meshStandardMaterial color="#475569" roughness={0.9} />
      </mesh>
      <mesh position={[2.6, 0.8, -3]}>
        <boxGeometry args={[0.5, 4.8, 16]} />
        <meshStandardMaterial color="#64748b" roughness={0.9} />
      </mesh>
      {/* Far-away utility pole (3 blocks away) */}
      <group position={[0.4, 0, -9.2]}>
        <mesh position={[0, 2.0, 0]}>
          <cylinderGeometry args={[0.1, 0.14, 5.5, 8]} />
          <meshStandardMaterial color="#78716c" />
        </mesh>
        <mesh position={[0, 4.2, 0]}>
          <boxGeometry args={[1.6, 0.14, 0.14]} />
          <meshStandardMaterial color="#57534e" />
        </mesh>
      </group>
      {/* Humorous dog warning sign */}
      <group position={[-1.4, 0.4, -2.2]} rotation={[0, 0.25, 0]}>
        <mesh>
          <boxGeometry args={[0.95, 0.95, 0.08]} />
          <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.05]}>
          <boxGeometry args={[0.72, 0.18, 0.02]} />
          <meshStandardMaterial color="#dc2626" />
        </mesh>
      </group>
    </group>
  );
};
