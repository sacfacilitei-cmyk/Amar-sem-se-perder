
import React from 'react';

export enum ProfileType {
  SEGURA = 'SEGURA',
  EQUILIBRIO = 'EQUILIBRIO',
  INTENSA = 'INTENSA',
  CUIDADO = 'CUIDADO'
}

export interface ProfileInfo {
  title: string;
  description: string;
  points: string[];
}

export interface CheckInQuestion {
  id: string;
  icon: string;
  text: string;
}

export interface Exercise {
  id: string;
  title: string;
  description: string;
  content: React.ReactNode;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: { text: string; score: number }[];
}
