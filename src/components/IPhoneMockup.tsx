import React from 'react';
import { motion } from 'motion/react';

interface IPhoneMockupProps {
  children?: React.ReactNode;
  className?: string;
}

export const IPhoneMockup: React.FC<IPhoneMockupProps> = ({ children, className = "" }) => {
  return (
    <div className={`relative ${className}`}>
      {/* iPhone Frame */}
      <div className="relative mx-auto" style={{ width: '280px', height: '570px' }}>
        {/* Outer Frame */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 rounded-[50px] shadow-2xl">
          {/* Inner Frame/Bezel */}
          <div className="absolute inset-2 bg-black rounded-[42px]">
            {/* Screen Area */}
            <div className="absolute inset-3 bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500 rounded-[36px] overflow-hidden">
              
              {/* iPhone Screen Content - iOS Home Screen */}
              <div className="relative w-full h-full bg-gradient-to-br from-blue-400 via-purple-500 to-pink-400">
                
                {/* Status Bar */}
                <div className="absolute top-0 left-0 right-0 h-8 flex items-center justify-between px-6 text-white text-xs z-10">
                  <div className="flex items-center space-x-1">
                    <span>9:41</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="flex space-x-1">
                      <div className="w-4 h-2 bg-white rounded-sm opacity-60"></div>
                      <div className="w-4 h-2 bg-white rounded-sm opacity-80"></div>
                      <div className="w-4 h-2 bg-white rounded-sm"></div>
                    </div>
                    <div className="w-6 h-3 border border-white rounded-sm">
                      <div className="w-4 h-1.5 bg-white rounded-sm mt-0.5 ml-0.5"></div>
                    </div>
                  </div>
                </div>

                {/* App Grid */}
                <div className="absolute top-12 left-0 right-0 bottom-12 p-6">
                  <div className="grid grid-cols-4 gap-4 h-full">
                    {/* App Icons */}
                    {Array.from({ length: 20 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="relative"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: i * 0.05, duration: 0.3 }}
                      >
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-lg">
                          {i === 0 && (
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                              <div className="w-4 h-4 bg-white rounded-sm"></div>
                            </div>
                          )}
                          {i === 1 && (
                            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
                              <div className="w-4 h-1 bg-white rounded-full"></div>
                            </div>
                          )}
                          {i === 2 && (
                            <div className="w-8 h-8 bg-gradient-to-br from-red-400 to-red-600 rounded-lg flex items-center justify-center">
                              <div className="w-4 h-4 bg-white rounded-full"></div>
                            </div>
                          )}
                          {i === 3 && (
                            <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center">
                              <div className="w-3 h-3 bg-white rounded-full"></div>
                            </div>
                          )}
                          {i === 4 && (
                            <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center">
                              <div className="w-4 h-4 bg-white rounded"></div>
                            </div>
                          )}
                          {i === 5 && (
                            <div className="w-8 h-8 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-lg flex items-center justify-center">
                              <div className="w-4 h-2 bg-white rounded-full"></div>
                            </div>
                          )}
                          {i === 6 && (
                            <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-pink-600 rounded-lg flex items-center justify-center">
                              <div className="w-3 h-4 bg-white rounded-sm"></div>
                            </div>
                          )}
                          {i === 7 && (
                            <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
                              <div className="w-4 h-3 bg-white rounded"></div>
                            </div>
                          )}
                          {i >= 8 && (
                            <div className="w-8 h-8 bg-gradient-to-br from-gray-400 to-gray-600 rounded-lg flex items-center justify-center">
                              <div className="w-3 h-3 bg-white/80 rounded-sm"></div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Dock */}
                <div className="absolute bottom-6 left-6 right-6 h-16">
                  <div className="flex items-center justify-center h-full bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 px-4">
                    <div className="flex space-x-6">
                      {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                          <div className="w-6 h-6 bg-white/90 rounded-lg"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Home Indicator */}
                <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white/60 rounded-full"></div>
              </div>

              {/* Children Content (Notifications) */}
              <div className="absolute inset-0">
                {children}
              </div>
            </div>
          </div>

          {/* Side Buttons */}
          <div className="absolute left-0 top-20 w-1 h-8 bg-gray-600 rounded-r-full"></div>
          <div className="absolute left-0 top-32 w-1 h-12 bg-gray-600 rounded-r-full"></div>
          <div className="absolute left-0 top-48 w-1 h-12 bg-gray-600 rounded-r-full"></div>
          <div className="absolute right-0 top-28 w-1 h-16 bg-gray-600 rounded-l-full"></div>
        </div>
      </div>
    </div>
  );
};