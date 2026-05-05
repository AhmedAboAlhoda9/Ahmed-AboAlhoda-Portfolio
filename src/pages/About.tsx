import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { portfolioData, PersonalInfo } from "../data/portfolioData";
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
export function About() {
  const { aboutMe } = portfolioData;
  return (
    <div className="w-full bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            className="text-center"
          >
            <div>
              <div className="sm:px-40 mb-8">
                <img
                  src={aboutMe.image}
                  alt="Ahmed AboAlhoda"
                  className="w-full aspect-square object-cover rounded-2xl border-2 border-neon-cyan/20  bg-dark-secondary "
                />
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              About Me
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              {aboutMe.summary}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Additional Info */}
      <FadeInSection>
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">
                Why Work With Me?
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                {aboutMe.whyWorkWithMe.map((item, index) => (
                  <div key={index}>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>
    </div>
  );

}