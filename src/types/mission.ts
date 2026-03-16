export type Direction = 'straight' | 'left' | 'right' | 'back';

export interface LatLng {
  lat: number;
  lng: number;
}

export interface MissionStop {
  id: string;
  question: string;
  questionEs: string;
  hint: string;
  location: LatLng;
  answer: string;
}

export interface Mission {
  id: string;
  title: string;
  neighborhood: string;
  center: LatLng;
  zoom: number;
  stops: MissionStop[];
}

export interface DirectionOption {
  direction: Direction;
  icon: string;
  labelEs: string;
}

export const DIRECTION_OPTIONS: DirectionOption[] = [
  { direction: 'straight', icon: '⬆️', labelEs: 'Sigue recto' },
  { direction: 'left', icon: '⬅️', labelEs: 'Gira a la izquierda' },
  { direction: 'right', icon: '➡️', labelEs: 'Gira a la derecha' },
  { direction: 'back', icon: '⬇️', labelEs: 'Da la vuelta' },
];
