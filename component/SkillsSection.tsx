import React from 'react';

const SkillsSection = () => {
  const technicalSkills = [
    { name: 'JavaScript', icon: '🟨', color: 'bg-yellow-500' },
    { name: 'React', icon: '⚛️', color: 'bg-blue-500' },
    { name: 'Next.js', icon: '▲', color: 'bg-gray-800' },
    { name: 'Node.js', icon: '🟢', color: 'bg-green-600' },
    { name: 'TypeScript', icon: '🔷', color: 'bg-blue-600' },
    { name: 'Tailwind', icon: '🎨', color: 'bg-teal-500' },
    { name: 'Framer', icon: '🎭', color: 'bg-purple-600' },
    { name: 'Figma', icon: '🎯', color: 'bg-red-500' },
    { name: 'AI Models', icon: '🤖', color: 'bg-indigo-600' },
    { name: 'MySQL', icon: '🗄️', color: 'bg-orange-600' },
    { name: 'MongoDB', icon: '🍃', color: 'bg-green-700' }
  ];

  const softSkills = [
    'Teamwork',
    'Communication', 
    'Critical Thinking',
    'Time Management',
    'Problem Solving',
    'Adaptability'
  ];

  const skillSet = [
    { category: 'Website Development', skills: ['Full Stack Applications', 'Responsive Design'] },
    { category: 'Website Design', skills: ['UI/UX Design', 'User Experience'] },
    { category: 'AI Integration', skills: ['Chatbots', 'Web AI Applications'] }
  ];

  const languages = [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Intermediate' },
    { name: 'French', level: 'Basic' }
  ];

  const interests = ['Web Technologies', 'AI & Machine Learning', 'Modern Design'];

  return (
    <div className="relative w-full max-w-7xl mx-auto p-8">
      {/* Main curved container */}
      <div className="relative bg-white rounded-2xl p-8 text-gray-800 shadow-2xl">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gray-100/50 rounded-full -translate-y-8 translate-x-8"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gray-100/50 rounded-full translate-y-4 -translate-x-4"></div>
        
        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          
          {/* Left Column */}
          <div className="space-y-8">
            
            {/* Education Section */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <h2 className="text-2xl font-bold text-gray-800">Education</h2>
                <span className="bg-blue-100 px-3 py-1 rounded-full text-sm text-blue-700 font-medium">2023 - 2025</span>
              </div>
              <div className="space-y-2">
                <p className="text-gray-700 text-sm font-medium">
                  OFPPT Institute – Full Stack Development
                </p>
                <p className="text-gray-600 text-xs">
                  + Self-studied UI/UX design concepts
                </p>
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <h2 className="text-2xl font-bold mb-6 text-gray-800">Technical Skills</h2>
              <div className="grid grid-cols-3 gap-3">
                {technicalSkills.map((skill, index) => (
                  <div 
                    key={index}
                    className={`${skill.color} w-full h-16 rounded-xl flex flex-col items-center justify-center text-white text-xs font-bold shadow-md transform hover:scale-105 transition-all duration-300 cursor-pointer hover:shadow-lg`}
                  >
                    <span className="text-lg mb-1">{skill.icon}</span>
                    <span className="text-center leading-tight">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interest */}
            <div>
              <h2 className="text-2xl font-bold mb-4 text-gray-800">Interests</h2>
              <div className="flex flex-wrap gap-3">
                {interests.map((interest, index) => (
                  <span key={index} className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            
            {/* Soft Skills */}
            <div>
              <h2 className="text-2xl font-bold mb-4 text-gray-800">Soft Skills</h2>
              <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                {softSkills.map((skill, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-700 text-sm font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Skill Set / What I Do */}
            <div>
              <h2 className="text-2xl font-bold mb-4 text-gray-800">What I Do</h2>
              <div className="space-y-4">
                {skillSet.map((category, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-500">
                    <div className="text-gray-800 font-semibold text-sm mb-2">{category.category}</div>
                    <div className="space-y-1">
                      {category.skills.map((skill, skillIndex) => (
                        <div key={skillIndex} className="text-gray-600 text-xs flex items-center space-x-2">
                          <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                          <span>{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Language */}
            <div>
              <h2 className="text-2xl font-bold mb-4 text-gray-800">Languages</h2>
              <div className="space-y-3">
                {languages.map((lang, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                    <span className="text-gray-700 text-sm font-medium">{lang.name}</span>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Expand icon in bottom right */}
        <div className="absolute bottom-6 right-6">
          <div className="bg-gray-100 backdrop-blur-sm w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-gray-200 transition-colors cursor-pointer shadow-md">
            <svg 
              className="w-5 h-5 text-gray-600" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
          </div>
        </div>
      </div>

      {/* Dark background extension */}
      <div className="absolute top-0 right-0 w-24 h-full bg-gray-800 -z-10 rounded-r-3xl"></div>
    </div>
  );
};

export default SkillsSection;