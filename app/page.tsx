import { Mail, Github, Linkedin } from 'lucide-react';
import PortfolioSection from '@/component/PortfolioSection';
import RecentWorksSection from '@/component/RecentWorksSection';

export default function Home() {
  return (
     <div className="min-h-screen bg-black">
       {/* Main Hero Section */}
      <div className="flex min-h-screen">
        {/* Left Side - Light Background */}
        <div className="w-full lg:w-1/2 bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col justify-center px-8 lg:px-16 relative overflow-hidden">
          {/* Logo */}
          <div className="absolute top-8 left-8">
            <div className="w-12 h-12 bg-gradient-to-r from-gray-900 to-gray-700 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200">
              <span className="text-white font-bold text-xl">OA</span>
            </div>
          </div>

          {/* Background decorative gradient */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-100/30 to-purple-100/30 rounded-full blur-3xl -translate-y-48 translate-x-48"></div>

          {/* Main Content */}
          <div className="space-y-6 relative z-10">
            <p className="text-lg text-gray-600 font-medium">
              Hi, I am
            </p>
            
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-blue-900 bg-clip-text text-transparent">
                Ouai Akkad
              </span>
              <div className="h-1 bg-gradient-to-r from-blue-500 to-purple-600 mt-2 rounded-full"></div>
            </h1>
            
            <p className="text-xl text-gray-500 font-medium">
              Full Stack Developer / UI Designer
            </p>

            {/* Social Icons */}
            <div className="flex space-x-4 pt-8">
              {[
                { Icon: Mail, color: 'hover:bg-red-50 hover:text-red-600', link: 'mailto:ouai@example.com' },
                { Icon: Github, color: 'hover:bg-gray-50 hover:text-gray-900', link: 'https://github.com/ouaiakkad' },
                { Icon: Linkedin, color: 'hover:bg-blue-50 hover:text-blue-600', link: 'https://linkedin.com/in/ouaiakkad' }
              ].map(({ Icon, color, link }, index) => (
                <a
                  key={index}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center transition-all duration-300 cursor-pointer ${color} hover:shadow-lg hover:-translate-y-1 hover:scale-110`}
                >
                  <Icon className="w-5 h-5 text-gray-700" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Image + Navigation */}
        <div className="hidden lg:flex w-1/2 bg-gradient-to-bl from-white to-gray-50 relative items-center justify-center overflow-hidden">
          {/* Navigation */}
          <nav className="absolute top-8 right-8 flex items-center space-x-6 z-20">
            {['About me', 'Skills', 'Portfolio'].map((item, index) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '')}`}
                className="text-gray-700 hover:text-gray-900 transition-colors font-medium hover:scale-105 transition-transform"
              >
                {item}
              </a>
            ))}
            <button className="bg-gradient-to-r from-gray-900 to-gray-700 text-white px-6 py-3 rounded-full font-medium hover:from-blue-600 hover:to-purple-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 hover:-translate-y-0.5">
              CONTACT ME
            </button>
          </nav>

          {/* Personal Image */}
          <div className="relative z-10 ">
            <div className="relative">
              <img 
                src="/img.png" 
                alt="Ouai Akkad" 
                className="w-auto h-[650px] object-cover"
              />
              {/* Image overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent rounded-3xl"></div>
            </div>
          </div>

          {/* Static Coding/Design Icons */}
          
          {/* Code Brackets */}
          <div className="absolute top-32 left-12 text-4xl text-blue-500/30 font-mono">
            {'</>'}
          </div>

         
          {/* Terminal Icon */}
          <div className="absolute top-64 right-12 w-12 h-12 text-gray-400/40">
            <svg fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4V8h16v10zm-10-1h6v-2h-6v2zM6.5 10.5l1.5 1.5-1.5 1.5L8 15l3-3-3-3-1.5 1.5z"/>
            </svg>
          </div>

          {/* Database Icon */}
          <div className="absolute bottom-32 left-16 w-10 h-10 text-green-500/30">
            <svg fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 3C7.58 3 4 4.79 4 7s3.58 4 8 4 8-1.79 8-4-3.58-4-8-4M4 9v3c0 2.21 3.58 4 8 4s8-1.79 8-4V9c0 2.21-3.58 4-8 4s-8-1.79-8-4m0 5v3c0 2.21 3.58 4 8 4s8-1.79 8-4v-3c0 2.21-3.58 4-8 4s-8-1.79-8-4z"/>
            </svg>
          </div>

          {/* Figma Logo */}
          {/* <div className="absolute top-48 left-8 w-8 h-8 text-purple-500/30">
            <svg fill="currentColor" viewBox="0 0 24 24">
              <path d="M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0z"/>
              <path d="M8.5 8.5A3.5 3.5 0 0 1 12 5h3.5a3.5 3.5 0 1 1 0 7H12a3.5 3.5 0 0 1-3.5-3.5z"/>
              <path d="M8.5 15.5A3.5 3.5 0 0 1 12 12v3.5a3.5 3.5 0 1 1-3.5-3.5z"/>
              <path d="M8.5 19A3.5 3.5 0 0 1 12 15.5V19a3.5 3.5 0 1 1-3.5 0z"/>
            </svg>
          </div> */}

          {/* Paintbrush */}
          <div className="absolute bottom-48 right-12 w-8 h-8 text-pink-400/30">
            <svg fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.71 4.04C21.1 3.65 21.1 3 20.71 2.63L18.37.29C18 -.1 17.35-.1 16.96.29L15.12 2.12L18.87 5.87M3 17.25V21H6.75L17.81 9.93L14.06 6.18L3 17.25Z"/>
            </svg>
          </div>


          {/* Background gradient circles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-100/20 to-purple-100/20 rounded-full blur-3xl translate-x-32 -translate-y-32"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-pink-100/20 to-yellow-100/20 rounded-full blur-3xl -translate-x-32 translate-y-32"></div>
        </div>
      </div>
      <PortfolioSection />
      <RecentWorksSection />
    </div>
  );
}