
import React, { useState } from 'react';
import type { MenuItem, QuizAnswers, BrewRecommendation } from '../types';
import { getBrewRecommendation } from '../services/geminiService';
import MenuItemCard from './MenuItemCard';

interface BrewQuizProps {
  menuItems: MenuItem[];
}

const questions = [
  {
    key: 'temperature',
    text: 'First, hot or iced?',
    options: ['Hot', 'Iced'],
  },
  {
    key: 'flavor',
    text: "What's your flavor vibe?",
    options: ['Rich & Chocolaty', 'Bright & Fruity', 'Sweet & Creamy'],
  },
  {
    key: 'style',
    text: 'Feeling adventurous or classic?',
    options: ['Adventurous', 'Classic'],
  },
];

const BrewQuiz: React.FC<BrewQuizProps> = ({ menuItems }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<BrewRecommendation | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const handleAnswer = (key: string, option: string) => {
    const newAnswers = { ...answers, [key]: option };
    setAnswers(newAnswers);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setStep(step + 1);
    }
  };

  const handleSubmit = async () => {
    if (Object.keys(answers).length !== questions.length) return;
    setIsLoading(true);
    setError(null);
    setRecommendation(null);
    try {
      const result = await getBrewRecommendation(answers as QuizAnswers, menuItems);
      setRecommendation(result);
    } catch (err) {
      setError("We couldn't find a match right now, but feel free to browse our menu!");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setStep(0);
    setAnswers({});
    setRecommendation(null);
    setError(null);
    setIsLoading(false);
  };
  
  const recommendedItem = recommendation ? menuItems.find(item => item.name === recommendation.name) : null;

  if (!menuItems || menuItems.length === 0) {
    return null; // Don't render quiz if there is no menu
  }

  return (
    <section id="quiz" className="py-20 bg-[#EAE6E1]">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-[#4A2C2A] mb-4">Find Your Perfect Brew</h2>
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          Overwhelmed by choice? Answer a few quick questions and let our AI barista find the perfect drink for you.
        </p>

        <div className="max-w-xl mx-auto p-8 bg-white/50 rounded-lg shadow-lg backdrop-blur-sm">
          {!isLoading && !recommendation && step < questions.length && (
            <div>
              <h3 className="text-2xl font-semibold mb-6">{questions[step].text}</h3>
              <div className="flex flex-wrap justify-center gap-4">
                {questions[step].options.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleAnswer(questions[step].key, option)}
                    className="bg-[#4A2C2A] text-white font-bold py-3 px-6 rounded-lg text-lg hover:bg-[#311D1C] transition-transform transform hover:scale-105 duration-300 ease-in-out shadow-md"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          {!isLoading && !recommendation && step === questions.length && (
             <div>
              <h3 className="text-2xl font-semibold mb-6">Ready for your recommendation?</h3>
               <button
                  onClick={handleSubmit}
                  className="bg-[#D4A056] text-[#4A2C2A] font-bold py-3 px-8 rounded-full text-lg hover:bg-opacity-90 transition-transform transform hover:scale-105 duration-300 ease-in-out shadow-lg"
                >
                  Find My Drink!
                </button>
             </div>
          )}

          {isLoading && (
            <div className="flex flex-col justify-center items-center h-48">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4A2C2A]"></div>
              <p className="mt-4 text-lg">Consulting our coffee oracle...</p>
            </div>
          )}

          {error && <p className="text-center text-red-500">{error}</p>}
          
          {!isLoading && recommendation && recommendedItem && (
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-[#4A2C2A]">We Recommend...</h3>
              <MenuItemCard item={recommendedItem} />
              <div className="mt-6 p-4 bg-[#D4A056]/20 rounded-lg">
                <p className="text-lg text-[#4A2C2A]"><strong className="font-serif">Why you'll love it:</strong> {recommendation.reason}</p>
              </div>
              <button
                onClick={handleReset}
                className="mt-8 bg-gray-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-gray-700 transition-colors duration-300"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BrewQuiz;
