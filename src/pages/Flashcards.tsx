import React, { useState } from 'react';
import { Brain, RotateCcw, Check, X, Star, Globe, Play, Pause } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { motion } from 'framer-motion';

const Flashcards: React.FC = () => {
  const [currentCard, setCurrentCard] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [studyMode, setStudyMode] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);

  const flashcardSets = [
    {
      id: '1',
      title: 'Calculus Derivatives',
      cardCount: 24,
      progress: 85,
      subject: 'Mathematics',
      difficulty: 'Medium',
      lastStudied: '2 hours ago',
    },
    {
      id: '2',
      title: 'Cell Biology Terms',
      cardCount: 18,
      progress: 60,
      subject: 'Biology',
      difficulty: 'Easy',
      lastStudied: '1 day ago',
    },
    {
      id: '3',
      title: 'Spanish Vocabulary',
      cardCount: 32,
      progress: 45,
      subject: 'Language',
      difficulty: 'Hard',
      lastStudied: '3 days ago',
    },
  ];

  const sampleCards = [
    {
      id: '1',
      front: 'What is the derivative of x²?',
      back: '2x',
      translation: 'La derivada de x² es 2x',
      difficulty: 2,
    },
    {
      id: '2',
      front: 'Define photosynthesis',
      back: 'The process by which plants convert light energy into chemical energy',
      translation: 'El proceso por el cual las plantas convierten la energía luminosa en energía química',
      difficulty: 1,
    },
    {
      id: '3',
      front: 'What is mitochondria?',
      back: 'The powerhouse of the cell, responsible for producing ATP',
      translation: 'La central eléctrica de la célula, responsable de producir ATP',
      difficulty: 3,
    },
  ];

  const handleCardFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleResponse = (difficulty: 'easy' | 'medium' | 'hard') => {
    // In a real app, this would update spaced repetition algorithm
    setIsFlipped(false);
    setCurrentCard((prev) => (prev + 1) % sampleCards.length);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'easy': return 'bg-green-100 text-green-600';
      case 'medium': return 'bg-yellow-100 text-yellow-600';
      case 'hard': return 'bg-red-100 text-red-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'green';
    if (progress >= 60) return 'yellow';
    return 'red';
  };

  if (studyMode) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Study Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Study Session</h1>
              <p className="text-gray-600">Card {currentCard + 1} of {sampleCards.length}</p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowTranslation(!showTranslation)}
                className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>Translation</span>
              </button>
              <Button
                variant="ghost"
                onClick={() => setStudyMode(false)}
                className="text-gray-600 hover:text-gray-900"
              >
                Exit Study
              </Button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
            <div
              className="bg-teal-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentCard + 1) / sampleCards.length) * 100}%` }}
            />
          </div>

          {/* Flashcard */}
          <div className="flex justify-center mb-8">
            <div className="relative w-full max-w-2xl h-80">
              <motion.div
                className="absolute inset-0 w-full h-full cursor-pointer"
                onClick={handleCardFlip}
                style={{ transformStyle: 'preserve-3d' }}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6 }}
              >
                {/* Front of card */}
                <Card className="absolute inset-0 w-full h-full p-8 flex items-center justify-center text-center backface-hidden">
                  <div>
                    <div className="text-sm text-gray-500 mb-4">Question</div>
                    <p className="text-2xl font-semibold text-gray-900">
                      {sampleCards[currentCard].front}
                    </p>
                    <div className="mt-8 text-sm text-gray-400">
                      Click to reveal answer
                    </div>
                  </div>
                </Card>

                {/* Back of card */}
                <Card 
                  className="absolute inset-0 w-full h-full p-8 flex items-center justify-center text-center"
                  style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden' }}
                >
                  <div>
                    <div className="text-sm text-gray-500 mb-4">Answer</div>
                    <p className="text-2xl font-semibold text-gray-900 mb-4">
                      {sampleCards[currentCard].back}
                    </p>
                    {showTranslation && (
                      <p className="text-lg text-gray-600 italic border-t pt-4">
                        {sampleCards[currentCard].translation}
                      </p>
                    )}
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>

          {/* Response Buttons */}
          {isFlipped && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-center space-x-6"
            >
              <Button
                onClick={() => handleResponse('hard')}
                className="bg-red-500 hover:bg-red-600 text-white px-8 py-3"
              >
                <X className="w-5 h-5 mr-2" />
                Hard
              </Button>
              <Button
                onClick={() => handleResponse('medium')}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Medium
              </Button>
              <Button
                onClick={() => handleResponse('easy')}
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-3"
              >
                <Check className="w-5 h-5 mr-2" />
                Easy
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Flashcard Sets</h1>
          <p className="text-gray-600 text-lg">Review and memorize key concepts with spaced repetition</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Brain className="w-6 h-6 text-teal-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">74</div>
            <div className="text-sm text-gray-500">Total Cards</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Star className="w-6 h-6 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">63%</div>
            <div className="text-sm text-gray-500">Average Mastery</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <RotateCcw className="w-6 h-6 text-indigo-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">12</div>
            <div className="text-sm text-gray-500">Cards Due Today</div>
          </Card>
        </div>

        {/* Flashcard Sets */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {flashcardSets.map((set) => (
            <Card key={set.id} className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{set.title}</h3>
                  <p className="text-sm text-gray-500">{set.cardCount} cards</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(set.difficulty)}`}>
                  {set.difficulty}
                </span>
              </div>

              {/* Progress */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Progress</span>
                  <span className="text-sm text-gray-500">{set.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full bg-${getProgressColor(set.progress)}-500`}
                    style={{ width: `${set.progress}%` }}
                  />
                </div>
              </div>

              {/* Subject and Last Studied */}
              <div className="flex justify-between items-center text-sm text-gray-500 mb-6">
                <span>{set.subject}</span>
                <span>{set.lastStudied}</span>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                <Button
                  onClick={() => setStudyMode(true)}
                  className="w-full"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Study Now
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                >
                  Review Cards
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Flashcards;