import { User } from "./user";
export interface Cours {
    _id: string;
    title: string;
    description: string;
    category: string;
    level: string;
    language: string;
    duration: number;
    price: number;
    coverImageURL: string;
    rating: number;
    students: number;
    isFree: boolean;
    originalPrice: number;
    categoryID: string;
    instructorID: User; 
}