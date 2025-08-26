// المشتركة
export interface BaseItem {
    _id: string;
    type: 'course' | 'package';
    title: string;
    instructorID: string;
    description: string;
    price: number[]; 
    coverImageURL: string;
    createdAt: string;
    updatedAt: string;
   
  }
  
  // الباكدج
  export interface Package extends BaseItem {
    type: 'package';
    courses: string[];
    quizzes: string[];
    discountPercentage: number;
    dateCreated: string;
    __v: number;

  }
  
  // الكورس (لو حابة تضيفيه بعدين)
  export interface Cours extends BaseItem {
    type: 'course';
    category: string;
    level: string;
    language: string;
    price: number[];
    coverImageURL: string;
    rating: number;
    students: number;
    isFree: boolean;
    originalPrice: number;
    categoryID: string;
    instructorID: string; 
  }
  export interface instructor {
    _id: string;
    name: string;
    email: string;
    password: string;
    role: string;
    createdAt: string;
    updatedAt: string;
  }
  