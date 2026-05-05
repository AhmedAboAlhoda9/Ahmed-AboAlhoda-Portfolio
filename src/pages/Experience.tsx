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
export function Experience() {
  const { experience } = portfolioData;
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
              Professional Experience
            </h1>
            <p className="text-lg text-gray-600">
              My career journey and professional roles in the tech industry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {experience.map((item, index) =>
            <FadeInSection key={index} delay={index * 0.1}>
                <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-200 border-l-4 border-l-primary-600">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-1">
                        {item.title}
                      </h3>
                      <p className="text-lg text-primary-600 font-semibold">
                        {item.company}
                      </p>
                    </div>
                    <span className="inline-block mt-2 md:mt-0 px-4 py-1.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-full">
                      {item.duration}
                    </span>
                  </div>

                  <ul className="space-y-3">
                    {item.responsibilities.map((resp, idx) =>
                  <li key={idx} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 mt-2.5 rounded-full bg-gray-400 flex-shrink-0" />
                        <span className="text-gray-700 leading-relaxed">
                          {resp}
                        </span>
                      </li>
                  )}
                  </ul>
                </div>
              </FadeInSection>
            )}
          </div>
        </div>
      </section>
    </div>);

}