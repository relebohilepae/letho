import React from 'react';
import { CheckCircle, XCircle, Trophy, RotateCcw, Home } from 'lucide-react';
import { QuizFeedback } from './QuizFeedback';

interface QuizResultsProps {
  quiz: any;
  questions: any[];
  answers: Map<string, string | string[]>;
  score: number;
  totalPoints: number;
  onRetake: () => void;
  onExit: () => void;
}

export function QuizResults({ quiz, questions, answers, score, totalPoints, onRetake, onExit }: QuizResultsProps) {
  const percentage = Math.round((score / totalPoints) * 100);
  const passed = percentage >= 70;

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

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Results Header */}
      <div className={`text-center p-8 rounded-lg ${passed ? 'bg-green-50' : 'bg-red-50'}`}>
        <div className="mb-4">
          {passed ? (
            <Trophy className="w-16 h-16 text-yellow-500 mx-auto" />
          ) : (
            <XCircle className="w-16 h-16 text-red-500 mx-auto" />
          )}
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          {passed ? 'Congratulations!' : 'Keep Learning!'}
        </h2>
        <p className={`text-xl mb-4 ${passed ? 'text-green-700' : 'text-red-700'}`}>
          You scored {score} out of {totalPoints} points ({percentage}%)
        </p>
        <p className="text-gray-600">
          {passed 
            ? 'Great job! You have a solid understanding of cybersecurity.' 
            : 'Review the feedback below and try again to improve your score.'}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center gap-4">
        <button
          onClick={onRetake}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Retake Quiz
        </button>
        <button
          onClick={onExit}
          className="flex items-center gap-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
        >
          <Home className="w-4 h-4" />
          Back to Dashboard
        </button>
      </div>

      {/* Detailed Results */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Question Review</h3>
        <div className="space-y-6">
          {questions.map((question, index) => {
            const userAnswer = answers.get(question._id);
            const isCorrect = userAnswer ? checkAnswerCorrectness(question, userAnswer) : false;
            
            return (
              <div key={question._id} className="border-b border-gray-200 pb-6 last:border-b-0">
                <div className="flex items-start gap-3 mb-3">
                  <span className="flex-shrink-0 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </span>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-2">{question.text}</h4>
                    <div className="flex items-center gap-2 mb-3">
                      {isCorrect ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600" />
                      )}
                      <span className={`text-sm font-medium ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                        {isCorrect ? 'Correct' : 'Incorrect'} - {isCorrect ? question.points : 0} points
                      </span>
                    </div>
                  </div>
                </div>
                
                <QuizFeedback
                  question={question}
                  userAnswer={userAnswer || ''}
                  isCorrect={isCorrect}
                  showExplanation={true}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Performance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <div className="text-2xl font-bold text-blue-600 mb-2">
            {questions.filter(q => {
              const userAnswer = answers.get(q._id);
              return userAnswer ? checkAnswerCorrectness(q, userAnswer) : false;
            }).length}
          </div>
          <div className="text-sm text-gray-600">Correct Answers</div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <div className="text-2xl font-bold text-red-600 mb-2">
            {questions.filter(q => {
              const userAnswer = answers.get(q._id);
              return userAnswer ? !checkAnswerCorrectness(q, userAnswer) : true;
            }).length}
          </div>
          <div className="text-sm text-gray-600">Incorrect Answers</div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <div className={`text-2xl font-bold mb-2 ${passed ? 'text-green-600' : 'text-red-600'}`}>
            {percentage}%
          </div>
          <div className="text-sm text-gray-600">Final Score</div>
        </div>
      </div>
    </div>
  );
}