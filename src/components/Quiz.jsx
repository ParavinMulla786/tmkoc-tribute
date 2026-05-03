import React, { useState } from 'react';
import Button from './Button';

const Quiz = () => {
  const questions = [
    { q: "Who says 'Aye Pagal Aurat'?", options: ["Jethalal", "Bapuji", "Popatlal"], answer: "Jethalal" },
    { q: "What is the society name?", options: ["Gokuldham", "Shivaji Park", "Malad Society"], answer: "Gokuldham" },
    { q: "Who is Tapu's best friend?", options: ["Sonu", "Goli", "Pinku"], answer: "Goli" }
  ];

  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState({});
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (qIndex, selected) => {
    if (answered[qIndex]) return;

    const correct = questions[qIndex].answer === selected;

    if (correct) setScore((prev) => prev + 1);

    setAnswered({ ...answered, [qIndex]: true });
  };

  return (
    <section style={styles.section}>
      
      <div style={styles.header}>
        <h2 style={styles.title}>Gokuldham Quiz</h2>
        <p style={styles.subtitle}>
          Test your knowledge about your favorite society
        </p>
      </div>

      <div style={styles.quizContainer}>
        {questions.map((q, idx) => (
          <div key={idx} style={styles.card}>
            <p style={styles.question}>
              {idx + 1}. {q.q}
            </p>

            <div style={styles.options}>
              {q.options.map((opt, i) => (
                <button
                  key={i}
                  style={styles.optionBtn}
                  onClick={() => handleAnswer(idx, opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Result Section */}
        <div style={styles.result}>
          <Button
            text="Check Result"
            color="#2563EB"
            onClick={() => setShowResult(true)}
          />

          {showResult && (
            <p style={styles.score}>
              Your Score: {score} / {questions.length}
            </p>
          )}
        </div>
      </div>

    </section>
  );
};

const styles = {
  section: {
    padding: '4rem 6%',
    backgroundColor: '#F9FAFB'
  },

  header: {
    textAlign: 'center',
    marginBottom: '3rem'
  },

  title: {
    fontSize: '2.2rem',
    fontWeight: '700',
    color: '#111827'
  },

  subtitle: {
    color: '#6B7280',
    fontSize: '1rem'
  },

  quizContainer: {
    maxWidth: '800px',
    margin: '0 auto'
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: '1.5rem',
    borderRadius: '12px',
    marginBottom: '1.5rem',
    border: '1px solid #E5E7EB',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
  },

  question: {
    fontSize: '1.1rem',
    fontWeight: '500',
    marginBottom: '1rem',
    color: '#111827'
  },

  options: {
    display: 'flex',
    gap: '0.8rem',
    flexWrap: 'wrap'
  },

  optionBtn: {
    padding: '0.4rem 1rem',
    border: '1px solid #E5E7EB',
    borderRadius: '6px',
    backgroundColor: '#fff',
    cursor: 'pointer',
    transition: '0.2s'
  },

  result: {
    textAlign: 'center',
    marginTop: '2rem'
  },

  score: {
    marginTop: '1rem',
    fontSize: '1.2rem',
    fontWeight: '600',
    color: '#111827'
  }
};

export default Quiz;