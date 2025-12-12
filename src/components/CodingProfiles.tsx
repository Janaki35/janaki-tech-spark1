
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink, Code, Trophy, Award } from 'lucide-react';

const CodingProfiles = () => {
  const codingPlatforms = [
    {
      name: "LeetCode",
      url: "https://leetcode.com/u/janaki_janu35/",
      icon: <Code className="h-6 w-6" />,
      color: "from-orange-500 to-yellow-500"
    },
    {
      name: "HackerRank",
      url: "https://www.hackerrank.com/profile/janikichiyyari",
      icon: <Trophy className="h-6 w-6" />,
      color: "from-green-500 to-emerald-500"
    },
    {
      name: "CodeChef",
      url: "https://www.codechef.com/users/janu_25",
      icon: <Award className="h-6 w-6" />,
      color: "from-purple-500 to-violet-500"
    }
  ];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Coding Profiles
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Check out my coding journey and problem-solving skills across different platforms
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
          {codingPlatforms.map((platform, index) => (
            <Card 
              key={index}
              className="group cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-xl border-0 bg-white dark:bg-gray-700 w-64"
            >
              <CardContent className="p-6">
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4"
                >
                  <div className={`p-3 rounded-full bg-gradient-to-r ${platform.color} text-white group-hover:scale-110 transition-transform duration-200`}>
                    {platform.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                      {platform.name}
                    </h3>
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 group-hover:text-blue-500 dark:group-hover:text-blue-300 transition-colors duration-200">
                      <span>View Profile</span>
                      <ExternalLink className="h-4 w-4 ml-1" />
                    </div>
                  </div>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
