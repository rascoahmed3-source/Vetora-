import React from 'react';

interface SpinnerProps {
    task: string;
    progress: number;
    total: number;
}

export const Spinner: React.FC<SpinnerProps> = ({ task, progress, total }) => {
    const percentage = total > 0 ? Math.round((progress / total) * 100) : 0;

    return (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-80 backdrop-blur-sm flex flex-col items-center justify-center z-50">
            <div className="w-full max-w-md p-8 bg-gray-800/50 border border-gray-700 rounded-2xl shadow-2xl text-center">
                <div className="relative w-24 h-24 mx-auto mb-6">
                    <svg className="absolute top-0 left-0 w-full h-full animate-spin" style={{ animationDuration: '1.5s' }} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="50" cy="50" r="45" stroke="url(#gradient)" strokeWidth="8" fill="none" strokeLinecap="round" />
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#4f46e5" />
                                <stop offset="100%" stopColor="#3b82f6" />
                            </linearGradient>
                        </defs>
                    </svg>
                     <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-indigo-300">
                        {percentage}%
                    </div>
                </div>

                <h3 className="text-xl font-semibold text-white mb-2">Generating Your Images...</h3>
                <p className="text-gray-300 mb-4">{`Step ${progress} of ${total}`}</p>
                <div className="h-6 bg-gray-700 rounded-full text-center text-xs text-white flex items-center justify-center overflow-hidden">
                    <p className="z-10 truncate px-2">{task}</p>
                </div>
            </div>
        </div>
    );
};
