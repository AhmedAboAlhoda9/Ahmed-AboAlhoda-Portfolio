import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { BookOpen, ExternalLink } from 'lucide-react';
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
export function Courses() {
  const { courses } = portfolioData;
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
              Courses & Training
            </h1>
            <p className="text-lg text-gray-600">
              Continuous learning through specialized courses and professional
              development programs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, index) =>
            <FadeInSection key={course.name} delay={index * 0.1}>
                <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg hover:border-primary-200 transition-all h-full flex flex-col">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                      <BookOpen className="text-primary-600" size={20} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1 leading-tight">
                        {course.name}
                      </h3>
                      <p className="text-sm text-primary-600 font-medium">
                        {course.platform}
                      </p>
                    </div>
                  </div>
                  {/* <p className="text-sm text-gray-700 mb-2">
                    <span className="font-medium">Instructor:</span>{' '}
                    {course.instructor}
                  </p>
                  <p className="text-sm text-gray-600 mb-4 flex-1">
                    {course.description}
                  </p> */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-xs text-gray-500">
                      {course.duration}
                    </span>
                    {/* <a
                    href={course.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 font-medium">
                    
                      View Course
                      <ExternalLink size={14} />
                    </a> */}
                  </div>
                </div>
              </FadeInSection>
            )}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <FadeInSection>
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-primary-600 mb-2">
                  4+
                </div>
                <div className="text-sm text-gray-600">Courses Completed</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary-600 mb-2">
                  200+
                </div>
                <div className="text-sm text-gray-600">Hours of Learning</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary-600 mb-2">
                  3
                </div>
                <div className="text-sm text-gray-600">Certifications</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary-600 mb-2">
                  4+
                </div>
                <div className="text-sm text-gray-600">Platforms Used</div>
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>
    </div>);

}