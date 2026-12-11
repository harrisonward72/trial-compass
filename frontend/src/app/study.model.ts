//shape of the data going to the backend
//each of these mirror their corresponding java records


export interface RecruitmentStatus {
    code: string; //what gets sent to the API
    label: string; //what the user will see

}

export interface StudySummary {
    nctId: string;
    title: string;
    status: string;
    statusLabel: string;
    summary: string | null;
    conditions: string [];
    organization: string | null;
    sex: string | null;
    ageRange: string | null;
    locations: string[];
    totalLocations: number;
    lastUpdated: string | null;
}

export interface StudySearchResponse {
    studies: StudySummary[];
    totalCount: number;
    nextPageToken: string | null; //last page of results will have a next page token of null
}

export type SexChoice = 'ANY' | 'FEMALE' | 'MALE';

export interface SearchFilters {
    condition: string;
    keyword: string;
    zip: string;
    radiusMiles: number | null;
    sex: SexChoice;
    age: number | null;
    statuses: string[];
    pageSize: number;
}

export interface TrialIntervention {
    type: string | null;
    name: string | null;
    description: string | null;
}

export interface TrialEligibility {
    criteria: string | null;
    minumimAge: string | null;
    maximumAge: string | null;
    sex: string | null;
    healthyVolunteers: boolean | null;
}


export interface TrialContact {
    name: string | null;
    role: string | null;
    phone: string | null;
    email: string | null;
}

export interface TrialLocation {
    facility: string | null;
    city: string | null;
    state: string | null;
    country: string | null;
    status: string | null;
    contact: TrialContact[];
}

export interface TrialDetail {
    nctId: string;
    title: string;
    officialTitle: string | null;
    status: string;
    sponsor: string | null;
    briefSummary: string | null;
    detailedDescription: string | null;
    conditions: string[];
    studyType: string | null;
    phases: string[];
    enrollment: number | null;
    startDate: string | null;
    primaryCompletiondate: string | null;
    completionDate: string | null;
    interventions: TrialIntervention[];
    eligibility: TrialEligibility;
    contacts: TrialContact[];
    locations: TrialLocation[];
    locationCount: number;
    studyUrl: string;
}
