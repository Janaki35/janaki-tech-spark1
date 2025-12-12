
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Brain, Database, Code } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Code className="h-12 w-12" />,
      title: "Web Development",
      description: "Custom web applications using HTML, CSS, JavaScript, and Flask. Creating responsive, user-friendly interfaces with modern design principles.",
      features: ["Responsive Design", "Modern UI/UX", "Performance Optimization", "Cross-browser Compatibility"]
    },
    {
      icon: <Brain className="h-12 w-12" />,
      title: "Machine Learning",
      description: "ML/DL models for predictive analytics and intelligent systems. Developing AI-powered applications that solve real-world problems.",
      features: ["Predictive Analytics", "Deep Learning Models", "Data Processing", "AI Integration"]
    },
    {
      icon: <Database className="h-12 w-12" />,
      title: "Data Analysis",
      description: "Comprehensive data analysis and visualization using Python libraries like Pandas, NumPy, and Matplotlib for actionable insights.",
      features: ["Data Visualization", "Statistical Analysis", "Pattern Recognition", "Reporting"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Services
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            I offer comprehensive technology solutions to help bring your ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group transform hover:scale-105 transition-all duration-300 hover:shadow-2xl border-0 bg-white dark:bg-gray-900"
            >
              <CardContent className="p-8">
                <div className="text-blue-600 dark:text-blue-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li 
                      key={featureIndex}
                      className="flex items-center text-sm text-gray-500 dark:text-gray-400"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
