/**
 * Blog Data
 * Blog posts and articles
 */

import type { BlogPost } from '@/types';

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Building Scalable Data Pipelines with Apache Spark',
    excerpt: 'Learn how to design and build efficient data pipelines that can handle large-scale data processing.',
    date: '2024-01-15',
    tags: ['Data Engineering', 'Apache Spark', 'Performance'],
    link: 'https://medium.com/@heyshoukath/building-scalable-data-pipelines',
  },
  {
    id: '2',
    title: 'Machine Learning Best Practices for Production',
    excerpt: 'Insights on deploying ML models safely and efficiently in production environments.',
    date: '2023-12-10',
    tags: ['Machine Learning', 'Production', 'Best Practices'],
    link: 'https://medium.com/@heyshoukath/ml-production-best-practices',
  },
  {
    id: '3',
    title: 'Introduction to GenAI and LLMs',
    excerpt: 'Explore the basics of generative AI and large language models and their applications.',
    date: '2023-11-20',
    tags: ['GenAI', 'LLM', 'AI', 'Tutorial'],
    link: 'https://medium.com/@heyshoukath/intro-to-genai-llms',
  },
];
