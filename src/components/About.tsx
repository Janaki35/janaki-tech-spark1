
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, GraduationCap, Award, Download } from 'lucide-react';

const About = () => {
  const education = [
    {
      degree: "B.Tech., CSE",
      period: "2022–2026",
      institution: "GMR Institute of Technology",
      grade: "CGPA: 9.4",
      icon: <GraduationCap className="h-6 w-6" />
    },
    {
      degree: "Intermediate",
      period: "2020–2022",
      institution: "Gayathri Junior College",
      grade: "96%",
      icon: <Award className="h-6 w-6" />
    },
    {
      degree: "SSC",
      period: "2019–2020",
      institution: "Kasturba Gandhi Balika Vidyalayam",
      grade: "98%",
      icon: <Award className="h-6 w-6" />
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              I'm Janaki Chiyyari, a tech enthusiast passionate about building innovative solutions. 
              With a strong background in Computer Science, I aim to bridge creativity and technology 
              to develop impactful applications.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              My journey in technology is driven by curiosity and a desire to solve real-world problems. 
              I specialize in web development and machine learning, constantly exploring new technologies 
              and methodologies to create meaningful digital experiences.
            </p>
            <Button 
              className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white px-6 py-3 rounded-full"
              onClick={() => window.open('https://drive.google.com/file/d/1EMPffTZCm0vwMWJ5f74K6CrsrGizDADc/view?usp=sharing', '_blank')}
            >
              <Download className="h-5 w-5 mr-2" />
              Download Resume
            </Button>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-8">Education Timeline</h3>
            <div className="space-y-6">
              {education.map((item, index) => (
                <Card key={index} className="transform hover:scale-105 transition-all duration-200 border-l-4 border-blue-600">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="text-blue-600 dark:text-blue-400 mt-1">
                        {item.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {item.degree}
                          </h4>
                          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                            <Calendar className="h-4 w-4 mr-1" />
                            {item.period}
                          </div>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300 mb-1">
                          {item.institution}
                        </p>
                        <p className="text-blue-600 dark:text-blue-400 font-semibold">
                          {item.grade}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
