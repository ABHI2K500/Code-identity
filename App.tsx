
import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { CodeBlock } from './components/CodeBlock';
import { LanguageOptions } from './components/LanguageOptions';
import { Loader } from './components/Loader';
import { generateCodeQuestion } from './services/geminiService';
import { Question } from './types';

const App: React.FC = () => {
  const [score, setScore] = useState(0);
  const [question, setQuestion] = useState<Question | null>(null);
  const [userGuess, setUserGuess] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchNewQuestion = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setUserGuess(null);
    setIsCorrect(null);
    setQuestion(null);
    try {
      const newQuestion = await generateCodeQuestion();
      setQuestion(newQuestion);
    } catch (err) {
      console.error(err);
      setError('Failed to generate a new question. Please check the console or try again later.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNewQuestion();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGuess = (language: string) => {
    if (userGuess) return; // Prevent multiple guesses

    setUserGuess(language);
    if (language === question?.language) {
      setIsCorrect(true);
      setScore(prevScore => prevScore + 10);
    } else {
      setIsCorrect(false);
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return <Loader />;
    }
    if (error) {
      return <div className="text-center text-red-400 p-8 bg-slate-800 rounded-lg">{error}</div>;
    }
    if (question) {
      return (
        <>
          <CodeBlock snippet={question.snippet} />
          <LanguageOptions
            options={question.options}
            correctAnswer={question.language}
            userGuess={userGuess}
            onGuess={handleGuess}
          />
        </>
      );
    }
    return null;
  };
  
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center p-4 sm:p-6 font-sans">
      <div className="w-full max-w-3xl mx-auto">
        <Header score={score} />
        <main className="mt-8">
          <div className="relative p-6 sm:p-8 bg-slate-800/50 rounded-xl shadow-2xl ring-1 ring-white/10 backdrop-blur-sm">
             <div className="absolute top-0 right-0 -mt-3 -mr-3 text-xs font-medium py-1 px-2 bg-cyan-400 text-slate-900 rounded-full shadow-lg">BETA</div>
            {renderContent()}
            {userGuess && (
              <div className="mt-6 text-center">
                 <button
                  onClick={fetchNewQuestion}
                  className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold py-3 px-8 rounded-lg shadow-lg transform transition-transform duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-opacity-50"
                >
                  Next Question
                </button>
              </div>
            )}
          </div>
        </main>
        <footer className="text-center mt-12 text-slate-500 text-sm">
            <p>Powered by Gemini API</p>
            <p>Code Identity Game &copy; 2024</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
