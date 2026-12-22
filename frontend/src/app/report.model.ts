//shape of report objects to match java records

export interface ReportInfo {
  type: string; //follow ups - for example
  title: string;
  description: string;
}

export interface ReportResult {
  type: string;
  title: string;
  description: string;
  generatedAt: string;
  columns: string[];
  rows: string[][];
  rowCount: number;
}

export interface ReportFilters {
  keyword: string;
  trackingStatus: string;
  from: string;
  to: string;
}

export interface NotificationSettings {
  emailEnabled: boolean;
  notifyStatusChange: boolean;
  notifyNewTrials: boolean;
  accountEmail: String;
  conditions: WatchedConditions[];
  maxConditions: number;
}

export interface WatchedConditions {
  id: number;
  term: string;
  recruitingOnly: boolean;
}

export interface updatePreferencesRequest {
  emailEnabled: boolean;
  notifyStatusChange: boolean;
  notifyNewTrials: boolean;
}

export interface AppNotification {
  id: number;
  type: 'STATUS_CHANGE' | 'NEW_TRIAL';
  nctId: string | null;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
}
