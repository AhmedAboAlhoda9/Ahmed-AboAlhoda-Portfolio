import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Database,
  TrendingUp,
  GitBranch,
  BarChart3,
  BoxIcon } from
'lucide-react';
import { portfolioData } from '../data/portfolioData';
const iconMap: Record<string, BoxIcon> = {
  database: Database,
  trendingUp: TrendingUp,
  gitBranch: GitBranch,
  barChart3: BarChart3
};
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
export function Services() {
  const { services } = portfolioData;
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
              Services
            </h1>
            <p className="text-lg text-gray-600">
              Comprehensive data analytics services to help your business unlock
              the power of data and make informed decisions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = iconMap[service.iconKey] || Database;
              return (
                <FadeInSection key={service.title} delay={index * 0.2}>
                  <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl hover:border-primary-200 transition-all">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center">
                        <Icon className="text-primary-600" size={28} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {service.title}
                        </h3>
                        <p className="text-primary-600 font-medium text-sm mb-3">
                          {service.subtitle}
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </FadeInSection>);

            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <FadeInSection>
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-primary-600 to-blue-600 rounded-2xl p-8 md:p-12 text-center text-white">
              <h2 className="text-3xl font-bold mb-4">
                Ready to Transform Your Data?
              </h2>
              <p className="text-lg mb-8 text-blue-100">
                Let's discuss how data analytics can drive your business
                forward.
              </p>
              <a
                href="/contact"
                className="inline-block px-8 py-3 bg-white text-primary-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
                
                Get Started
              </a>
            </div>
          </div>
        </section>
      </FadeInSection>
    </div>);

}