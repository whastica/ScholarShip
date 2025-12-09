export type ApplicationStatus =
  | "pending"
  | "under-review"
  | "accepted"
  | "rejected";

export interface UniversityApplication {
  id: string;
  studentName: string;
  scholarshipTitle: string;
  status: ApplicationStatus;
  appliedAt: string;
  gpa: number;
}

export interface UniversityStudent {
  id: string;
  firstName: string;
  lastName: string;
  profileImage?: string;
  city: string;
  country: string;
  gpa: number;
  maxGPA: number;
}