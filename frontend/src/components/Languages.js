import React, { useState, useEffect, useRef } from 'react';
import { languages } from '../data/mockData';

const Languages = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getLevelColor = (level) => {
    switch (level.toLowerCase()) {
      case 'native':
        return 'bg-green-600 dark:bg-green-400';
      case 'fluent':
        return 'bg-blue-600 dark:bg-blue-400';
      case 'intermediate':
        return 'bg-yellow-600 dark:bg-yellow-400';
      default:
        return 'bg-gray-600 dark:bg-gray-400';
    }
  };

  const getLevelWidth = (level) => {
    switch (level.toLowerCase()) {
      case 'native':
        return 'w-full';
      case 'fluent':
        return 'w-4/5';
      case 'intermediate':
        return 'w-3/5';
      default:
        return 'w-2/5';
    }
  };

  return (
    <section id="languages" className="py-24 bg-gray-50 dark:bg-gray-900" ref={sectionRef}>
      <div className="max-w-4xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-light text-black dark:text-white mb-6 tracking-tight">
            Languages
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Effective communication across cultures and communities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {languages.map((language, index) => (
            <div
              key={index}
              className={`bg-white dark:bg-black rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-1 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Flag */}
              <div className="text-6xl mb-6">
                {language.name === 'English' && '🇺🇸'}
                {language.name === 'Hindi' && '🇮🇳'}
                {language.name === 'Urdu' && '🇵🇰'}
              </div>
              
              {/* Language Name */}
              <h3 className="text-2xl font-light text-black dark:text-white mb-4">
                {language.name}
              </h3>
              
              {/* Proficiency Level */}
              <div className="mb-6">
                <span className={`inline-block px-4 py-2 rounded-full text-white text-sm font-medium ${getLevelColor(language.level)}`}>
                  {language.level}
                </span>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className={`h-2 ${getLevelColor(language.level)} ${getLevelWidth(language.level)} rounded-full transition-all duration-1000 ease-out`}
                  style={{ transitionDelay: `${(index * 200) + 500}ms` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="bg-white dark:bg-black rounded-2xl p-8 shadow-lg">
            <h3 className="text-xl font-medium text-black dark:text-white mb-4">
              Communication Excellence
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Multilingual proficiency enables me to work effectively with diverse teams and clients, 
              bridging cultural gaps and ensuring clear communication in global projects. My language 
              skills have been instrumental in managing international collaborations and understanding 
              varied market requirements.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Languages;