// Shared TypeScript interfaces antara Cloudflare Worker (Hono) dan React Client

export type UserRole = 'admin' | 'user';

export interface UserProfile {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  avatar_url?: string | null;
  has_google?: boolean;
}

export interface CategoryItem {
  id: number;
  name: string;
  description: string | null;
  duration_minutes: number;
  questions_count: number;
}

export type QuestionOption = string | { key?: string; value?: string; text?: string; points?: number };

export interface QuestionPublic {
  id: number;
  category_id?: number;
  category_name?: string;
  question_text: string;
  image_url: string | null;
  question_type: 'single' | 'multiple';
  options: QuestionOption[];
  points: number;
}

export interface QuestionFull extends QuestionPublic {
  correct_answers: string[];
  explanation: string | null;
  created_at?: string;
}

export interface ExamAnswerItem {
  id: number;
  question_order: number;
  selected_answers: string[];
  is_doubtful: boolean;
  is_correct?: boolean;
  points_earned?: number;
  question: QuestionPublic | QuestionFull;
}

export interface PracticeSessionInfo {
  id: number;
  category_name: string;
  total_questions: number;
  duration_minutes: number;
  remaining_seconds: number;
  started_at: string;
}

export interface PracticeReviewInfo {
  id: number;
  category_name: string;
  total_questions: number;
  correct_answers_count: number;
  score: number;
  started_at: string;
  finished_at: string;
  duration_taken: string;
}

export interface TryoutCategoryBreakdown {
  name: string;
  count: number;
}

export interface SimulationCatalogItem {
  id: number;
  title: string;
  description: string | null;
  badge?: string | null;
  price_label?: string;
  show_on_landing?: boolean;
  display_order?: number;
  duration_minutes: number;
  has_token: boolean;
  token?: string | null;
  passing_score: number;
  start_time: string | null;
  end_time: string | null;
  start_time_raw?: string | null;
  end_time_raw?: string | null;
  is_active?: boolean;
  is_open: boolean;
  randomize_questions?: boolean;
  package_preset?: 'skd_full' | 'twk_only' | 'tiu_only' | 'tkp_only' | 'custom' | null;
  draw_mode?: 'per_participant' | 'fixed';
  questions_count: number;
  participants_count?: number;
  /** Akses paket: 'free' | 'paid'. */
  access_type?: 'free' | 'paid';
  /** Status akses peserta (halaman peserta). */
  access_status?: 'free' | 'active' | 'expired' | 'locked';
  access_expires_at?: string | null;
  access_days_left?: number | null;
  purchase_url?: string | null;
  /** Jadwal mentah (ISO) untuk hitung mundur di browser. */
  start_time_iso?: string | null;
  end_time_iso?: string | null;
  /** Batas kesempatan per peserta (null = tanpa batas). */
  max_attempts?: number | null;
  /** true bila batas kesempatan berasal dari voucher yang dimasukkan peserta. */
  attempts_from_voucher?: boolean;
  attempts_used?: number;
  attempts_left?: number | null;
  /** Pilihan voucher yang bisa dibeli (paket berbayar). */
  voucher_variants?: { id: number; name: string; attempts: number | null; price: number }[];
  /** Pembahasan masih ditahan sampai jadwal selesai. */
  review_locked?: boolean;
  /** Ringkasan admin. */
  members_count?: number;
  codes_unused?: number;
  categories_summary?: TryoutCategoryBreakdown[];
  creator_name?: string;
  created_at?: string;
  active_session_id?: number | null;
  completed_session?: {
    id: number;
    score: number;
    is_passed: boolean;
    finished_at: string | null;
  } | null;
}

export interface PublicTryoutsResponse {
  packages: SimulationCatalogItem[];
  stats: {
    total_questions: number;
    total_packages: number;
    total_participants: number;
  };
}

export interface SimulationSessionInfo {
  id: number;
  simulation_title: string;
  duration_minutes: number;
  remaining_seconds: number;
  total_questions: number;
}

export interface SimulationReviewInfo {
  id: number;
  simulation_id?: number | null;
  simulation_title: string;
  total_questions: number;
  correct_answers_count: number;
  score: number;
  passing_score: number;
  is_passed: boolean;
  started_at: string;
  finished_at: string;
  duration_taken: string;
}

export interface ScoreHistoryPoint {
  session_id: number;
  title: string;
  score: number;
  finished_at: string;
  is_current: boolean;
}

export interface LiveQuizQuestionItem {
  id: number;
  topic: string;
  question_text: string;
  image_url: string | null;
  question_type: 'single' | 'multiple' | 'true_false';
  options: { key: string; text: string }[];
  correct_answers: string[];
  time_limit: number;
  explanation: string | null;
  created_at?: string;
}

export type LiveQuizStatus = 'lobby' | 'question' | 'reveal' | 'leaderboard' | 'finished';

export interface LiveQuizRoomSummary {
  id: number;
  title: string;
  pin_code: string;
  time_per_question: number;
  status: LiveQuizStatus;
  current_question_index: number;
  questions_count: number;
  participants_count: number;
  host_name: string;
  created_at?: string;
  already_joined?: boolean;
}

export interface LiveQuizParticipantState {
  id: number;
  rank: number;
  nickname: string;
  avatar: string;
  total_score: number;
  current_streak: number;
  max_streak: number;
  correct_count: number;
  is_me?: boolean;
}

export interface LiveQuizQuestionView {
  id: number;
  category_name: string;
  question_text: string;
  image_url: string | null;
  question_type: 'single' | 'multiple' | 'true_false';
  options: QuestionOption[];
  correct_answers: string[];
  explanation: string | null;
}

export interface LiveQuizHostState {
  room: {
    id: number;
    title: string;
    pin_code: string;
    status: LiveQuizStatus;
    time_per_question: number;
    remaining_seconds: number;
    current_question_index: number;
    total_questions: number;
    has_next_question: boolean;
  };
  participants: LiveQuizParticipantState[];
  participants_count: number;
  answered_count: number;
  correct_this_round: number;
  fastest_player: {
    nickname: string;
    avatar: string;
    response_time_sec: number;
    points_earned: number;
  } | null;
  option_distribution: Record<string, number>;
  current_question: LiveQuizQuestionView | null;
}

export interface LiveQuizPlayerState {
  room: {
    id: number;
    title: string;
    pin_code: string;
    status: LiveQuizStatus;
    time_per_question: number;
    remaining_seconds: number;
    current_question_index: number;
    total_questions: number;
  };
  me: {
    id: number;
    nickname: string;
    avatar: string;
    total_score: number;
    current_streak: number;
    max_streak: number;
    correct_count: number;
    rank: number;
    total_players: number;
    ahead_player: {
      nickname: string;
      score_diff: number;
    } | null;
  };
  my_answer: {
    has_answered: boolean;
    selected_answers?: string[];
    response_time_sec?: number;
    is_correct?: boolean | null;
    base_points?: number | null;
    streak_bonus?: number | null;
    points_earned?: number | null;
  };
  leaderboard: LiveQuizParticipantState[];
  current_question: LiveQuizQuestionView | null;
}
