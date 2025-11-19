'use client';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import styles from '../styles/quiz.module.css';

export default function Welcome() {
  const router = useRouter();
  const [quizData, setQuizData] = useState({});

  useEffect(() => {
    const savedQuiz = JSON.parse(localStorage.getItem('quizData') || '{}');
    setQuizData(savedQuiz);
  }, []);

  const startQuiz = () => router.push('/quiz');

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>{quizData.title || 'Take the Quiz'}</h1>
        <p className={styles.subtitle}>
          Answer a few questions and receive customized results.
        </p>
        <button className={styles.button} onClick={startQuiz}>
          Start Quiz
        </button>
      </div>
    </div>
  );
}
