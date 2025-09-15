import React, { useState, useEffect } from 'react';
import { Download, Mail, Linkedin, Github, Code } from 'lucide-react';
// Remove personalInfoAPI import if you're not using it elsewhere in this file
// import { personalInfoAPI, handleAPIError } from '../services/api'; 

const Hero = () => {
  // --- HARDCODED PERSONAL INFORMATION ---
  // Define this outside the component if it's truly static, or inside if it needs component scope
  const initialPersonalInfo = {
    name: "Amaan Ahmed", // Your name
    title: "AI Automation Engineer & Full Stack Developer", // Your title/tagline
    headshot: "/assets/Potrait.png", // Path to your local headshot image in public/images
    resume: "/assets/Resume.pdf", // Path to your local resume in public/documents
    email: "amaanahmed.4104@gmail.com", // Your contact email
    social: {
      linkedin: "https://www.linkedin.com/in/amaan-ahmed-578560293/", // Your LinkedIn URL
      github: "https://github.com/Amaan41", // Your GitHub URL
      leetcode: "https://leetcode.com/u/Amaan41", // Your LeetCode URL (or other relevant platform)
    }
  };
  // --- END HARDCODED PERSONAL INFORMATION ---

  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  
  // Initialize personalInfo state directly with the hardcoded data
  const [personalInfo, setPersonalInfo] = useState(initialPersonalInfo); 
  
  // No longer need loading and error states for this component since data is local
  // const [loading, setLoading] = useState(false); 
  // const [error, setError] = useState(null); 


  // This useEffect is only for the typing animation, which depends on personalInfo.name
  // and will now work correctly from the start.
  useEffect(() => {
    if (!personalInfo?.name) return; // This check now passes immediately
    
    let index = 0;
    const typeText = () => {
      if (index < personalInfo.name.length) {
        setDisplayText(personalInfo.name.slice(0, index + 1));
        index++;
        setTimeout(typeText, 100);
      } else {
        setIsTyping(false);
      }
    };
    
    const timer = setTimeout(typeText, 500);
    return () => clearTimeout(timer);
  }, [personalInfo?.name]); // Dependency is always present now


  const handleGetInTouch = () => {
    if (personalInfo?.email) {
      window.location.href = `mailto:${personalInfo.email}?subject=I want to connect`;
    }
  };

  const handleDownloadResume = () => {
    if (personalInfo?.resume) {
      window.open(personalInfo.resume, '_blank');
    }
  };

  // --- REMOVE these conditional blocks entirely since loading/error are no longer dynamic for Hero ---
  // if (loading) {
  //   return (
  //     <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-white dark:bg-black">
  //       <div className="text-center">
  //         <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 dark:border-blue-400 mx-auto mb-4"></div>
  //         <p className="text-gray-600 dark:text-gray-300">Loading...</p>
  //       </div>
  //     </section>
  //   );
  // }

  // if (error) {
  //   return (
  //     <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-white dark:bg-black">
  //       <div className="text-center">
  //         <p className="text-red-600 dark:text-red-400 mb-4">Failed to load personal information</p>
  //         <p className="text-gray-600 dark:text-gray-300">{error}</p>
  //       </div>
  //     </section>
  //   );
  // }
  // --- END REMOVAL ---

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-white dark:bg-black">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-100 dark:bg-blue-900/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-gray-100 dark:bg-gray-800/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-50 dark:bg-blue-800/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="text-center">
          {/* Professional Headshot */}
          <div className="mb-12 inline-block">
            <div className="relative group">
              <img
                src={personalInfo.headshot}
                alt={personalInfo.name}
                className="w-48 h-48 rounded-full object-cover mx-auto shadow-2xl transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 rounded-full bg-gradient-to-t from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>

          {/* Animated Name */}
          <h1 className="text-6xl md:text-8xl font-light text-black dark:text-white mb-6 tracking-tight">
            {displayText}
            {isTyping && <span className="animate-pulse">|</span>}
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 font-light max-w-3xl mx-auto leading-relaxed">
            {personalInfo.title}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <button
              onClick={handleGetInTouch}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg flex items-center justify-center gap-3"
            >
              <Mail className="w-5 h-5" />
              Get In Touch
            </button>
            <button
              onClick={handleDownloadResume}
              className="px-8 py-4 bg-transparent border-2 border-gray-300 dark:border-gray-600 text-black dark:text-white hover:border-blue-600 dark:hover:border-blue-400 rounded-lg font-medium transition-all duration-200 hover:scale-105 flex items-center justify-center gap-3"
            >
              <Download className="w-5 h-5" />
              Download Resume
            </button>
          </div>

          {/* Social Media Icons */}
          <div className="flex justify-center space-x-8">
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-blue-100 dark:hover:bg-blue-900/20 transition-all duration-200 hover:scale-110 hover:-translate-y-1 group"
            >
              <Linkedin className="w-6 h-6 text-gray-600 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
            </a>
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200 hover:scale-110 hover:-translate-y-1 group"
            >
              <Github className="w-6 h-6 text-gray-600 dark:text-gray-300 group-hover:text-black dark:group-hover:text-white" />
            </a>
            <a
              href={personalInfo.social.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-orange-100 dark:hover:bg-orange-900/20 transition-all duration-200 hover:scale-110 hover:-translate-y-1 group"
            >
              <Code className="w-6 h-6 text-gray-600 dark:text-gray-300 group-hover:text-orange-600 dark:group-hover:text-orange-400" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;