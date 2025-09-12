import React from 'react';
import { Heart, ArrowUp, Linkedin, Github, Code, Instagram } from 'lucide-react';
import { personalInfo } from '../data/mockData';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-light text-black dark:text-white mb-4">
              Amaan Ahmed
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed max-w-md">
              AI Automation Engineer & Full Stack Developer passionate about creating 
              intelligent solutions that drive innovation and efficiency.
            </p>
            <div className="flex space-x-4">
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/20 transition-all duration-200 hover:scale-110 group"
              >
                <Linkedin className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
              </a>
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200 hover:scale-110 group"
              >
                <Github className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-black dark:group-hover:text-white" />
              </a>
              <a
                href={personalInfo.social.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/20 transition-all duration-200 hover:scale-110 group"
              >
                <Code className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-orange-600 dark:group-hover:text-orange-400" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-medium text-black dark:text-white mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'About Me', id: 'about' },
                { label: 'Projects', id: 'projects' },
                { label: 'Skills', id: 'skills' },
                { label: 'Contact', id: 'contact' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media Projects */}
          <div>
            <h4 className="text-lg font-medium text-black dark:text-white mb-6">
              Social Projects
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={personalInfo.instagram.cskstory}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Instagram className="w-4 h-4 mr-2" />
                  The CSK Story
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.instagram.testcricket}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Instagram className="w-4 h-4 mr-2" />
                  Test Cricket Saga
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 dark:border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center text-gray-600 dark:text-gray-300 mb-4 md:mb-0">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 mx-2 fill-current" />
              <span>by Amaan Ahmed</span>
              <span className="mx-2">•</span>
              <span>© {currentYear}</span>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => window.location.href = `mailto:${personalInfo.email}?subject=I want to connect`}
                className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {personalInfo.email}
              </button>
              
              <button
                onClick={scrollToTop}
                className="p-2 bg-gray-100 dark:bg-gray-800 hover:bg-blue-100 dark:hover:bg-blue-900/20 rounded-lg transition-all duration-200 hover:scale-110 group"
                title="Back to top"
              >
                <ArrowUp className="w-4 h-4 text-gray-600 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;