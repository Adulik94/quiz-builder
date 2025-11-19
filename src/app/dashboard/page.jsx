'use client';
import { useState, useEffect } from 'react';
import styles from '../../styles/quiz.module.css';

export default function Dashboard() {
  const [title, setTitle] = useState('');
  const [questions, setQuestions] = useState([]);

  // Load saved quiz from LocalStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('quizData') || '{}');
    if (saved.title) setTitle(saved.title);
    if (saved.questions) setQuestions(saved.questions);
  }, []);

  const addQuestion = (type) => {
    const newQ = { id: Date.now().toString(), type, question: '', choices: [] };
    setQuestions([...questions, newQ]);
  };

  const addChoice = (qIndex) => {
    const updated = [...questions];
    updated[qIndex].choices.push({ id: Date.now().toString(), label: '' });
    setQuestions(updated);
  };

  const updateQuestionText = (qIndex, value) => {
    const updated = [...questions];
    updated[qIndex].question = value;
    setQuestions(updated);
  };

  const updateChoiceText = (qIndex, cIndex, value) => {
    const updated = [...questions];
    updated[qIndex].choices[cIndex].label = value;
    setQuestions(updated);
  };

  const saveQuiz = () => {
    localStorage.setItem('quizData', JSON.stringify({ title, questions }));
    alert('Quiz saved!');
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1>Create Your Quiz</h1>
        <input
          className={styles.textInput}
          placeholder="Quiz Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <div className={styles.questionList}>
          {questions.map((q, qIndex) => (
            <div key={q.id} className={styles.questionCard}>
              <input
                className={styles.textInput}
                placeholder={`Question ${qIndex + 1}`}
                value={q.question}
                onChange={(e) => updateQuestionText(qIndex, e.target.value)}
              />
              <select
                value={q.type}
                onChange={(e) => {
                  const updated = [...questions];
                  updated[qIndex].type = e.target.value;
                  if (e.target.value === 'text') updated[qIndex].choices = [];
                  setQuestions(updated);
                }}
              >
                <option value="radio">Radio (Single Choice)</option>
                <option value="checkbox">Checkbox (Multiple Choice)</option>
                <option value="text">Text (Free Input)</option>
              </select>

              {/* Choices for radio/checkbox */}
              {(q.type === 'radio' || q.type === 'checkbox') && (
                <div className={styles.choiceList}>
                  {q.choices.map((c, cIndex) => (
                    <input
                      key={c.id}
                      className={styles.textInput}
                      placeholder={`Choice ${cIndex + 1}`}
                      value={c.label}
                      onChange={(e) => updateChoiceText(qIndex, cIndex, e.target.value)}
                    />
                  ))}
                  <button onClick={() => addChoice(qIndex)}>Add Choice</button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className={styles.controls}>
          <button onClick={() => addQuestion('radio')}>Add Radio Question</button>
          <button onClick={() => addQuestion('checkbox')}>Add Checkbox Question</button>
          <button onClick={() => addQuestion('text')}>Add Text Question</button>
          <button onClick={saveQuiz}>Save Quiz</button>
        </div>
      </div>
    </div>
  );
}
