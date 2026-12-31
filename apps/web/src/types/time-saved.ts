export interface TimeSavedConfig {
  minutes_per_evaluation: number;
  credits_per_evaluation: number;
}

export interface TimeSavedResponse {
  time_saved: TimeSavedConfig;
}

export interface TimeSavedLineProps {
  credits: number;
  perMonth?: boolean;
  pastTense?: boolean;
}