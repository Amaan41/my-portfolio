import React, { useState, useEffect, useRef } from 'react';
import { about } from '../data/mockData';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState(about.highlights.map(() => 0));
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          animateCounters();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  const animateCounters = () => {
    about.highlights.forEach((highlight, index) => {
      const targetNumber = parseInt(highlight.number.replace(/\D/g, ''));
      const suffix = highlight.number.replace(/\d/g, '');
      let current = 0;
      const increment = targetNumber / 50;
      const timer = setInterval(() => {
        current += increment;
        if (current >= targetNumber) {
          current = targetNumber;
          clearInterval(timer);
        }
        setCounters(prev => {
          const newCounters = [...prev];
          newCounters[index] = Math.floor(current) + suffix;
          return newCounters;
        });
      }, 30);
    });
  };

  return (
    <section id="about" className="py-24 bg-gray-50 dark:bg-gray-900" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h2 className="text-4xl md:text-5xl font-light text-black dark:text-white mb-8 tracking-tight">
              About Me
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-12">
              {about.bio}
            </p>
            
            {/* Achievements */}
            <div className="grid grid-cols-3 gap-8">
              {about.highlights.map((highlight, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-light text-blue-600 dark:text-blue-400 mb-2">
                    {counters[index] || highlight.number}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                    {highlight.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-100 to-gray-100 dark:from-blue-900/20 dark:to-gray-800/20 p-8">
                <div className="w-full h-full rounded-xl bg-white dark:bg-black shadow-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-blue-600 dark:bg-blue-400 rounded-full mx-auto mb-6 flex items-center justify-center">
                      <span className="text-3xl font-light text-white dark:text-black">AA</span>
                    </div>
                    <h3 className="text-xl font-light text-black dark:text-white mb-2">Innovation Driven</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      Transforming ideas into intelligent solutions
                    </p>
                  </div>
                </div>
              </div>
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-200 dark:bg-blue-800/40 rounded-full animate-bounce animation-delay-1000"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gray-200 dark:bg-gray-700/40 rounded-full animate-bounce animation-delay-2000"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;