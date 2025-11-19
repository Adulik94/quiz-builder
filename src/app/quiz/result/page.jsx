'use client';
import { useEffect, useState } from 'react';
import styles from '../../../styles/quiz.module.css';
import quizData from '../../data/quiz.json';
import ProductCard from '@/app/components/product-card/ProductCard';

// --- Hair Type Determination Logic ---
const determineHairType = (answers) => {
    // Basic logic based on Q1: How often do you wash your hair?
    // Q1 Choices: c1=Every day, c2=Every other day, c3=Once a week
    const q1Answer = answers['q1'];
    if (q1Answer === 'c1') {
        // Washing every day often indicates an oily scalp
        return 'oily';
    } else if (q1Answer === 'c3') {
        // Washing once a week often indicates a dry scalp
        return 'dry';
    } else if (q1Answer === 'c2') {
        // Washing every other day suggests a normal/balanced scalp
        return 'normal';
    }
    
    // Default to 'normal' if Q1 is not answered or is invalid
    return 'normal'; 
};



export default function ResultPage() {
  const [data, setData] = useState(null);
  const [recommendation, setRecommendation] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('quizAnswers');
    if (stored) {
      const parsedData = JSON.parse(stored);
      setData(parsedData);
      const hairTypeKey = determineHairType(parsedData.answers);
      setRecommendation(quizData.recommendations[hairTypeKey]);
    }
  }, []);

  if (!data || !data.answers) {
    return (
      <div className={styles.page}>
        <div className={styles.card}>
          <h2 className={styles.title}>No quiz data found</h2>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageWrapper}>
      {/* --- 1. Recommendation Section --- */}
      {recommendation && (
        <div className={`${styles.card} ${styles.recommendationCard}`}>
            <h2 className={styles.title}>Your Hair Type Is: <span>{recommendation.title}</span></h2>
            <p className={styles.recommendationDescription}>{recommendation.description}</p>
            
            <h3 className={styles.subTitleResult}>Products we recommend for you:</h3>
            <div className={styles.productGrid}>
                {recommendation.products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
      )}
      </div>
    </div>
  );
}