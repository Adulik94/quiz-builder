'use client';
import styles from '../../../styles/quiz.module.css';

export default function StepNavigation({ index, total }) {
  if (total === 0) return null;

  return (
    <div className={styles.stepNav}>
      Question {index + 1} of {total}
    </div>
  );
}
