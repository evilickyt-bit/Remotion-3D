import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  END_CARD_START,
  SPEAKER_META,
  getActiveSegment,
  getSubtitleChunk,
} from './timeline';
import {SceneCanvas} from './components/SceneCanvas';

/**
 * Main 9:16 Remotion composition for "Conéctame el Alma" · 4tech.
 * `ENABLE_AUDIO` stays false while public/audio/escena1.mp3 is not in the
 * repo: referencing a missing static file breaks the render (404 in CI).
 * Add the mp3 at public/audio/escena1.mp3 and set this to true to enable it.
 */
const ENABLE_AUDIO = false;

export const ConectameElAlma: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const timeSec = frame / fps;

  const isEndCard = timeSec >= END_CARD_START;
  const active = getActiveSegment(timeSec);
  const scenario = isEndCard ? 'callejon-final' : active?.scenario ?? 'oficina-dixon';
  const speaker = active?.speaker ?? null;
  const meta = speaker ? SPEAKER_META[speaker] : null;
  const subtitle = active ? getSubtitleChunk(active, timeSec) : '';
  const segmentTime = active ? timeSec - active.start : 0;

  // Smooth fade for end card overlay (01:13 - 01:16.5)
  const endCardOpacity = isEndCard
    ? interpolate(timeSec, [END_CARD_START, END_CARD_START + 0.45], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <AbsoluteFill
      style={{
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        background:
          'linear-gradient(180deg, #e8d5b5 0%, #e8d5b5 68%, #9e6e44 68%, #6e4726 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Optional audio track connected from public/audio/escena1.mp3 */}
      {ENABLE_AUDIO && <Audio src={staticFile('audio/escena1.mp3')} />}

      {/* Fixed Header */}
      <div
        style={{
          position: 'absolute',
          top: 58,
          left: 56,
          right: 56,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          zIndex: 10,
        }}
      >
        <div
          style={{
            fontSize: 48,
            fontWeight: 900,
            color: '#ffffff',
            WebkitTextStroke: '8px #111111',
            paintOrder: 'stroke fill',
            textShadow: '0 5px 0 rgba(17,17,17,0.65)',
            letterSpacing: '-0.02em',
            textAlign: 'center',
          }}
        >
          “Conéctame el Alma” · 4tech
        </div>

        {/* White pill with black border */}
        <div
          style={{
            backgroundColor: '#ffffff',
            border: '6px solid #111111',
            borderRadius: 20,
            padding: '12px 30px',
            boxShadow: '0 7px 0 rgba(17,17,17,0.85)',
            fontSize: 30,
            fontWeight: 900,
            color: '#1f2937',
            letterSpacing: '0.03em',
          }}
        >
          META DEL MES: <span style={{color: '#dc2626'}}>¡SÍ SE PUEDE!</span>
        </div>
      </div>

      {/* Central vertical 3D Canvas card */}
      <div
        style={{
          position: 'absolute',
          top: 260,
          left: 86,
          width: 908,
          height: 1060,
          borderRadius: 44,
          overflow: 'hidden',
          border: '10px solid #111111',
          boxShadow: '0 18px 0 rgba(17,17,17,0.85)',
          backgroundColor: '#1e293b',
          zIndex: 5,
        }}
      >
        <SceneCanvas
          width={908}
          height={1060}
          scenario={scenario}
          speaker={speaker}
          focus={active?.focus}
          segmentTime={segmentTime}
          isEndCard={isEndCard}
        />

        {/* End card blurred overlay inside the 3D frame */}
        {isEndCard && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(17, 17, 17, 0.58)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 32,
              padding: 48,
              opacity: endCardOpacity,
            }}
          >
            <div
              style={{
                backgroundColor: '#7e22ce',
                border: '6px solid #111111',
                borderRadius: 999,
                padding: '16px 40px',
                color: '#ffffff',
                fontSize: 36,
                fontWeight: 900,
              }}
            >
              4TECH · NETUNO
            </div>
            <div
              style={{
                fontSize: 78,
                fontWeight: 900,
                color: '#ffffff',
                WebkitTextStroke: '9px #111111',
                paintOrder: 'stroke fill',
                textAlign: 'center',
                lineHeight: 1.08,
              }}
            >
              Escena 2:
              <br />
              La calle y el perro
            </div>
            <div
              style={{
                fontSize: 36,
                fontWeight: 800,
                color: '#f8fafc',
                textAlign: 'center',
              }}
            >
              Adrián y Andriaike entran en acción →
            </div>
          </div>
        )}
      </div>

      {/* Speaker Pill */}
      {meta && !isEndCard && (
        <div
          style={{
            position: 'absolute',
            top: 1356,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 10,
          }}
        >
          <div
            style={{
              backgroundColor: meta.pillColor,
              color: meta.pillTextColor,
              border: '6px solid #111111',
              borderRadius: 999,
              padding: '12px 38px',
              boxShadow: '0 8px 0 rgba(17,17,17,0.85)',
              fontSize: 36,
              fontWeight: 900,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            {meta.label}
          </div>
        </div>
      )}

      {/* Outlined White Subtitles */}
      {!isEndCard && (
        <div
          style={{
            position: 'absolute',
            top: 1468,
            left: 60,
            right: 60,
            bottom: 80,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            textAlign: 'center',
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontSize: 56,
              fontWeight: 900,
              lineHeight: 1.18,
              color: '#ffffff',
              WebkitTextStroke: '9px #111111',
              paintOrder: 'stroke fill',
              textShadow: '0 6px 0 rgba(17,17,17,0.75)',
              letterSpacing: '-0.02em',
            }}
          >
            {subtitle}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
