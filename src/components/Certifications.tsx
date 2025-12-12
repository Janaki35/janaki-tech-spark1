
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Award } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: "ServiceNow Certified System Administrator (CSA)",
      platform: "ServiceNow",
      certificateUrl: "https://drive.google.com/file/d/1FWhVkOirAHiLKy_a6q6LWorXlrZ5LY5F/view?usp=sharing",
      icon: "🔧"
    },
    {
      title: "ServiceNow Certified Application Developer (CAD)",
      platform: "ServiceNow",
      certificateUrl: "https://drive.google.com/file/d/1CeSm7XXHQj4MlqMzZ0s2iz36yHXDtkpo/view?usp=sharing",
      icon: "👨‍💻"
    },
    {
      title: "Data Analytics and Basics for Everyone",
      platform: "edX",
      certificateUrl: "https://drive.google.com/file/d/1Lvhgdqfi4_Ui_rx7wXE1K9QEAUYD1pDZ/view?usp=sharing",
      icon: "📊"
    },
    {
      title: "Data Structures and Algorithms Using Java",
      platform: "NPTEL",
      certificateUrl: "https://drive.google.com/file/d/1wHavtNfEKVeIeD4oimuz_yWw4Py5G7HL/view?usp=sharing",
      icon: "⚡"
    },
    {
      title: "SQL (Basic) Certification",
      platform: "HackerRank",
      certificateUrl: "https://drive.google.com/file/d/1PbthXaLh8heWGDqLwTdGOEmAfnMZMmY0/view?usp=sharing",
      icon: "🗄️"
    }
  ];

  return (
    <section id="certifications" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Certifications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Professional certifications and achievements that validate my technical expertise
          </p>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {certifications.map((cert, index) => (
            <Card 
              key={index} 
              className="group transform hover:scale-105 transition-all duration-300 hover:shadow-2xl border-0 bg-white dark:bg-gray-800 overflow-hidden"
            >
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">{cert.icon}</span>
                  </div>
                  <Award className="h-8 w-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
                </div>

                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 leading-tight">
                    {cert.title}
                  </h3>
                  
                  <p className="text-blue-600 dark:text-blue-400 font-medium mb-4">
                    {cert.platform}
                  </p>

                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-200"
                    onClick={() => window.open(cert.certificateUrl, '_blank')}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Certificate
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
