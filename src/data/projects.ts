/**
 * Projects Data
 * Portfolio projects with descriptions and tags
 */

import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'Seed Classification using SparkML',
    description:
      'Developed a robust data pipeline using PySpark and Pandas to process and analyze 2,500 sunflower seed dataset with advanced feature engineering.',
    tags: ['PySpark', 'Python', 'ML Classification'],
    category: 'data_science',
    github: 'https://github.com/shoukath-ali/Seed_SparkMLClassification_Analysis',
  },
  {
    id: '2',
    title: 'End-to-End Retail Analytics',
    description:
      'Scalable analytics solution using Datalakes, PySpark, Spark SQL, and PowerBI that boosted analytics workflow by 30%.',
    tags: ['Databricks', 'PySpark', 'PowerBI', 'SQL'],
    category: 'data_eng',
    github: 'https://github.com/shoukath-ali/retail-data-eng',
  },
  {
    id: '3',
    title: 'Boston Housing Analytics',
    description:
      'Performed regression analysis to evaluate employment center proximity impact on housing values with statistical significance.',
    tags: ['Python', 'Statistical Analysis', 'ML'],
    category: 'data_science',
    github: 'https://github.com/shoukath-ali/Boston-Housing-Analysis',
  },
  {
    id: '4',
    title: 'Lending Club Analytics',
    description:
      'Scalable data solution using HDFS, PySpark reducing risk analysis time by 40% and operational costs by 30%.',
    tags: ['Hadoop', 'PySpark', 'Big Data', 'Analytics'],
    category: 'data_eng',
    github: 'https://github.com/shoukath-ali/Lending-Club-Analytics',
  },
  {
    id: '5',
    title: 'Vehicle Data Architecture',
    description:
      'Led end-to-end development of a data-driven platform using SQL and ER diagrams achieving 100% deployment success.',
    tags: ['SQL', 'Data Engineering', 'Architecture'],
    category: 'data_eng',
    github: 'https://github.com/shoukath-ali/usedcars',
  },
  {
    id: '6',
    title: 'Reddit Data Analytics',
    description:
      'Analyzed Reddit posts and comments using hybrid model combining topic modeling (LDA) with LLMs (BERT, GPT) improving contextual analysis by 30%.',
    tags: ['GenAI', 'LLM', 'NLP', 'Data Analytics'],
    category: 'genai',
    github: 'https://github.com/shoukath-ali/Data-mining_reddit_final_project',
  },
  {
    id: '7',
    title: 'Home Credit Default Risk',
    description:
      'Comprehensive data analysis and predictive modeling including feature engineering and ML models (XGBoost, SVM) for credit risk assessment.',
    tags: ['Python', 'XGBoost', 'ML', 'Finance'],
    category: 'data_science',
    github: 'https://github.com/shoukath-ali/Home-Credit-Analysis',
  },
  {
    id: '8',
    title: 'SpaceX Failure Analysis',
    description:
      'End-to-end data analysis and predictive modeling achieving 87% accuracy using Decision Tree model with feature engineering and interactive visualizations.',
    tags: ['Python', 'Decision Trees', 'Data Visualization'],
    category: 'data_science',
    github: 'https://github.com/shoukath-ali/Spacex_IBM_DS_Capstone',
  },
  {
    id: '9',
    title: 'MNIST Handwritten Digit Recognition',
    description:
      'Developed a neural network model for handwritten digit recognition using MNIST dataset focusing on understanding neural networks and tensors.',
    tags: ['Deep Learning', 'Neural Networks', 'Python'],
    category: 'genai',
    github: 'https://github.com/shoukath-ali/MNIST-Hand-written-digit-recognition',
  },
  {
    id: '10',
    title: 'Customer Churn Data Pipeline',
    description:
      'Built comprehensive data pipeline with ETL operations, predictive modeling and interactive Power BI dashboards for customer retention insights.',
    tags: ['PowerBI', 'Python', 'Data Pipeline', 'Analytics'],
    category: 'data_eng',
    github: 'https://github.com/shoukath-ali/customer_churn_powerBI',
  },
  {
    id: '11',
    title: 'Titanic Survival Analysis',
    description:
      'Exploratory data analysis and predictive modeling on Titanic dataset using multiple classification algorithms and feature engineering.',
    tags: ['Python', 'Data Analysis', 'ML'],
    category: 'data_science',
    github: 'https://github.com/shoukath-ali/Titanic-Data-Analysis',
  },
  {
    id: '12',
    title: 'Stock Market Prediction',
    description:
      'Time series forecasting model for stock price prediction using LSTM neural networks and technical analysis indicators.',
    tags: ['LSTM', 'Python', 'Deep Learning', 'Finance'],
    category: 'genai',
    github: 'https://github.com/shoukath-ali/stock-prediction',
  },
];

export const projectCategories = {
  data_science: 'Data Science',
  data_eng: 'Data Engineering',
  genai: 'GenAI',
  web: 'Web Development',
} as const;
