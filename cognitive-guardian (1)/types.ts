
export type Role = 'landing' | 'patient' | 'caregiver' | 'institution';

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai' | 'family';
  timestamp: Date;
  type: 'text' | 'voice' | 'image';
  duration?: number; // for voice
  status?: 'sent' | 'delivered' | 'read';
  imageUrl?: string;
  senderName?: string; // for family messages
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  avatar: string;
  status: 'online' | 'offline';
  lastActive: string;
}

export interface DailyTask {
  id: string;
  title: string;
  time: string;
  completed: boolean;
  type: 'medication' | 'activity' | 'social';
}

export interface GameStats {
  memoryScore: number;
  mathScore: number;
  streak: number;
  history: { date: string; game: string; score: number }[];
}

export type GameDifficulty = 'easy' | 'medium' | 'hard';

export interface PatientProfile {
  id: string;
  name: string;
  age: number;
  stage: 'Early' | 'Middle' | 'Late';
  cognitiveScore: number; // 0-100
  mood: 'Happy' | 'Neutral' | 'Anxious';
  location: string;
  lastActive: string;
  // Emergency Card Details
  bloodType?: string;
  allergies?: string;
  conditions?: string[];
  emergencyContactPhone?: string;
  address?: string;
}

export interface PointLog {
  id: string;
  source: string;
  points: number;
  timestamp: Date;
}

export interface MemoryTreeState {
  stage: 'seed' | 'sprout' | 'sapling' | 'tree' | 'bloom';
  points: number;
  history: PointLog[];
}

export interface Alert {
  id: string;
  residentName: string;
  type: 'emergency' | 'important' | 'routine';
  message: string;
  timestamp: string;
  status: 'pending' | 'processing' | 'resolved';
}

export interface Weather {
  temp: number;
  condition: 'Sunny' | 'Cloudy' | 'Rainy' | 'Snowy';
  text: string;
  humidity: number;
}

// --- Wellness Types ---
export interface Medication {
  id: string;
  name: string;
  dosage: string;
  time: string;
  taken: boolean;
}

export interface HealthRecord {
  id: string;
  type: 'bp' | 'mood' | 'sleep';
  value: string; // "120/80" or "Happy" or "4"
  timestamp: Date;
}

export interface MoodLog {
  mood: 'happy' | 'neutral' | 'sad';
  timestamp: Date;
}

// --- Cognitive Game Types ---
export type CognitiveGameType = 'menu' | 'math' | 'memory' | 'faceMatch' | 'itemSort' | 'timeOrder';

export interface FaceMatchGame {
  target: { name: string; avatar: string };
  options: string[];
}

export interface ItemSortGame {
  item: { name: string; category: 'food' | 'clothing' | 'tool' };
}

export interface TimeOrderGame {
  cards: { id: string; text: string; order: number }[];
  selected: string[];
}
