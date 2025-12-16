import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <div className={styles.heroContent}>
          <div className={styles.textSection}>
            <h1 className="hero__title">{siteConfig.title}</h1>
            <p className="hero__subtitle">{siteConfig.tagline}</p>
            <div className={styles.buttons}>
              <Link
                className="button button--secondary button--lg"
                to="/docs/intro">
                Read the Book 📚
              </Link>
              <div className={styles.vipBadge}>
                <span className="vip-badge">VIP ACCESS</span>
              </div>
            </div>
          </div>
          <div className={styles.imageSection}>
            <img
              src="https://deepathena.com/assets/images/shop/products/ki_das_buch/en/01.png"
              alt="Physical AI Robot Book Cover"
              className={styles.bookImage}
            />
          </div>
        </div>

        <div className={styles.imageGrid}>
          <div className={styles.imageCard}>
            <img
              src="https://www.rmit.edu.au/content/dam/rmit/vn/en/assets-for-production/images/postgraduate/news/masthead/ai-programming.jpg"
              alt="AI Programming"
              className={styles.gridImage}
            />
          </div>
          <div className={styles.imageCard}>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHWYrcqfuRyFaKUmjeFTxz0Gs1m1hzk424DAKWHJ2Ifjyr4ZFQrNlEPjcFDhjeY3m45E4&usqp=CAU"
              alt="AI Robotics"
              className={styles.gridImage}
            />
          </div>
          <div className={styles.imageCard}>
            <img
              src="https://pub-e93d5c9fdf134c89830082377f6df465.r2.dev/2024/06/Physical-AI-Robots-Turn-Data-into-Physical-Action.jpg"
              alt="Physical AI Robots"
              className={styles.gridImage}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="Description will go into a meta tag in <head />">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}