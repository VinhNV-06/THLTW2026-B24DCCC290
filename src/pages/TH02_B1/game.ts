
export type Choice = 'Kéo' | 'Búa' | 'Bao';

export interface GameHistory {
  key: number;
  userChoice: Choice;
  computerChoice: Choice;
  result: 'Thắng' | 'Thua' | 'Hòa';
  time: string;
}