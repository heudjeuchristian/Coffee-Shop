export interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
}

export interface Testimonial {
  quote: string;
  author: string;
}

export interface QuizAnswers {
  temperature: string;
  flavor: string;
  style: string;
}

export interface BrewRecommendation {
  name: string;
  reason: string;
}
