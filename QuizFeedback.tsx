import React from 'react';
import { CheckCircle, XCircle, Info } from 'lucide-react';

interface QuizFeedbackProps {
  question: any;
  userAnswer: string | string[];
  isCorrect: boolean;
  showExplanation: boolean;
}

export function QuizFeedback({ question, userAnswer, isCorrect, showExplanation }: QuizFeedbackProps) {
  const getSelectedOptions = () => {
    if (!question.options) return [];
    
    if (Array.isArray(userAnswer)) {
      return question.options.filter((option: any) => userAnswer.includes(option._id));
    } else {
      return question.options.filter((option: any) => option._id === userAnswer);
    }
  };

  const getCorrectOptions = () => {
    return question.options?.filter((option: any) => option.is_correct) || [];
  };

  const selectedOptions = getSelectedOptions();
  const correctOptions = getCorrectOptions();

  return (
    <div className="mt-4 space-y-3">
      {/* Answer Status */}
      <div className={`flex items-center gap-2 p-3 rounded-lg ${
        isCorrect ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
      }`}>
        {isCorrect ? (
          <CheckCircle className="w-5 h-5 text-green-600" />
        ) : (
          <XCircle className="w-5 h-5 text-red-600" />
        )}
        <span className="font-medium">
          {isCorrect ? 'Correct!' : 'Incorrect'}
        </span>
        <span className="text-sm">
          {isCorrect ? `+${question.points} points` : '0 points'}
        </span>
      </div>

      {/* Your Answer */}
      <div className="bg-gray-50 p-3 rounded-lg">
        <p className="text-sm font-medium text-gray-700 mb-2">Your Answer:</p>
        {selectedOptions.length > 0 ? (
          <ul className="space-y-1">
            {selectedOptions.map((option: any, index: number) => (
              <li key={index} className={`text-sm flex items-center gap-2 ${
                option.is_correct ? 'text-green-700' : 'text-red-700'
              }`}>
                {option.is_correct ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <XCircle className="w-4 h-4" />
                )}
                {option.option_text}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-500">No answer selected</p>
        )}
      </div>

      {/* Correct Answer (if wrong) */}
      {!isCorrect && correctOptions.length > 0 && (
        <div className="bg-green-50 p-3 rounded-lg">
          <p className="text-sm font-medium text-green-800 mb-2">Correct Answer:</p>
          <ul className="space-y-1">
            {correctOptions.map((option: any, index: number) => (
              <li key={index} className="text-sm text-green-700 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                {option.option_text}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Explanation */}
      {showExplanation && question.explanation && (
        <div className="bg-blue-50 p-3 rounded-lg">
          <div className="flex items-start gap-2">
            <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-blue-800 mb-1">Explanation:</p>
              <p className="text-sm text-blue-700">{question.explanation}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}