'use client';

import ProjectCard from '@/components/ProjectCard';

const projects = [
  {
    id: 1,
    title: "Book-Store",
    description:
      "A full-stack virtual book store using the MERN stack. Includes book listings, user accounts, and order management, styled with Tailwind CSS.",
    tags: ["MongoDB", "Express.js", "React", "Node.js", "Tailwind CSS"],
    link: "https://github.com/happysuthar/Book-app",
  },
  {
    id: 2,
    title: "CargoRide",
    description:
      "Backend system for a ride-hailing and package delivery platform. Built with Node.js and MySQL, providing REST APIs for users and drivers with real-time ride assignment.",
    tags: ["Node.js", "Express.js", "MySQL", "REST API"],
    link: "https://github.com/happysuthar/CargoRide",
  },
  {
    id: 3,
    title: "Dream Home",
    description:
      "Full-stack property listing platform built with Next.js and Node.js. Features user-facing pages, backend APIs, and an admin panel for managing properties, users, and listings.",
    tags: ["Next.js", "Node.js", "Express.js", "MySQL"],
    link: "https://github.com/happysuthar/Dream-Home",
  },
  {
    id: 4,
    title: "DriveX",
    description:
      "A car rental application built with React.js. Includes features like browsing cars, filtering, and booking. Utilizes modern React practices and state management.",
    tags: ["React", "JavaScript", "CSS"],
    link: "https://github.com/happysuthar/DriveX",
  },
  {
    id: 5,
    title: "Face Recognition Attendance System",
    description:
      "An attendance system that uses face recognition to mark attendance. Built with Python, OpenCV, and face recognition libraries.",
    tags: ["Python", "OpenCV", "Face Recognition"],
    link: "https://github.com/happysuthar/face-recognition-attendance-system",
  },
  {
    id: 6,
    title: "Guess the Number",
    description:
      "A fun number guessing game built with HTML, CSS, and JavaScript. The game generates a random number and the player has to guess it.",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/happysuthar/GUESS-THE-NUMBER",
  },
  {
    id: 7,
    title: "Tic Tac Toe",
    description:
      "A classic Tic Tac Toe game developed in C#. Features a clean console interface and includes game logic for two players.",
    tags: ["C#"],
    link: "https://github.com/happysuthar/tic-tac-toe",
  },
  {
    id: 8,
    title: "To-Do List",
    description:
      "A console-based to-do list application in C#. Allows users to add, remove, and view tasks in a simple and efficient way.",
    tags: ["C#"],
    link: "https://github.com/happysuthar/To-Do-list",
  },
];

export default function Projects() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Header */}
      <div className="text-center mb-16 animate-fade-in">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-800 dark:text-white">
          My Projects
        </h1>
        <div className="w-24 h-1 bg-blue-600 dark:bg-blue-400 mx-auto"></div>
        <p className="text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto">
          Here are some of my recent projects that showcase my skills in various technologies and domains.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div 
            key={project.id} 
            className="animate-fade-in-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>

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
      `}</style>
    </div>
  );
}