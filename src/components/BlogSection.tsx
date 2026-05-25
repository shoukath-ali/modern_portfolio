'use client';

import React from 'react';
import styles from './BlogSection.module.css';

interface Blog {
  id: string;
  title: string;
  excerpt: string;
  url: string;
  image?: string;
  likes?: number;
  comments?: number;
}

export const BlogSection: React.FC = () => {
  const blogs: Blog[] = [
    {
      id: '1',
      title: 'LLM — Large Language Models',
      excerpt: 'Why Large? not Small? First, let\'s define the Language Model. Language Model is a text probabilistic model that gives probability to each word available in its Vocabulary.',
      url: 'https://medium.com/@heyshoukath/llm-large-language-models-295a6209459c',
      likes: 234,
      comments: 5
    },
    {
      id: '2',
      title: 'Apache Spark — Data Engineering',
      excerpt: 'Overview of how data and compute resources are distributed across clusters, with optimization techniques for performance and scalability.',
      url: 'https://medium.com/@heyshoukath/apache-spark-data-engineering-52ac86d6367e',
      likes: 456,
      comments: 264
    },
    {
      id: '3',
      title: 'Prompting - Prompt Engineering',
      excerpt: 'Convincing LLM, how to generate outputs. Learn the art of brainwashing LLM models to get the results you want.',
      url: 'https://medium.com/@heyshoukath/prompting-prompt-engineering-4f748c3f423c',
      likes: 431,
      comments: 312
    }
  ];

  return (
    <div className={`${styles.section} w-full`}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>
          Latest <span className={styles.highlight}>Blogs</span>
        </h2>

        <div className={styles.blogGrid}>
          {blogs.map((blog) => (
            <div key={blog.id} className={styles.blogCard}>
              <div className={styles.blogHeader}>
                <div className={styles.blogIcon}>📝</div>
                <h5>{blog.title}</h5>
              </div>

              <p className={styles.excerpt}>{blog.excerpt}</p>

              <div className={styles.blogMeta}>
                <span className={styles.metaItem}>
                  ❤️ {blog.likes?.toLocaleString()}
                </span>
                <span className={styles.metaItem}>
                  💬 {blog.comments}
                </span>
              </div>

              <a href={blog.url} target="_blank" rel="noopener noreferrer" className={styles.readMore}>
                Read more →
              </a>
            </div>
          ))}
        </div>

        <div className={styles.allBlogs}>
          <p>Discover more articles on my Medium profile</p>
          <a href="https://medium.com/@heyshoukath" target="_blank" rel="noopener noreferrer" className={styles.ctaButton}>
            View All Articles
          </a>
        </div>
      </div>
    </div>
  );
};

export default BlogSection;
