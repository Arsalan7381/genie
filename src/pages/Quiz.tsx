import React, { useState } from 'react';
import { HelpCircle, Clock, CheckCircle, XCircle, ArrowRight, RotateCcw, Trophy } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const Quiz: React.FC = () => {
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(300); // 5 minutes

  const questions = [
    {
      id: '1',
      question: 'What is the derivative of x³ with respect to x?',
      options: ['2x²', '3x²', 'x²', '3x³'],
      correctAnswer: 1,
      explanation: 'Using the power rule, d/dx[x³] = 3x^(3-1) = 3x²',
      sourceReference: 'Calculus Notes - Chapter 5, Page 23',
      difficulty: 'medium'
    },
    {
      id: '2',
      question: 'Which organelle is known as the powerhouse of the cell?',
      options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Endoplasmic Reticulum'],
      correctAnswer: 1,
      explanation: 'Mitochondria generate most of the cell\'s ATP through cellular respiration',
      sourceReference: 'Biology Textbook - Chapter 3, Page 45',
      difficulty: 'easy'
    },
    {
      id: '3',
      question: 'What year did World War II end?',
      options: ['1944', '1945', '1946', '1947'],
      correctAnswer: 1,
      explanation: 'World War II ended in 1945 with the surrender of Japan in September',
      sourceReference: 'History Essay Draft - Timeline Section',
      difficulty: 'easy'
    },
  ];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (showFeedback) return;
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;
    
    setShowFeedback(true);
    if (selectedAnswer === questions[currentQuestion].correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const startQuiz = () => {
    setQuizStarted(true);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setScore(0);
    setQuizCompleted(false);
    setTimeRemaining(300);
  };

  const resetQuiz = () => {
    setQuizStarted(false);
    setQuizCompleted(false);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setScore(0);
    setTimeRemaining(300);
  };

  // Quiz Results
  if (quizCompleted) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <Card className="p-8">
              <div className="w-20 h-20 bg-gradient-to-r from-teal-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trophy className="w-10 h-10 text-white" />
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Quiz Complete!</h1>
              <p className="text-gray-600 mb-8">Great job on completing the quiz</p>

              {/* Score Display */}
              <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                <div className="text-4xl font-bold text-gray-900 mb-2">{score}/{questions.length}</div>
                <div className="text-lg text-gray-600 mb-4">{percentage}% Correct</div>
                <div className={`inline-flex px-4 py-2 rounded-full text-sm font-medium ${
                  percentage >= 80 ? 'bg-green-100 text-green-600' :
                  percentage >= 60 ? 'bg-yellow-100 text-yellow-600' :
                  'bg-red-100 text-red-600'
                }`}>
                  {percentage >= 80 ? 'Excellent!' : percentage >= 60 ? 'Good Job!' : 'Keep Studying!'}
                </div>
              </div>

              {/* Question Breakdown */}
              <div className="space-y-3 mb-8">
                {questions.map((question, index) => (
                  <div key={question.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <span className="text-sm text-gray-700">Question {index + 1}</span>
                    {index < score ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-500" />
                    )}
                  </div>
                ))}
              </div>

              <div className="flex space-x-4">
                <Button onClick={resetQuiz} className="flex-1">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Take Again
                </Button>
                <Button variant="outline" className="flex-1">
                  Review Answers
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  // Quiz Question View
  if (quizStarted) {
    const question = questions[currentQuestion];
    const isCorrect = selectedAnswer === question.correctAnswer;

    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Quiz Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Question {currentQuestion + 1} of {questions.length}
              </h1>
              <p className="text-gray-600">Choose the best answer</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-gray-600">
                <Clock className="w-5 h-5" />
                <span className="font-mono">{formatTime(timeRemaining)}</span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
            <div
              className="bg-teal-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            />
          </div>

          {/* Question Card */}
          <Card className="p-8 mb-6">
            <div className="mb-8">
              <div className="flex items-center space-x-2 mb-4">
                <HelpCircle className="w-5 h-5 text-gray-400" />
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  question.difficulty === 'easy' ? 'bg-green-100 text-green-600' :
                  question.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                  'bg-red-100 text-red-600'
                }`}>
                  {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
                </span>
              </div>
              <h2 className="text-2xl font-semibold text-gray-900">{question.question}</h2>
            </div>

            {/* Answer Options */}
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showFeedback}
                  className={`w-full p-4 text-left rounded-xl border-2 transition-all duration-200 ${
                    showFeedback
                      ? index === question.correctAnswer
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : index === selectedAnswer && selectedAnswer !== question.correctAnswer
                        ? 'border-red-500 bg-red-50 text-red-700'
                        : 'border-gray-200 bg-gray-50 text-gray-500'
                      : selectedAnswer === index
                      ? 'border-teal-500 bg-teal-50 text-teal-700'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  } ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  whileHover={!showFeedback ? { scale: 1.02 } : {}}
                  whileTap={!showFeedback ? { scale: 0.98 } : {}}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      showFeedback && index === question.correctAnswer
                        ? 'border-green-500 bg-green-500'
                        : showFeedback && index === selectedAnswer && selectedAnswer !== question.correctAnswer
                        ? 'border-red-500 bg-red-500'
                        : selectedAnswer === index
                        ? 'border-teal-500 bg-teal-500'
                        : 'border-gray-300'
                    }`}>
                      {showFeedback && index === question.correctAnswer && (
                        <CheckCircle className="w-4 h-4 text-white" />
                      )}
                      {showFeedback && index === selectedAnswer && selectedAnswer !== question.correctAnswer && (
                        <XCircle className="w-4 h-4 text-white" />
                      )}
                      {selectedAnswer === index && !showFeedback && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                    <span className="flex-1">{option}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </Card>

          {/* Feedback Panel */}
          <AnimatePresence>
            {showFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <Card className={`p-6 mb-6 ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                  <div className="flex items-start space-x-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      isCorrect ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {isCorrect ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-semibold mb-2 ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                        {isCorrect ? 'Correct!' : 'Incorrect'}
                      </h3>
                      <p className="text-gray-700 mb-3">{question.explanation}</p>
                      <p className="text-sm text-gray-500">
                        <strong>Source:</strong> {question.sourceReference}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Button */}
          <div className="flex justify-end">
            {!showFeedback ? (
              <Button
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
                className="px-8"
              >
                Submit Answer
              </Button>
            ) : (
              <Button onClick={handleNextQuestion} className="px-8">
                {currentQuestion < questions.length - 1 ? (
                  <>
                    Next Question
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                ) : (
                  'Finish Quiz'
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Quiz Intro Screen
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <Card className="p-8">
            <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <HelpCircle className="w-8 h-8 text-white" />
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Ready for a Quiz?</h1>
            <p className="text-gray-600 mb-8">Test your knowledge with questions generated from your study materials</p>

            {/* Quiz Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{questions.length}</div>
                <div className="text-sm text-gray-500">Questions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">5</div>
                <div className="text-sm text-gray-500">Minutes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">Mixed</div>
                <div className="text-sm text-gray-500">Difficulty</div>
              </div>
            </div>

            {/* Subject Coverage */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-8">
              <h3 className="font-semibold text-gray-900 mb-4">Topics Covered</h3>
              <div className="flex flex-wrap justify-center gap-2">
                <span className="px-3 py-1 bg-teal-100 text-teal-600 rounded-full text-sm">Mathematics</span>
                <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm">Biology</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">History</span>
              </div>
            </div>

            <Button onClick={startQuiz} size="lg" className="px-12">
              Start Quiz
            </Button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Quiz;