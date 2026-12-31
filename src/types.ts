export interface Metadata {
  slug: string;
  title: string;
  description: string;
  topics: string[];
  tags: string[];
  status: "Draft" | "In progress" | "Published" | "Archived";
  featured: boolean;
  publicationDate?: string;
  lastUpdated?: string;
  readingMinutes?: number;
  coverImage?: string;
}
