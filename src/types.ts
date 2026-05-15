export interface UserProfile {
  userId: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  phoneNumber?: string;
  address?: string;
  createdAt: any;
  updatedAt: any;
}

export interface Baby {
  id: string;
  parentId: string;
  name: string;
  dob: any;
  gender: 'boy' | 'girl' | 'other';
  birthWeight: number;
  bloodGroup?: string;
  hospitalName?: string;
  motherName: string;
  fatherName: string;
  contactNumber: string;
  createdAt: any;
  updatedAt: any;
}

export interface WeightLog {
  id: string;
  weight: number;
  date: any;
  createdAt: any;
}

export interface Milestone {
  id: string;
  name: string;
  category: string;
  completed: boolean;
  completedDate?: any;
  ageRange: string;
}

export interface Vaccination {
  id: string;
  name: string;
  disease: string;
  dueDate: any;
  completed: boolean;
  completedDate?: any;
}
