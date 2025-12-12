
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "AI-Powered Multi-Disease Prediction System",
      description: "A comprehensive health prediction system using machine learning and deep learning techniques to predict 7 different diseases.",
      techStack: ["Flask", "CNN", "VGG16", "SVM", "Python", "scikit-learn"],
      features: ["Real-time health prediction", "Multiple disease detection", "User-friendly interface"],
      image: "🏥",
      liveLink: "https://github.com/Janaki35/Multi_Disease_prediction",
      githubLink: "https://github.com/Janaki35/Multi_Disease_prediction"
    },
    {
      title: "Email Spam Classifier",
      description: "An intelligent email classification system using logistic regression with an intuitive user interface for real-time spam detection.",
      techStack: ["Python", "Logistic Regression", "scikit-learn", "Flask", "HTML/CSS"],
      features: ["Real-time classification", "High accuracy", "User-friendly UI"],
      image: "📧",
      liveLink: "https://github.com/Janaki35/Email-spam-classifier",
      githubLink: "https://github.com/Janaki35/Email-spam-classifier"
    },
    {
      title: "Weather App",
      description: "A responsive weather application providing real-time weather updates with an elegant and intuitive user interface.",
      techStack: ["HTML", "CSS", "JavaScript", "Weather API", "Responsive Design"],
      features: ["Real-time updates", "Responsive design", "Location-based weather"],
      image: "🌤️",
      liveLink: "https://janaki35.github.io/Weatherapp/",
      githubLink: "https://github.com/Janaki35/Weatherapp"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Here are some of my notable projects that showcase my skills and expertise
          </p>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className="group transform hover:scale-105 transition-all duration-300 hover:shadow-2xl border-0 bg-white dark:bg-gray-800 overflow-hidden"
            >
              <CardContent className="p-0">
                {/* Project Image/Icon */}
                <div className="h-48 bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center">
                  <span className="text-6xl">{project.image}</span>
                </div>

                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Key Features:</h4>
                    <ul className="space-y-1">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-md font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                      onClick={() => window.open(project.liveLink, '_blank')}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live Demo
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-gray-300 dark:border-gray-600"
                      onClick={() => window.open(project.githubLink, '_blank')}
                    >
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
