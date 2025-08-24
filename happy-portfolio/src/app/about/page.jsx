'use client';

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Header Section */}
      <div className="text-center mb-16 animate-fade-in">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-800 dark:text-white">
          About Me
        </h1>
        <div className="w-24 h-1 bg-blue-600 dark:bg-blue-400 mx-auto"></div>
      </div>

      {/* My Journey */}
      <section className="mb-16 max-w-3xl mx-auto animate-fade-in-up">
        <div className="flex items-center mb-6">
          <div className="h-10 w-1 bg-blue-600 dark:bg-blue-400 mr-4 rounded-full"></div>
          <h2 className="text-2xl font-semibold text-blue-600 dark:text-blue-400">
            My Journey
          </h2>
        </div>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl">
          <p className="text-gray-700 dark:text-gray-300 mb-5 leading-relaxed">
            I'm <span className="font-semibold text-blue-600 dark:text-blue-400">Happy Suthar</span>, a passionate 
            <span className="font-semibold"> Fullstack Developer</span> who completed my 
            <span className="font-semibold"> Bachelor's in Computer Engineering</span> with a CGPA of <span className="font-semibold text-green-600 dark:text-green-400">8.29</span>. 
            My journey began when I explored web development in college, and since then, I've been driven to build impactful applications.
          </p>
          <p className="text-gray-700 dark:text-gray-300 mb-5 leading-relaxed">
            I specialize in <span className="font-semibold">JavaScript technologies</span> with strong expertise in 
            <span className="text-blue-600 dark:text-blue-400 font-medium"> React, Next.js</span> for frontend and 
            <span className="text-blue-600 dark:text-blue-400 font-medium"> Node.js, Express, MySQL, MongoDB</span> for backend development. 
            I also have experience in designing responsive UIs with Tailwind CSS and working with REST APIs.
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            Beyond coding, I've been actively involved in <span className="font-semibold">technical events</span>, 
            volunteering at <span className="font-semibold">Adhishthan (College Fest)</span> and participating in 
            <span className="font-semibold"> CodeUnnati</span> coding programs. I love problem-solving, collaborating in teams, and 
            continuously learning new technologies.
          </p>
        </div>
      </section>

      {/* Education */}
      <section className="mb-16 max-w-3xl mx-auto animate-fade-in-up delay-100">
        <div className="flex items-center mb-6">
          <div className="h-10 w-1 bg-blue-600 dark:bg-blue-400 mr-4 rounded-full"></div>
          <h2 className="text-2xl font-semibold text-blue-600 dark:text-blue-400">
            Education
          </h2>
        </div>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl">
          <div className="flex items-start mb-4">
            <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l-9 5m9-5v6" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                Bachelor's in Computer Engineering
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Madhuben & Bhanubhai Patel Institute of Technology (2021–2025)
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                CGPA: <span className="font-semibold text-green-600 dark:text-green-400">8.29/10</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="mb-16 max-w-3xl mx-auto animate-fade-in-up delay-200">
        <div className="flex items-center mb-6">
          <div className="h-10 w-1 bg-blue-600 dark:bg-blue-400 mr-4 rounded-full"></div>
          <h2 className="text-2xl font-semibold text-blue-600 dark:text-blue-400">
            Experience
          </h2>
        </div>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl">
          <div className="flex items-start mb-4">
            <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                Fullstack Developer Intern at Hyperlink InfoSystem
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Jan 2025 – Jul 2025
              </p>
            </div>
          </div>
          <ul className="mt-5 space-y-3 text-gray-700 dark:text-gray-300 pl-2">
            <li className="flex items-start">
              <span className="text-green-500 mr-2 mt-1">•</span>
              <span>Built multiple training projects using React, Next.js, Node.js, and MySQL.</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2 mt-1">•</span>
              <span>Worked on frontend–backend integration and real-world assignments.</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2 mt-1">•</span>
              <span>Enhanced skills in scalable full-stack web development.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Projects */}
      <section className="max-w-3xl mx-auto animate-fade-in-up delay-300">
        <div className="flex items-center mb-6">
          <div className="h-10 w-1 bg-blue-600 dark:bg-blue-400 mr-4 rounded-full"></div>
          <h2 className="text-2xl font-semibold text-blue-600 dark:text-blue-400">
            Projects
          </h2>
        </div>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl">
          <div className="flex items-start mb-4">
            <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                My Projects
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Full-stack applications showcasing various technologies
              </p>
            </div>
          </div>
          <ul className="mt-5 space-y-4 text-gray-700 dark:text-gray-300 pl-2">
            <li className="flex items-start">
              <span className="text-blue-500 mr-2 mt-1">•</span>
              <div>
                <span className="font-semibold text-blue-600 dark:text-blue-400">Book-Store (MERN):</span> Virtual book store with user, book & order management.
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-2 mt-1">•</span>
              <div>
                <span className="font-semibold text-blue-600 dark:text-blue-400">CargoRide:</span> Backend with Node.js, Express.js, MySQL for real-time ride assignments.
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-2 mt-1">•</span>
              <div>
                <span className="font-semibold text-blue-600 dark:text-blue-400">Dream Home:</span> Full-stack property listing platform with admin panel.
              </div>
            </li>
          </ul>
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
        .delay-300 {
          animation-delay: 0.3s;
        }
      `}</style>
    </div>
  );
}