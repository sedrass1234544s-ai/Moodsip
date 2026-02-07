import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { contentService, quizService } from '../../api/services';
import './QuestionTest.css';
import Footer from '../footer/Footer';

const QuestionTest = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [questionsData, setQuestionsData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await contentService.getQuestions();
        const data = response.data?.data || response.data || [];
        setQuestionsData(data);
      } catch (error) {
        console.error("Error fetching questions:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchQuestions();
  }, []);

  const handleOptionChange = (questionId, answerId) => {
    setAnswers({ ...answers, [questionId]: answerId });
    if (currentStep < questionsData.length - 1) {
      setTimeout(() => setCurrentStep(prev => prev + 1), 500);
    }
  };

  const handleFinish = async () => {
    setIsSubmitting(true);
    try {
      const payload = Object.entries(answers).map(([qId, aId]) => ({
        question_id: parseInt(qId),
        answer_id: aId
      }));
      const response = await quizService.submit(payload);
      navigate('/result', { state: { suggestion: response.data?.data || response.data } });
    } catch (error) {
      console.error("Submission failed:", error);
      alert("Analysis error, please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <div className="quiz-loading">Initializing Neural Analysis Engine...</div>;
  if (questionsData.length === 0) return <div className="quiz-loading">No questions found.</div>;

  const currentQuestion = questionsData[currentStep];

  const getUniqueAnswers = (answersArray) => {
    if (!answersArray) return [];
    const uniqueMap = new Map();
    answersArray.forEach(item => {
      const textValue = (item.answer_en || item.content || item.answer_ar || "").trim();
      if (textValue && !uniqueMap.has(textValue)) {
        uniqueMap.set(textValue, item);
      }
    });
    return Array.from(uniqueMap.values()).slice(0, 4);
  };

  const uniqueAnswers = getUniqueAnswers(currentQuestion.answers);

  return (
    <div className="quiz-page-container">
      <div className="quiz-luxury-wrapper">
        <div className="quiz-header-fame">
          <div className="header-badge">4 QUESTION AND ELEVATE <br /> YOUR MOOD WITH A CUP OF COFFEE </div>
          <h1 className="header-title-gold">ELEVATE YOUR STATE <br/> <span>THROUGH COFFEE ALCHEMY</span></h1>
        </div>

        <div className="quiz-main-layout">
          <div className="vertical-numbers-wheel">
            {questionsData.map((q, index) => {
              const offset = index - currentStep;
              const isVisible = offset >= -1 && offset <= 5; 
              return (
                <div 
                  key={q.id}
                  className={`wheel-step-card ${offset === 0 ? "active" : offset < 0 ? "passed" : ""}`}
                  style={{
                    '--offset': offset,
                    '--opacity': isVisible ? (offset < 0 ? 0.3 : 1 - (offset * 0.2)) : 0,
                    '--scale': 1 - (Math.abs(offset) * 0.1),
                    '--translateY': offset * 55,
                    zIndex: 10 - index
                  }}
                >
                  {index + 1}
                </div>
              );
            })}
          </div>

          <div className="luxury-question-box">
            <div className="navigation-arrows">
              <button className="nav-arrow" onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))} disabled={currentStep === 0}> 〈 </button>
            </div>

            <div className="question-content-focus">
              <div className="question-meta">Step {String(currentStep + 1).padStart(2, '0')}</div>
              <h2 className="main-question-text">{currentQuestion.question_en || currentQuestion.question_ar || currentQuestion.content}</h2>
              <div className="options-vertical-stack">
                {uniqueAnswers.map((opt) => (
                  <label key={opt.id} className={`option-item-lux ${answers[currentQuestion.id] === opt.id ? "selected" : ""}`}>
                    <input type="radio" name={`q-${currentQuestion.id}`} checked={answers[currentQuestion.id] === opt.id} onChange={() => handleOptionChange(currentQuestion.id, opt.id)} />
                    <div className="pill-indicator"></div>
                    <span className="option-text">{opt.answer_en || opt.content || opt.answer_ar}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="navigation-arrows">
              <button className="nav-arrow" onClick={() => setCurrentStep(prev => Math.min(questionsData.length - 1, prev + 1))} disabled={currentStep === questionsData.length - 1 || !answers[currentQuestion.id]}> 〉 </button>
            </div>
          </div>
        </div>

        <div className="quiz-footer-action">
          {currentStep === questionsData.length - 1 && answers[currentQuestion.id] && (
            <button className="btn-reveal-results" onClick={handleFinish} disabled={isSubmitting}>
              {isSubmitting ? "DECODING..." : "GENERATE PROFILE"}
            </button>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default QuestionTest;