import React, { useState, useEffect } from 'react';
import { Subject, Question, QuizState, UserAnswers } from './types';
import SubjectSelection from './components/SubjectSelection';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import { Home, Moon, Sun } from 'lucide-react';

const QUESTIONS_PER_ATTEMPT = 10;

export default function App() {
  const [currentSubject, setCurrentSubject] = useState<Subject | null>(null);
  const [gameState, setGameState] = useState<QuizState>('menu');
  
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswers>({});

  // Dark Mode State
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark';
    }
    return false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Helper to shuffle array
  const shuffleArray = <T,>(array: T[]): T[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const handleSelectSubject = (subject: Subject) => {
    setCurrentSubject(subject);
    startQuiz(subject);
  };

  const startQuiz = (subject: Subject = currentSubject!) => {
    // Select random questions from the specific subject
    const shuffled = shuffleArray(subject.questions);
    // If the subject has fewer questions than the limit, take all of them
    const limit = Math.min(QUESTIONS_PER_ATTEMPT, subject.questions.length);
    const selected = shuffled.slice(0, limit);
    
    setActiveQuestions(selected);
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setGameState('playing');
  };

  const handleSelectAnswer = (answerKey: string) => {
    const currentQ = activeQuestions[currentQuestionIndex];
    setUserAnswers(prev => ({
      ...prev,
      [currentQ.id]: answerKey
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < activeQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleFinish = () => {
    setGameState('results');
  };

  const goToMenu = () => {
    setGameState('menu');
    setCurrentSubject(null);
    setUserAnswers({});
    setActiveQuestions([]);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      <div className="py-6 px-4 font-sans text-gray-900 dark:text-gray-100">
        
        {/* Navigation Header */}
        <div className="max-w-6xl mx-auto mb-6 flex justify-between items-center">
          {gameState !== 'menu' ? (
            <button 
              onClick={goToMenu}
              className="flex items-center text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
            >
              <Home className="w-5 h-5 mr-2" />
              Menú Principal
            </button>
          ) : (
            <div className="w-1"></div> /* Spacer if no back button */
          )}
          
          <div className="flex items-center gap-4">
            {currentSubject && (
              <div className={`hidden md:block px-4 py-1 rounded-full text-sm font-bold text-white bg-gradient-to-r ${currentSubject.color}`}>
                {currentSubject.name}
              </div>
            )}

            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          {gameState === 'menu' && (
            <div className="animate-fadeIn">
              <SubjectSelection onSelectSubject={handleSelectSubject} />
            </div>
          )}

          {gameState === 'playing' && activeQuestions.length > 0 && (
            <div className="animate-slideUp">
              <QuizScreen
                question={activeQuestions[currentQuestionIndex]}
                currentIndex={currentQuestionIndex}
                totalQuestions={activeQuestions.length}
                selectedAnswer={userAnswers[activeQuestions[currentQuestionIndex].id]}
                onSelectAnswer={handleSelectAnswer}
                onNext={handleNext}
                onPrev={handlePrev}
                onFinish={handleFinish}
              />
            </div>
          )}

          {gameState === 'results' && (
            <div className="animate-fadeIn">
              <ResultScreen 
                questions={activeQuestions}
                userAnswers={userAnswers}
                onRetry={() => startQuiz()}
              />
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
        .animate-slideUp {
          animation: slideUp 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}