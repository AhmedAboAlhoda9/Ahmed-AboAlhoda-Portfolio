import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
function FadeInSection({
  children,
  delay = 0



}: {children: React.ReactNode;delay?: number;}) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-100px'
  });
  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        y: 50
      }}
      animate={
      isInView ?
      {
        opacity: 1,
        y: 0
      } :
      {
        opacity: 0,
        y: 50
      }
      }
      transition={{
        duration: 0.6,
        delay
      }}>
      
      {children}
    </motion.div>);

}
export function Education() {
  const { education } = portfolioData;
  return (
    <div className="w-full bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8
            }}
            className="text-center">
            
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Education
            </h1>
            <p className="text-lg text-gray-600">
              Academic background and professional certifications in data
              science and analytics.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Degrees */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {education.degrees.map((edu, index) =>
            <FadeInSection key={index} delay={index * 0.2}>
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200 hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center">
                      <GraduationCap className="text-primary-600" size={28} />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900">
                            {edu.degree}
                          </h3>
                          <p className="text-lg text-primary-600 font-semibold">
                            {edu.field}
                          </p>
                        </div>
                        <span className="text-sm text-gray-500 mt-2 md:mt-0">
                          {edu.duration}
                        </span>
                      </div>
                      <p className="text-gray-700 font-medium mb-2">
                        {edu.institution}
                      </p>
                      <p className="text-gray-600 mb-3">{edu.description}</p>
                      <div className="inline-block px-3 py-1 bg-primary-50 text-primary-700 text-sm font-medium rounded-full">
                        GPA: {edu.gpa}
                      </div>
                    </div>
                  </div>
                </div>
              </FadeInSection>
            )}
          </div>
        </div>
      </section>

      {/* Certifications */}
      {/* <FadeInSection>
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Professional Certifications
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {education.certifications.map((cert, index) =>
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  scale: 0.9
                }}
                animate={{
                  opacity: 1,
                  scale: 1
                }}
                transition={{
                  delay: index * 0.1
                }}
                className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-md transition-shadow">
                
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                      <Award className="text-primary-600" size={20} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {cert.name}
                      </h3>
                      <p className="text-sm text-gray-600">{cert.issuer}</p>
                      <p className="text-xs text-gray-500 mt-1">{cert.year}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </section>
      </FadeInSection> */}
    </div>);

}