import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
function FadeInSection({ children }: {children: React.ReactNode;}) {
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
        duration: 0.6
      }}>
      
      {children}
    </motion.div>);

}
export function Home() {
  const { personalInfo, projects } = portfolioData;
  const featuredProjects = projects.slice(0, 3);
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-gray-50 to-white py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
              {personalInfo.name}
            </h1>
            <p className="text-xl sm:text-2xl text-primary-600 font-semibold mb-6">
              {personalInfo.title}
            </p>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
              {personalInfo.intro}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/projects"
                className="inline-flex items-center justify-center px-8 py-3 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/30">
                
                View Projects
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-gray-900 rounded-xl font-medium border-2 border-gray-200 hover:border-primary-600 hover:text-primary-600 transition-colors">
                
                Get in Touch
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <FadeInSection>
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Featured Projects
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                A selection of recent data analysis projects showcasing
                expertise in visualization, modeling, and insights generation.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project, index) =>
              <motion.div
                key={project.title}
                initial={{
                  opacity: 0,
                  y: 20
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                transition={{
                  delay: index * 0.2
                }}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
                
                  <div className="h-48 overflow-hidden">
                    <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover" />
                  
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((tool) =>
                    <span
                      key={tool}
                      className="px-3 py-1 bg-primary-50 text-primary-700 text-xs font-medium rounded-full">
                      
                          {tool}
                        </span>
                    )}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
            <div className="text-center mt-12">
              <Link
                to="/projects"
                className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700">
                
                View All Projects
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </div>
        </section>
      </FadeInSection>
    </div>);

}