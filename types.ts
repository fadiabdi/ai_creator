import { LucideIcon } from 'lucide-react';

export interface BonusItem {
  id: number;
  title: string;
  subtitle: string;
  value: string;
  description: string;
  icon?: LucideIcon;
}

export interface TestimonialData {
  id: number;
  name: string;
  role: string;
  content: string;
  highlight: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}