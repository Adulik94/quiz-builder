'use client';
import { useState, useEffect } from 'react';
import styles from '../../styles/quiz.module.css';
import StepNavigation from '../components/step-navigation/StepNavigation';
import QuestionInput from '../components/question-inputs/QuestionInput';
import NavigationButtons from '../components/navigation-buttons/NavigationButtons';
import quizData from '../data/quiz.json';

export default function Quiz() {
  const [quiz, setQuiz] = useState(null);
  const [index, setIndex] = useState(-1); // -1 = ask name (input)
  const [answers, setAnswers] = useState({});
  const [name, setName] = useState('');

  // Load quiz from localStorage or fallback
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('quizData') || 'null');
      if (saved && Array.isArray(saved.questions)) {
        setQuiz(saved);
      } else {
        setQuiz(quizData);
      }
    } catch (err) {
      console.error('Failed to parse quizData:', err);
      setQuiz({ questions: [] });
    }
  }, []);

  const totalQuestions = quiz?.questions?.length || 0;
  const q = index >= 0 ? quiz?.questions?.[index] : null;

  function handleChange(value) {
    if (index === -1) return setName(value);
    if (!q) return;

    setAnswers((prev) => {
      if (q.type === 'text' || q.type === 'radio') {
        return { ...prev, [q.id]: value };
      }

      if (q.type === 'checkbox') {
        return { ...prev, [q.id]: value };
      }

      return prev;
    });
  }

  function next() {
    if (index === -1) {
      if (!name) return;
      if (!quiz?.questions?.length) {
        alert('Quiz is still loading...');
        return;
      }
      setIndex(0);
      return;
    }

    if (index < totalQuestions - 1) {
      setIndex((i) => i + 1);
    } else {
      localStorage.setItem('quizAnswers', JSON.stringify({ name, answers }));
      window.location.href = '/quiz/result';
    }
  }

  function prev() {
    if (index === 0) setIndex(-1);
    else if (index > 0) setIndex((i) => i - 1);
  }

  if (!quiz) {
    return <div className={styles.page}>Loading quiz...</div>;
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageWrapper}>
      <div className={styles.card}>
        {index === -1 ? (
          <>
            <h2 className={styles.question}>What is your name?</h2>
            <input
              className={styles.textInput}
              value={name}
              onChange={(e) => handleChange(e.target.value)}
              placeholder="Enter your name..."
            />
            <NavigationButtons
              onPrev={null}
              onNext={next}
              canPrev={false}
              canNext={!!name}
              isLast={false}
            />
          </>
        ) : q ? (
          <>
            <StepNavigation index={index} total={totalQuestions} />
            <h2 className={styles.question}>{q.question}</h2>

            <QuestionInput
              question={q}
              value={answers[q.id]}
              onChange={handleChange}
            />
            <NavigationButtons
              onPrev={prev}
              onNext={next}
              canPrev={index > 0}
              canNext={true}
              isLast={index === totalQuestions - 1}
            />
          </>
        ) : (
          <div>Loading question...</div>
        )}
      </div>
      </div>
    </div>
  );
}
