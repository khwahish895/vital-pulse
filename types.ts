
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  WELLNESS_CHAT = 'WELLNESS_CHAT',
  LIVE_ASSISTANT = 'LIVE_ASSISTANT',
  HEALTH_SEARCH = 'HEALTH_SEARCH',
}

export interface HealthMetric {
  date: string;
  value: number;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  sources?: Array<{
    title: string;
    uri: string;
  }>;
}

export interface LiveState {
  isActive: boolean;
  isInterrupted: boolean;
}
