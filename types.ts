export type UserRole = 'Participant' | 'Facilitator' | 'Admin';
export type AwarenessLevel = 'Low' | 'Medium' | 'High';
export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';
export type QuestionType = 'SingleChoice' | 'MultipleChoice' | 'TrueFalse' | 'Text';
export type FieldworkMethod = 'Survey' | 'Interview' | 'Observations';

export interface Community {
  id: string;
  name: string;
  location: string;
  population_estimate: number;
  description: string;
  contact_person: string;
  contact_email: string;
  awareness_level: AwarenessLevel;
  created_at: string;
  updated_at: string;
}

export interface AppUser {
  id: string;
  community_id: string;
  first_name: string;
  last_name: string;
  role: UserRole;
  age_group: string;
  phone: string | null;
  email: string | null;
  registration_date: string;
  created_at: string;
}

export interface Quiz {
  _id: string;
  community_id: string | null;
  title: string;
  description: string;
  difficulty_level: DifficultyLevel;
  time_limit_seconds: number | null;
  is_published: boolean;
  created_by: string;
  created_at: string;
  updated_at: string;
  questions?: Question[];
}

export interface Question {
  _id: string;
  quiz_id: string;
  text: string;
  question_type: QuestionType;
  explanation: string;
  points: number;
  order_index: number;
  created_at: string;
  options?: Option[];
}

export interface Option {
  _id: string;
  question_id: string;
  option_text: string;
  is_correct: boolean;
  media_url: string | null;
  order_index: number;
  created_at: string;
}

export interface Attempt {
  _id: string;
  quiz_id: string;
  user_id: string;
  started_at: string;
  completed_at: string | null;
  score: number;
  passed: boolean;
  duration_seconds: number;
  created_at: string;
}

export interface AttemptAnswer {
  id: string;
  attempt_id: string;
  question_id: string;
  option_id: string | null;
  text_answer: string | null;
  is_correct: boolean;
  points_awarded: number;
  created_at: string;
}

export interface Module {
  id: string;
  title: string;
  content_html: string;
  content_url: string | null;
  community_id: string | null;
  related_quiz_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface FieldworkRecord {
  id: string;
  community_id: string;
  conducted_by: string;
  date_conducted: string;
  method_used: FieldworkMethod;
  notes: string;
  sample_size: number;
  ethics_consent_obtained: boolean;
  attachments_url: string | null;
  created_at: string;
}

export interface Feedback {
  id: string;
  attempt_id: string | null;
  user_id: string;
  rating: number;
  comment: string;
  created_at: string;
}
