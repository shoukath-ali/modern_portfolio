/**
 * Skills Data
 * Technical skills organized by category
 */

import type { Skills } from '@/types';

export const skills: Skills = {
  'Languages & Frameworks': {
    icon: '💻',
    items: ['Python', 'PySpark', 'SQL', 'C++', 'R', 'FastAPI', 'Flask', 'Scala'],
  },
  'Data & Databases': {
    icon: '🗄️',
    items: ['PostgreSQL', 'MySQL', 'Snowflake', 'MongoDB', 'Neo4j', 'Databricks', 'Apache Spark', 'Delta Lake'],
  },
  'Cloud & Data Engineering': {
    icon: '☁️',
    items: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Apache Airflow', 'Kafka', 'HDFS'],
  },
  'AI/ML & GenAI': {
    icon: '🤖',
    items: ['Machine Learning', 'GenAI', 'LLM', 'LangChain', 'OpenAI', 'RAG', 'Prompt Engineering', 'PyTorch'],
  },
};

export const skillsArray = Object.entries(skills).map(([category, { icon, items }]) => ({
  category,
  icon,
  items,
}));
