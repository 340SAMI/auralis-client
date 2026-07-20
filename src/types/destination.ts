export interface Review {
  _id: string;
  userId: string;
  userName: string;
  userImage?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Destination {
  _id: string;
  title: string;
  shortDescription: string;
  longDescription?: string;
  images: string[];
  location: {
    city: string;
    country: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  tags: string[];
  avgBudgetPerDay: number;
  bestSeason: string[];
  rating: number;
  reviews: Review[];
  createdAt: string;
  updatedAt: string;
}
