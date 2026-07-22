export interface Applicant {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  country: string;
  track: 'frontend' | 'backend' | 'ui-ux' | 'data-analytics' | 'mobile';
  experienceLevel?: 'beginner' | 'intermediate' | 'advanced';
  status: 'pending' | 'shortlisted' | 'accepted' | 'rejected';
  applicationDate: string;
  skills?: string[];
  resume?: string;
  coverLetter?: string;
}

export interface ApplicantsResponse {
  data: Applicant[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
export interface Statistics {
  total: number;
  pending: number;
  accepted: number;
  rejected: number;
  shortlisted?: number;
  [key: string]: number | undefined; // Fallback for dynamic fields
}
export interface ApplicantQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  track?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  simulateError?: boolean;
  delay?: number;
}