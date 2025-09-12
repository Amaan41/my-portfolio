import React, { useState, useEffect, useRef } from 'react';
import { skills } from '../data/mockData';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedSkills, setAnimatedSkills] = useState({});
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          animateSkills();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  const animateSkills = () => {
    const categories = Object.keys(skills);
    
    categories.forEach((category, categoryIndex) => {
      setTimeout(() => {
        skills[category].forEach((skill, skillIndex) => {
          setTimeout(() => {
            setAnimatedSkills(prev => ({
              ...prev,
              [`${category}-${skillIndex}`]: skill.level
            }));
          }, skillIndex * 100);
        });
      }, categoryIndex * 200);
    });
  };

  const skillCategories = [
    { key: 'programming', title: 'Programming Languages', color: 'blue' },
    { key: 'frameworks', title: 'Frameworks & Libraries', color: 'green' },
    { key: 'tools', title: 'Tools & Platforms', color: 'purple' },
    { key: 'databases', title: 'Databases', color: 'orange' },
    { key: 'cloud', title: 'Cloud & DevOps', color: 'red' }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      blue: 'bg-blue-600 dark:bg-blue-400',
      green: 'bg-green-600 dark:bg-green-400',
      purple: 'bg-purple-600 dark:bg-purple-400',
      orange: 'bg-orange-600 dark:bg-orange-400',
      red: 'bg-red-600 dark:bg-red-400'
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <section id="skills" className="py-24 bg-white dark:bg-black" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-light text-black dark:text-white mb-6 tracking-tight">
            Technical Skills
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A comprehensive toolkit for building intelligent, scalable, and innovative solutions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.key}
              className={`transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${categoryIndex * 200}ms` }}
            >
              <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8">
                <h3 className="text-xl font-medium text-black dark:text-white mb-8 flex items-center">
                  <div className={`w-4 h-4 ${getColorClasses(category.color)} rounded-full mr-3`}></div>
                  {category.title}
                </h3>
                
                <div className="space-y-6">
                  {skills[category.key].map((skill, skillIndex) => {
                    const animatedLevel = animatedSkills[`${category.key}-${skillIndex}`] || 0;
                    
                    return (
                      <div key={skillIndex}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-gray-700 dark:text-gray-300 font-medium">
                            {skill.name}
                          </span>
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div
                            className={`h-2 ${getColorClasses(category.color)} rounded-full transition-all duration-1000 ease-out`}
                            style={{ width: `${animatedLevel}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Skill Highlights */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-light text-blue-600 dark:text-blue-400 mb-2">5+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-light text-green-600 dark:text-green-400 mb-2">20+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Technologies</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-light text-purple-600 dark:text-purple-400 mb-2">50+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-light text-orange-600 dark:text-orange-400 mb-2">100%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;