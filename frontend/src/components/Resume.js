import React, { useState, useEffect, useRef } from 'react';
import { Download, FileText, Eye } from 'lucide-react';
import { personalInfo } from '../data/mockData';

const Resume = () => {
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

  const handleDownloadResume = () => {
    window.open(personalInfo.resume, '_blank');
  };

  const handleViewResume = () => {
    window.open(personalInfo.resume, '_blank');
  };

  const resumeHighlights = [
    {
      title: "Professional Experience",
      description: "Recent experience in AI automation, blockchain development, and 5+ years of content creation"
    },
    {
      title: "Technical Expertise",
      description: "Growing skills in n8n, Python, JavaScript, React, and distributed systems"
    },
    {
      title: "Project Portfolio", 
      description: "6+ full-stack applications, automation workflows, and blockchain solutions"
    },
    {
      title: "Education & Certifications",
      description: "Computer Science background with focus on emerging technologies"
    }
  ];

  return (
    <section id="resume" className="py-24 bg-white dark:bg-black" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-light text-black dark:text-white mb-6 tracking-tight">
            Resume
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A comprehensive overview of my professional journey, skills, and achievements
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Resume Preview */}
          <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="bg-gray-50 dark:bg-gray-900 rounded-3xl p-8 text-center">
              <div className="mb-8">
                <div className="w-24 h-32 bg-white dark:bg-black rounded-lg shadow-lg mx-auto mb-6 flex items-center justify-center">
                  <FileText className="w-12 h-12 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-2xl font-light text-black dark:text-white mb-2">
                  Amaan Ahmed
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Professional Resume
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleViewResume}
                  className="flex items-center justify-center gap-3 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-200 hover:scale-105"
                >
                  <Eye className="w-5 h-5" />
                  View Resume
                </button>
                <button
                  onClick={handleDownloadResume}
                  className="flex items-center justify-center gap-3 px-6 py-3 bg-transparent border-2 border-gray-300 dark:border-gray-600 text-black dark:text-white hover:border-blue-600 dark:hover:border-blue-400 rounded-lg font-medium transition-all duration-200 hover:scale-105"
                >
                  <Download className="w-5 h-5" />
                  Download PDF
                </button>
              </div>
            </div>
          </div>

          {/* Resume Highlights */}
          <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <h3 className="text-3xl font-light text-black dark:text-white mb-8">
              What's Inside
            </h3>
            
            <div className="space-y-6">
              {resumeHighlights.map((highlight, index) => (
                <div
                  key={index}
                  className={`flex items-start transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-5'
                  }`}
                  style={{ transitionDelay: `${600 + (index * 100)}ms` }}
                >
                  <div className="w-3 h-3 bg-blue-600 dark:bg-blue-400 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-lg font-medium text-black dark:text-white mb-2">
                      {highlight.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact Info */}
            <div className="mt-12 p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl">
              <h4 className="text-lg font-medium text-black dark:text-white mb-4">
                Let's Connect
              </h4>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Interested in discussing opportunities or collaborating on projects?
              </p>
              <button
                onClick={() => window.location.href = `mailto:${personalInfo.email}?subject=I want to connect`}
                className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                {personalInfo.email}
              </button>
            </div>
          </div>
        </div>

        {/* Professional Summary */}
        <div className={`mt-20 transition-all duration-1000 delay-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="bg-gradient-to-r from-blue-50 to-gray-50 dark:from-blue-900/10 dark:to-gray-900/10 rounded-3xl p-12 text-center">
            <h3 className="text-2xl font-light text-black dark:text-white mb-6">
              Professional Summary
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-4xl mx-auto">
              Innovative AI Automation Engineer and Full Stack Developer with a proven track record of 
              creating intelligent solutions that drive business efficiency. Combines deep technical 
              expertise with creative problem-solving to deliver scalable automation workflows, 
              robust web applications, and cutting-edge blockchain solutions. Passionate about 
              leveraging emerging technologies to solve complex challenges and create meaningful impact.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;