'use client';
import { useState } from 'react';
import styles from './QuestionInput.module.css';

export default function QuestionInput({ question, value, onChange }) {
  if (!question) return null;

  // Text input
  if (question.type === 'text') {
    return (
      <input
        type="text"
        className={styles.textInput}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type your answer..."
      />
    );
  }

  // Checkbox input
  if (question.type === 'checkbox') {
    if (!Array.isArray(question.choices)) return <div>No choices provided</div>;

    const selected = Array.isArray(value) ? value : [];
    const [custom, setCustom] = useState('');

    const handleCustomAdd = () => {
      const trimmed = custom.trim();
      if (trimmed && !selected.includes(trimmed)) {
        onChange([...selected, trimmed]);
        setCustom('');
      }
    };

    // Merge predefined choices with custom ones
    const allChoices = [
      ...question.choices.map((c) => ({ id: c.id, label: c.label })),
      ...selected
        .filter((v) => !question.choices.find((c) => c.id === v))
        .map((v) => ({ id: v, label: v })),
    ];

    return (
      <div className={styles.answers}>
        <div className={styles.checkboxGroup}>
          {allChoices.map((c) => {
            const isSelected = selected.includes(c.id);
            return (
              <label
                key={c.id}
                className={`${styles.checkboxButton} ${isSelected ? styles.selected : ''}`}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => {
                    const updated = isSelected
                      ? selected.filter((v) => v !== c.id)
                      : [...selected, c.id];
                    onChange(updated);
                  }}
                  style={{ display: 'none' }}
                />
                {c.label}
              </label>
            );
          })}
        </div>

        {/* Custom input */}
        <div className={styles.customInputWrapper}>
          <input
            className={styles.customInput}
            placeholder="Add your own..."
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleCustomAdd();
              }
            }}
          />
          <button
            type="button"
            className={`${styles.checkboxButton} ${styles.addButton}`}
            onClick={handleCustomAdd}
          >
            Add
          </button>
        </div>
      </div>
    );
  }

  // Radio input
  if (question.type === 'radio') {
    if (!Array.isArray(question.choices)) return <div>No choices provided</div>;

    return (
      <div className={styles.answers}>
        {question.choices.map((c) => {
          const isSelected = value === c.id;
          return (
            <label
              key={c.id}
              className={`${styles.checkboxButton} ${isSelected ? styles.selected : ''}`}
            >
              <input
                type="radio"
                name={question.id}
                checked={isSelected}
                onChange={() => onChange(c.id)}
                style={{ display: 'none' }}
              />
              {c.label}
            </label>
          );
        })}
      </div>
    );
  }

  return null;
}
