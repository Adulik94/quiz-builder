'use client';
import styles from './NavigationButtons.module.css';

export default function NavigationButtons({ onPrev, onNext, canPrev, canNext, isLast }) {
  return (
    <div className={styles.controls}>
      {canPrev ? (
        <button className={`${styles.btn} ${styles.prev}`} onClick={onPrev}>
          Back
        </button>
      ) : (
        <div></div>
      )}

      <button
        className={`${styles.btn} ${styles.next}`}
        onClick={onNext}
        disabled={!canNext}
      >
        {isLast ? 'Finish' : 'Next'}
      </button>
    </div>
  );
}
