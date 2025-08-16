"use client";
import React, { useState } from 'react';
import SkillsSection from '@/component/SkillsSection';

interface ProjectItem {
  id: number;
  title: string;
  description: string;
  category: 'All' | 'Mobile' | 'Laptop';
  image: string;
  projectUrl: string;
  githubUrl?: string;
}

const RecentWorksSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Mobile' | 'Laptop'>('All');

  const projects: ProjectItem[] = [
   {
      id: 1,
      title: 'Travel app website',
      description: 'Interactive travel planning application with destination discovery and trip management features',
      category: 'Laptop',
      image: '/travel.png',
      projectUrl: 'https://travel-map-phi.vercel.app',
      githubUrl: 'https://github.com/yourusername/travel-app'
    },
    {
      id: 2,
      title: 'Spa website',
      description: 'Elegant spa and wellness website with booking system and service showcase',
      category: 'Laptop',
      image: '/spa.png',
      projectUrl: 'https://spa-wesite-preview.vercel.app',
      githubUrl: 'https://github.com/yourusername/trading-platform'
    },
    {
      id: 3,
      title: 'reaturent mobile version',
      description: 'Mobile-optimized restaurant app with menu browsing and online ordering system',
      category: 'Mobile',
      image: '/img13.jpg',
      projectUrl: 'https://demo-resturent.vercel.app',
      githubUrl: 'https://github.com/yourusername/banking-app'
    },
    {
      id: 4,
      title: 'Restaurant website',
      description: 'Modern restaurant website with menu display, reservation system and gallery showcase',
      category: 'Laptop',
      image: '/img12.jpg',
      projectUrl: 'https://demo-resturent.vercel.app',
      githubUrl: 'https://github.com/yourusername/restaurant-site'
    }
  ];

  const filters: ('All' | 'Mobile' | 'Laptop')[] = ['All', 'Mobile', 'Laptop'];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const handleViewProject = (url: string) => {
    window.open(url, '_blank', 'noopener noreferrer');
  };

  return (
    <section className="bg-gradient-to-b from-black to-purple-900 py-20 px-6 lg:px-12 min-h-screen">
      <div className="max-w-6xl mx-auto mb-16">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-8">
            <span className="text-white">My </span>
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Recent Works
            </span>
          </h2>
        </div>

        {/* Filter Navigation */}
        <div className="flex justify-center mb-16">
          <div className="flex space-x-4 bg-gray-900/50 p-2 rounded-full backdrop-blur-sm">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg transform scale-105'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group bg-[#111111] rounded-2xl p-6 shadow-2xl hover:scale-105 transition-all duration-300 ease-in-out hover:shadow-purple-500/20"
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden rounded-xl mb-6 bg-gray-800 cursor-pointer" 
                   onClick={() => handleViewProject(project.projectUrl)}>
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  onError={(e) => {
                    // Fallback if image doesn't load
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const fallback = target.nextElementSibling as HTMLElement;
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
                
                {/* Fallback placeholder */}
                <div className="hidden aspect-video w-full bg-gradient-to-br from-purple-600/20 to-blue-600/20 items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-gray-500 text-sm">Project Preview</p>
                  </div>
                </div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-white text-center">
                    <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    <p className="text-sm font-medium">View Project</p>
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                {/* Category Badge and Action Buttons */}
                <div className="flex items-center justify-between">
                  <span className="inline-block px-3 py-1 text-xs font-medium bg-purple-500/20 text-purple-300 rounded-full">
                    {project.category}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => handleViewProject(project.projectUrl)}
                    className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    View Live
                  </button>
                  
                  {project.githubUrl && (
                    <button
                      onClick={() => handleViewProject(project.githubUrl!)}
                      className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg text-sm font-medium hover:border-purple-500 hover:text-purple-300 transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                      Code
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-white mb-2">No projects found</h3>
            <p className="text-gray-400">Try selecting a different filter</p>
          </div>
        )}

      </div>
       {/* Path and skills */}
      <SkillsSection />
    </section>
  );
};

export default RecentWorksSection;