'use client';
import Link from 'next/link';
import Image from 'next/image';
import { FiGithub, FiLinkedin, FiMail, FiArrowRight } from 'react-icons/fi';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16">
      <section className="flex flex-col lg:flex-row items-center justify-between gap-16 mb-28">
        <div className="lg:w-1/2 text-center lg:text-left animate-fade-in">
          <div className="mb-2">
            <span className="text-blue-600 dark:text-blue-400 font-medium">Hello, I'm</span>
          </div>
          <h1 className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl text-gray-800 dark:text-white">
            Happy <span className="text-blue-600 dark:text-blue-400">Suthar</span>
          </h1>
          <h2 className="mb-8 text-2xl text-gray-600 dark:text-gray-300 md:text-3xl">
            Fullstack Developer
          </h2>
          <p className="mb-12 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            I build exceptional digital experiences with modern technologies. 
            Currently focused on React, Next.js, Node.js, MySQL and MongoDB.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link
              href="/projects"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
            >
              View My Work <FiArrowRight className="text-lg" />
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 border border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-400 dark:hover:text-gray-900 font-medium rounded-lg transition-all duration-300"
            >
              Contact Me
            </Link>
          </div>
        </div>

        <div className="lg:w-1/2 flex justify-center animate-fade-in-up">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-blue-500 dark:border-blue-400 shadow-2xl transition-all duration-500 hover:shadow-blue-500/20 hover:scale-105">
            <div className="absolute inset-0  from-blue-500 to-purple-500 opacity-20 z-10"></div>
            <Image
              src="/profile.jpg"
              alt="Happy Suthar"
              width={400}
              height={400}
              className=" hover:grayscale-0 transition-all duration-700 object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Skills  */}
      <section className="max-w-5xl mx-auto mb-28 animate-fade-in-up delay-100">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white">My Skills</h3>
          <div className="w-16 h-1 bg-blue-600 dark:bg-blue-400 mx-auto"></div>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {[
            'HTML','CSS','JavaScript', 'React.js', 'Next.js', 
            'Node.js', 'Express.js', 'MongoDB', 'MySQL',
            'Tailwind CSS', 'C','C++','Git'
          ].map((skill) => (
            <span 
              key={skill} 
              className="px-4 py-2 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-full shadow-md transition-all duration-300 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-400 dark:hover:text-gray-900"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Links */}
      <section className="text-center animate-fade-in-up delay-200">
        <h3 className="text-xl font-semibold mb-6 text-gray-800 dark:text-white">Connect With Me</h3>
        <div className="flex justify-center gap-6">
          <a 
            href="https://github.com/happysuthar" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-md transition-all duration-300 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-400 dark:hover:text-gray-900"
          >
            <FiGithub className="h-6 w-6" />
          </a>
          <a 
            href="https://linkedin.com/in/happy-suthar-b3a732259" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-md transition-all duration-300 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-400 dark:hover:text-gray-900"
          >
            <FiLinkedin className="h-6 w-6" />
          </a>
          <a 
            href="mailto:happysuthar365@gmail.com"
            className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-md transition-all duration-300 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-400 dark:hover:text-gray-900"
          >
            <FiMail className="h-6 w-6" />
          </a>
        </div>
      </section>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
        .animate-fade-in-up {
          opacity: 0;
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .delay-100 {
          animation-delay: 0.1s;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
      `}</style>
    </div>
  );
}