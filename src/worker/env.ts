import type { UserProfile } from '../shared/types';
import type { LiveQuizRoomDO } from './durable-objects/LiveQuizRoomDO';

export interface WorkerEnv {
  DB: D1Database;
  LIVE_QUIZ_ROOM: DurableObjectNamespace<LiveQuizRoomDO>;
  ASSETS?: Fetcher;
  APP_NAME?: string;
  APP_URL?: string;
  SESSION_SECRET?: string;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET?: string;
  TURNSTILE_HOSTNAMES?: string;
}

export interface AppVariables {
  user: UserProfile;
  sessionId: string;
}

export type AppHonoEnv = {
  Bindings: WorkerEnv;
  Variables: AppVariables;
};
