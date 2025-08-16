import React from 'react';

const PortfolioSection: React.FC = () => {
  return (
    <section className="bg-[#0B0B0D] py-20 px-2 lg:px-14">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Block */}
          <div className="space-y-6">
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-semibold leading-tight">
              <span className="text-[#F5F5F5]">I create </span>
              <span className="text-[#E74C3C]">unconventional</span>
              <span className="text-[#F5F5F5]"> yet functional & visually pleasing interfaces for the mobile and web.</span>
            </h2>
          </div>

          {/* Right Image Stack */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm">
              
              {/* First Image Card */}
              <div className="absolute top-0 left-4 w-64 h-80 rounded-2xl shadow-2xl transform rotate-[-8deg] hover:scale-105 hover:z-[100] hover:rotate-0 transition-all duration-500 ease-in-out overflow-hidden cursor-pointer">
                <img 
                  src="/img11.jpg" 
                  alt="Portfolio project 1"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>

              {/* Second Image Card */}
              <div className="absolute top-8 right-0 w-64 h-80 rounded-2xl shadow-2xl transform rotate-[4deg] hover:scale-105 hover:z-[100] hover:rotate-0 transition-all duration-500 ease-in-out overflow-hidden cursor-pointer">
                <img 
                  src="/img13.jpg" 
                  alt="Portfolio project 2"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>

              {/* Third Image Card */}
              <div className="relative top-16 left-0 w-64 h-80 rounded-2xl shadow-2xl transform rotate-[12deg] hover:scale-105 hover:z-[100] hover:rotate-0 transition-all duration-500 ease-in-out overflow-hidden cursor-pointer">
                <img 
                  src="/img12.jpg" 
                  alt="Portfolio project 3"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
              
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;