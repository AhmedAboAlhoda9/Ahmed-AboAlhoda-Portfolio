import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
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
export function Skills() {
  const { technicalSkills, softSkills, languages } = portfolioData;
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
              Skills & Expertise
            </h1>
            <p className="text-lg text-gray-600">
              A comprehensive overview of my technical capabilities, analytical
              tools, and professional skills.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Technical Skills - Tools & Technologies */}
      <FadeInSection>
        <section className="py-12 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b border-gray-200 pb-4">
              Tools & Technologies
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {technicalSkills.toolsAndTechnologies.map((tool, index) =>
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {tool.name}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {tool.details.map((detail, idx) =>
                  <span
                    key={idx}
                    className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded-full">
                    
                        {detail}
                      </span>
                  )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Soft Skills */}
      <FadeInSection>
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b border-gray-200 pb-4">
              Soft Skills
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {softSkills.map((skill, index) =>
              <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 rounded-full bg-primary-500 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{skill}</span>
                </div>
              )}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Languages */}
      <FadeInSection>
        <section className="py-12 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b border-gray-200 pb-4">
              Languages
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {languages.map((lang, index) =>
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex justify-between items-center">
                
                  <span className="text-lg font-bold text-gray-900">
                    {lang.name}
                  </span>
                  <span className="px-3 py-1 bg-primary-50 text-primary-700 text-sm font-medium rounded-full">
                    {lang.level}
                  </span>
                </div>
              )}
            </div>
          </div>
        </section>
      </FadeInSection>
    </div>);

}