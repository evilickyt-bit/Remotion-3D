export type Speaker = 'DIXON' | 'LISKEY' | 'MARIA' | 'ANTONIO';

export type ScenarioId =
  | 'oficina-dixon'
  | 'cafe-liskey'
  | 'supervision-maria'
  | 'orlando-antonio'
  | 'callejon-final';

export interface DialogueSegment {
  id: number;
  speaker: Speaker;
  scenario: ScenarioId;
  /** Start time in seconds */
  start: number;
  /** End time in seconds */
  end: number;
  /** Subtitle text */
  text: string;
  /** Optional camera focus hint for subtle framing shifts */
  focus?: 'default' | 'window-map' | 'router-cushions' | 'postits';
}

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const VIDEO_DURATION_SECONDS = 76.5;
export const VIDEO_DURATION_FRAMES = Math.round(VIDEO_DURATION_SECONDS * VIDEO_FPS); // 2295

export const END_CARD_START = 73.0; // 01:13

export const SPEAKER_META: Record<
  Speaker,
  {label: string; pillColor: string; pillTextColor: string; modelPath: string}
> = {
  DIXON: {
    label: 'DIXON · VENTAS',
    pillColor: '#2563eb', // Azul
    pillTextColor: '#ffffff',
    modelPath: '/models/dixon.glb',
  },
  LISKEY: {
    label: 'LISKEY · VENTAS',
    pillColor: '#65a30d', // Verde lima
    pillTextColor: '#ffffff',
    modelPath: '/models/liskey.glb',
  },
  MARIA: {
    label: 'MARÍA · SUPERVISORA',
    pillColor: '#7e22ce', // Morado
    pillTextColor: '#ffffff',
    modelPath: '/models/maria.glb',
  },
  ANTONIO: {
    label: 'ANTONIO · NOTA DE VOZ',
    pillColor: '#16a34a', // Verde WhatsApp
    pillTextColor: '#ffffff',
    modelPath: '/models/antonio.glb',
  },
};

export const DIALOGUE_SEGMENTS: DialogueSegment[] = [
  {
    id: 0,
    speaker: 'DIXON',
    scenario: 'oficina-dixon',
    start: 0,
    end: 13,
    focus: 'default',
    text: '¡Claro que sí, mi reina! Fibra óptica real, simétrica, con TV streaming hasta en el baño. ¿El poste a tres cuadras? ¡Nuestros técnicos son Spider-Man con casco! ¡Agendada hoy mismo!',
  },
  {
    id: 1,
    speaker: 'LISKEY',
    scenario: 'cafe-liskey',
    start: 13,
    end: 19,
    focus: 'default',
    text: 'Dixon… dime que no le vendiste a la señora del callejón sin salida.',
  },
  {
    id: 2,
    speaker: 'DIXON',
    scenario: 'oficina-dixon',
    start: 19,
    end: 23,
    focus: 'window-map',
    text: 'No, no, es un pasaje peatonal con vista a la montaña.',
  },
  {
    id: 3,
    speaker: 'LISKEY',
    scenario: 'cafe-liskey',
    start: 23,
    end: 30,
    focus: 'default',
    text: 'Ahí no hay caja NAP ni en sueños. Y tiene un perro que desayuna instaladores.',
  },
  {
    id: 4,
    speaker: 'DIXON',
    scenario: 'oficina-dixon',
    start: 30,
    end: 36,
    focus: 'window-map',
    text: 'Liskey, uno vende la visión. De la ingeniería que se encarguen Adrián y Andriaike.',
  },
  {
    id: 5,
    speaker: 'MARIA',
    scenario: 'supervision-maria',
    start: 36,
    end: 44,
    focus: 'default',
    text: 'Buenos días, equipo. Necesito tres cierres antes del mediodía y que alguien explique por qué nos pusieron una estrella.',
  },
  {
    id: 6,
    speaker: 'LISKEY',
    scenario: 'cafe-liskey',
    start: 44,
    end: 50,
    focus: 'router-cushions',
    text: 'Porque el cliente dijo que la luz verde del router le combinaba mal con los cojines.',
  },
  {
    id: 7,
    speaker: 'MARIA',
    scenario: 'supervision-maria',
    start: 50,
    end: 53,
    focus: 'default',
    text: 'Dios mío, dame paciencia porque si me das fuerza…',
  },
  {
    id: 8,
    speaker: 'ANTONIO',
    scenario: 'orlando-antonio',
    start: 53,
    end: 65,
    focus: 'default',
    text: '¡Epa, mi gente de 4tech! Aquí desde Orlando. ¿Alguien sabe cómo se dice empalme de fusión en inglés? ¡Bendiciones y a facturar!',
  },
  {
    id: 9,
    speaker: 'DIXON',
    scenario: 'oficina-dixon',
    start: 65,
    end: 69,
    focus: 'default',
    text: 'Qué grande Antonio, dejó su alma en el grupo de WhatsApp.',
  },
  {
    id: 10,
    speaker: 'MARIA',
    scenario: 'supervision-maria',
    start: 69,
    end: 73,
    focus: 'postits',
    text: 'Y dejó catorce tickets pendientes que todavía me reclaman.',
  },
];

export function getActiveSegment(timeSec: number): DialogueSegment | null {
  if (timeSec >= END_CARD_START) {
    return null;
  }
  return (
    DIALOGUE_SEGMENTS.find((seg) => timeSec >= seg.start && timeSec < seg.end) ??
    DIALOGUE_SEGMENTS[DIALOGUE_SEGMENTS.length - 1]
  );
}

/**
 * Splits a dialogue line into short, punchy subtitle phrases (~5-7 words)
 * synchronized proportionally across the segment duration.
 */
export function getSubtitleChunk(segment: DialogueSegment, timeSec: number): string {
  const words = segment.text.trim().split(/\s+/);
  const chunkSize = 6;
  const chunks: string[] = [];
  for (let i = 0; i < words.length; i += chunkSize) {
    chunks.push(words.slice(i, i + chunkSize).join(' '));
  }
  const duration = Math.max(0.1, segment.end - segment.start);
  const progress = Math.min(0.9999, Math.max(0, (timeSec - segment.start) / duration));
  const idx = Math.floor(progress * chunks.length);
  return chunks[idx] ?? segment.text;
}
