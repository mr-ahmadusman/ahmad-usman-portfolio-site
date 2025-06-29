
import React from 'react';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Education
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">RIU</span>
                </div>
              </div>
              
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                  Bachelor of Science in Computer Science
                </h3>
                <h4 className="text-lg text-blue-600 dark:text-blue-400 font-semibold mb-3">
                  Riphah International University
                </h4>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Currently pursuing my degree with a focus on software development, 
                  web technologies, and computer science fundamentals. Maintaining 
                  excellent academic performance while actively participating in 
                  coding competitions and tech events.
                </p>
                
                <div className="flex items-center gap-4">
                  <span className="px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
                    In Progress
                  </span>
                  <span className="text-gray-500 dark:text-gray-400 text-sm">
                    Expected Graduation: 2025
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Academic Achievements */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">3.8+</div>
              <div className="text-gray-600 dark:text-gray-300 text-sm">GPA</div>
            </div>
            <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">15+</div>
              <div className="text-gray-600 dark:text-gray-300 text-sm">Projects Completed</div>
            </div>
            <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">5+</div>
              <div className="text-gray-600 dark:text-gray-300 text-sm">Tech Stack Languages</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
