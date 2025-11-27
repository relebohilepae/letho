import React, { useEffect, useState } from 'react';
import { quizAPI } from '../../lib/api';
import { Quiz, Question, Option, Attempt } from '../../lib/types';
import { Clock, ChevronRight, CheckCircle, AlertCircle } from 'lucide-react';
import { QuizResults } from './QuizResults';

interface QuizPlayerProps {
  quizId: string;
  userId: string;
  onComplete: () => void;
  onExit: () => void;
}

export function QuizPlayer({ quizId, userId, onComplete, onExit }: QuizPlayerProps) {
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Map<string, string | string[]>>(new Map());
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const [totalPossiblePoints, setTotalPossiblePoints] = useState(0);

  useEffect(() => {
    loadQuiz();
  }, [quizId, userId]);

  useEffect(() => {
    if (!timeRemaining || timeRemaining <= 0) return;
    const timer = setInterval(() => {
      setTimeRemaining((t) => (t ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [timeRemaining]);

  const loadQuiz = async () => {
    try {
      const response = await quizAPI.getQuiz(quizId);
      const quizData = response.data;
      
      setQuiz(quizData);
      setQuestions(quizData.questions || []);
      
      // Calculate total possible points
      const totalPoints = (quizData.questions || []).reduce((sum: number, q: any) => sum + q.points, 0);
      setTotalPossiblePoints(totalPoints);

      if (quizData.time_limit_seconds) {
        setTimeRemaining(quizData.time_limit_seconds);
      }

      const attemptResponse = await quizAPI.createAttempt(quizId);
      setAttempt(attemptResponse.data);
    } catch (error) {
      console.error('Error loading quiz:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (questionId: string, value: string) => {
    const question = questions.find((q) => q._id === questionId);
    if (question?.question_type === 'MultipleChoice') {
      const current = answers.get(questionId) as string[] | undefined || [];
      if (Array.isArray(current) && current.includes(value)) {
        setAnswers(
          new Map(answers).set(
            questionId,
            current.filter((v) => v !== value)
          )
        );
      } else {
        setAnswers(new Map(answers).set(questionId, [...(Array.isArray(current) ? current : []), value]));
      }
    } else {
      setAnswers(new Map(answers).set(questionId, value));
    }
  };

  const submitQuiz = async () => {
    if (!attempt) return;
    setSubmitting(true);

    try {
      const answersArray = Array.from(answers.entries()).map(([questionId, answer]) => ({
        question_id: questionId,
        option_id: Array.isArray(answer) ? answer[0] : answer,
        text_answer: typeof answer === 'string' ? answer : undefined
      }));

      const response = await quizAPI.submitAnswers(attempt._id, answersArray);
      
      // Calculate final score
      let score = 0;
      questions.forEach(question => {
        const userAnswer = answers.get(question._id);
        if (userAnswer && checkAnswerCorrectness(question, userAnswer)) {
          score += question.points;
        }
      });
      
      setFinalScore(score);
      setQuizCompleted(true);
    } catch (error) {
      console.error('Error submitting quiz:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const checkAnswerCorrectness = (question: any, answer: string | string[]) => {
    const correctOptions = question.options?.filter((opt: any) => opt.is_correct) || [];
    
    if (question.question_type === 'MultipleChoice') {
      const selectedAnswers = Array.isArray(answer) ? answer : [answer];
      const correctIds = correctOptions.map((opt: any) => opt._id);
      return selectedAnswers.length === correctIds.length && 
             selectedAnswers.every((id: string) => correctIds.includes(id));
    } else {
      return correctOptions.some((opt: any) => opt._id === answer);
    }
  };

  const handleRetake = () => {
    setQuizCompleted(false);
    setCurrentQuestionIndex(0);
    setAnswers(new Map());
    setFinalScore(0);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-gray-600">Loading quiz...</p>
      </div>
    );
  }

  if (!quiz || questions.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-600">Quiz not found or has no questions</p>
        <button
          onClick={onExit}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Go Back
        </button>
      </div>
    );
  }

  // Show results after quiz completion
  if (quizCompleted) {
    return (
      <QuizResults
        quiz={quiz}
        questions={questions}
        answers={answers}
        score={finalScore}
        totalPoints={totalPossiblePoints}
        onRetake={handleRetake}
        onExit={onExit}
      />
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const questionOptions = currentQuestion.options || [];
  const currentAnswer = answers.get(currentQuestion._id);
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">{quiz.title}</h2>
          <p className="text-blue-100 text-sm">
            Question {currentQuestionIndex + 1} of {questions.length}
          </p>
        </div>
        {timeRemaining !== null && (
          <div className={`flex items-center gap-2 ${timeRemaining < 60 ? 'text-red-300' : 'text-blue-100'}`}>
            <Clock className="w-5 h-5" />
            <span className="font-semibold">
              {Math.floor(timeRemaining / 60)}:{String(timeRemaining % 60).padStart(2, '0')}
            </span>
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">{currentQuestion.text}</h3>
          <div className="flex items-center gap-2">
            <span className="inline-block px-2 py-1 bg-gray-100 rounded text-xs font-medium text-gray-700">
              {currentQuestion.question_type}
            </span>
            <span className="inline-block px-2 py-1 bg-blue-100 rounded text-xs font-medium text-blue-700">
              {currentQuestion.points} points
            </span>
          </div>
        </div>

        <div className="space-y-3 mb-8">
          {currentQuestion.question_type === 'Text' ? (
            <textarea
              value={(currentAnswer as string) || ''}
              onChange={(e) => handleAnswer(currentQuestion._id, e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Enter your answer..."
              rows={4}
            />
          ) : (
            questionOptions.map((option) => {
              const isSelected = Array.isArray(currentAnswer)
                ? currentAnswer.includes(option._id)
                : currentAnswer === option._id;

              return (
                <label
                  key={option._id}
                  className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <input
                    type={currentQuestion.question_type === 'MultipleChoice' ? 'checkbox' : 'radio'}
                    name={`question-${currentQuestion._id}`}
                    checked={isSelected}
                    onChange={() => handleAnswer(currentQuestion._id, option._id)}
                    className="w-4 h-4"
                  />
                  <span className="ml-3 flex-1 text-gray-900">{option.option_text}</span>
                </label>
              );
            })
          )}
        </div>



        <div className="flex justify-between gap-4">
          <button
            onClick={onExit}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            Exit Quiz
          </button>

          <div className="flex gap-4">
            {currentQuestionIndex > 0 && (
              <button
                onClick={() => setCurrentQuestionIndex((i) => i - 1)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
              >
                Previous
              </button>
            )}

            {isLastQuestion ? (
              <button
                onClick={submitQuiz}
                disabled={submitting}
                className="px-6 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                {submitting ? 'Submitting...' : 'Submit Quiz'}
              </button>
            ) : (
              <button
                onClick={() => setCurrentQuestionIndex((i) => i + 1)}
                className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}