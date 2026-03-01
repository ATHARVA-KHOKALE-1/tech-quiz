import { useState, useCallback, useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';
import questionsData from '../data/questions.json';

export function useQuiz(topicId = null) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [startTime, setStartTime] = useState(null);
  const [questionStartTime, setQuestionStartTime] = useState(null);
  const [quizHistory, setQuizHistory] = useLocalStorage('quizHistory', []);
  const [isQuizComplete, setIsQuizComplete] = useState(false);

  // Initialize quiz with questions
  const initializeQuiz = useCallback((topic) => {
    let filteredQuestions = questionsData.questions;
    
    if (topic) {
      filteredQuestions = questionsData.questions.filter(q => q.topic === topic);
    }
    
    // Shuffle questions
    const shuffled = [...filteredQuestions].sort(() => Math.random() - 0.5);
    setQuestions(shuffled.slice(0, 10)); // Limit to 10 questions
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setAnswers([]);
    setStartTime(Date.now());
    setQuestionStartTime(Date.now());
    setIsQuizComplete(false);
  }, []);

  // Select an answer
  const selectAnswer = useCallback((answerIndex) => {
    if (isAnswered) return;
    
    const currentQuestion = questions[currentIndex];
    const isCorrect = answerIndex === currentQuestion.correctAnswer;
    const timeTaken = Math.round((Date.now() - questionStartTime) / 1000);
    
    setSelectedAnswer(answerIndex);
    setIsAnswered(true);
    
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    setAnswers(prev => [...prev, {
      questionId: currentQuestion.id,
      question: currentQuestion.question,
      selected: answerIndex,
      correct: isCorrect,
      correctAnswer: currentQuestion.correctAnswer,
      timeTaken,
      explanation: isCorrect ? currentQuestion.explanation : currentQuestion.trapExplanations[answerIndex]
    }]);
  }, [currentIndex, questions, isAnswered, questionStartTime]);

  // Move to next question
  const nextQuestion = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setQuestionStartTime(Date.now());
    } else {
      // Quiz complete - save to history
      const totalTime = Math.round((Date.now() - startTime) / 1000);
      const quizResult = {
        id: Date.now(),
        date: new Date().toISOString(),
        topic: topicId || 'mixed',
        score,
        total: questions.length,
        percentage: Math.round((score / questions.length) * 100),
        timeSpent: totalTime,
        answers
      };
      
      setQuizHistory(prev => [quizResult, ...prev].slice(0, 50)); // Keep last 50 quizzes
      setIsQuizComplete(true);
    }
  }, [currentIndex, questions.length, startTime, score, answers, topicId, setQuizHistory]);

  // Get current question
  const currentQuestion = questions[currentIndex] || null;
  const progress = questions.length > 0 ? ((currentIndex + 1) / questions.length) * 100 : 0;

  return {
    questions,
    currentQuestion,
    currentIndex,
    selectedAnswer,
    isAnswered,
    score,
    answers,
    progress,
    isQuizComplete,
    quizHistory,
    initializeQuiz,
    selectAnswer,
    nextQuestion,
    totalQuestions: questions.length
  };
}

export default useQuiz;
