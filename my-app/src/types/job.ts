export type JobType = "FullTime" | "PartTime" | "Remote" | "Hybrid";
export type ExperienceLevel = "Junior" | "Middle" | "Senior";

export interface Job {
  id: number;
  organizationId: number;
  organization?: {
    id: number;
    name: string;
    description?: string;
  };
  title: string;
  description: string;
  salaryMin: number;
  salaryMax: number;
  location: string;
  jobType: JobType;
  experienceLevel: ExperienceLevel;
  experienceRequired: number;
  categoryId: number;
  createdAt: string;
}

export interface PagedJobResponse {
  items: Job[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface JobCreatePayload {
  organizationId: number;
  title: string;
  description: string;
  salaryMin: number;
  salaryMax: number;
  location: string;
  jobType: JobType;
  experienceLevel: ExperienceLevel;
  experienceRequired: number;
  categoryId: number;
}
