// Generated from the approved narration using Micha's private Fish Audio voice.
// Keys and API requests stay outside the browser application.
const durations: Record<string, number> = {
  "E01_S01": 30.093042,
  "E01_S02": 28.029375,
  "E01_S03": 28.656292,
  "E01_S04": 28.734667,
  "E01_S05": 28.682417,
  "E01_S06": 29.44,
  "E01_S07": 29.100375,
  "E01_S08": 33.750167,
  "E01_S09": 29.622833,
  "E01_S10": 29.622833,
  "E01_S11": 31.477542,
  "E01_S12": 28.969792,
  "E01_S13": 29.07425,
  "E01_S14": 29.492208,
  "E01_S15": 33.149375,
  "E01_S16": 32.417958,
  "E02_S01": 33.933042,
  "E02_S02": 30.171417,
  "E02_S03": 37.381208,
  "E02_S04": 31.373042,
  "E02_S05": 36.075083,
  "E02_S06": 32.496292,
  "E02_S07": 35.108542,
  "E02_S08": 30.328125,
  "E02_S09": 34.29875,
  "E02_S10": 34.351,
  "E02_S11": 36.388542,
  "E02_S12": 33.802417,
  "E02_S13": 34.50775,
  "E02_S14": 33.697958,
  "E02_S15": 39.31425,
  "E02_S16": 38.635083,
  "E03_S01": 29.38775,
  "E03_S02": 30.641625,
  "E03_S03": 30.824458,
  "E03_S04": 37.799167,
  "E03_S05": 39.549375,
  "E03_S06": 35.004083,
  "E03_S07": 31.660375,
  "E03_S08": 33.044875,
  "E03_S09": 40.437542,
  "E03_S10": 43.311,
  "E03_S11": 35.552625,
  "E03_S12": 35.291417,
  "E03_S13": 33.697958,
  "E03_S14": 36.8065,
  "E03_S15": 36.310167,
  "E03_S16": 36.623667,
  "E03_S17": 33.854667,
  "E03_S18": 39.471,
  "E03_S19": 40.724875,
  "E03_S20": 37.746917
};

export function withFishAudio<T extends { id: number; duration: number; audio?: string; caption?: string }>(episode: number, scene: T): T {
  const id = `E${String(episode).padStart(2, '0')}_S${String(scene.id).padStart(2, '0')}`;
  const duration = durations[id];
  if (!duration) throw new Error(`Fehlende Historia-Aufnahme: ${id}`);
  return {
    ...scene,
    audio: `/assets/fish-micha-v1/${id}.mp3`,
    duration,
    ...(episode === 1 ? { caption: `/assets/fish-micha-v1/${id}.vtt` } : {}),
  };
}
