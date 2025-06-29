
import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              I'm a motivated Computer Science student with strong technical and communication skills. 
              My goal is to become a professional full-stack developer and contribute to the tech industry.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Currently exploring advanced concepts in web development, I'm passionate about creating 
              innovative solutions that make a difference. I enjoy working with modern technologies 
              and am always eager to learn new skills.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg hover:shadow-lg transition-shadow">
                <h4 className="font-semibold text-blue-600 dark:text-blue-400 mb-2">Frontend</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">HTML, CSS, JavaScript, React</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg hover:shadow-lg transition-shadow">
                <h4 className="font-semibold text-purple-600 dark:text-purple-400 mb-2">Backend</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">PHP, Laravel, MySQL</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="w-full h-96 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl flex items-center justify-center">
              <div className="text-8xl font-bold text-gray-300 dark:text-gray-600">AU</div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full opacity-20"></div>
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full opacity-20"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
