export type CelestialTarget = 'galaxy' | 'planet' | 'station' | 'belt';

export interface FeatureCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  badge: string;
  stats: string;
}

export interface CosmicMetric {
  id: string;
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  change: string;
  subtext: string;
}

export interface SoundState {
  isPlaying: boolean;
  volume: number;
}
