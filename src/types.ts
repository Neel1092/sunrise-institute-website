export interface Course {
  id: string;
  code: string;
  title: string;
  category: string;
  ecCouncilCode?: string;
  isOfficialEcCouncil: boolean;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Master' | string;
  duration: string;
  hours: number;
  learningModes: string[];
  prerequisites: string;
  shortDescription: string;
  detailedOverview: string;
  syllabusModules: {
    moduleNumber: number;
    title: string;
    topics: string[];
  }[];
  labRequirements: string;
  certificationVoucher: string;
  image: string;
  badgeText: string;
  featured?: boolean;
}

export interface Enquiry {
  id?: number;
  reference_id: string;
  full_name: string;
  email: string;
  phone: string;
  course_interest: string;
  learning_mode: string;
  preferred_time?: string;
  message?: string;
  status?: string;
  created_at?: string;
}

export interface InstituteInfo {
  name: string;
  shortName: string;
  tagline: string;
  address: string;
  building: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
  phoneNumbers: string[];
  emailAddresses: string[];
  website: string;
  googleMapDirectUrl: string;
  googleReviewsDirectUrl: string;
  workingHours: string;
}
