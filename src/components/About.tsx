import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { Code2, Lightbulb, Target, Users } from 'lucide-react';

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isInView && statsRef.current) {
      const counters = statsRef.current.querySelectorAll('.counter');
      
      counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute('data-target') || '0');
        gsap.to(counter, {
          innerText: target,
          duration: 2,
          ease: 'power2.out',
          snap: { innerText: 1 },
          onUpdate: function() {
            counter.innerHTML = Math.ceil(this.targets()[0].innerText) + '+';
          }
        });
      });
    }
  }, [isInView]);

  const features = [
    {
      icon: Code2,
      title: 'Full-Stack Development',
      description: 'Expert in MERN stack with hands-on experience in building scalable web applications.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Always exploring cutting-edge technologies and implementing creative solutions.'
    },
    {
      icon: Target,
      title: 'Goal-Oriented',
      description: 'Focused on delivering high-quality results that exceed expectations.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Strong team player with excellent communication and project management skills.'
    }
  ];

  const stats = [
    { number: 15, label: 'Projects Completed' },
    { number: 1, label: 'Years Experience' },
    { number: 15, label: 'Technologies Mastered' },
    { number: 100, label: 'Satisfaction Rate' }
  ];

  return (
    <section id="about" ref={sectionRef} className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-6 fade-in">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-blue-400 mx-auto mb-8 fade-in"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-gray-800/50 backdrop-blur-md border border-gray-700 rounded-2xl p-8 hover:border-purple-400/50 transition-all duration-300">
              <h3 className="text-2xl font-bold text-white mb-4">Professional Journey</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Motivated Computer Engineering graduate with proven expertise in MERN stack development. 
                Currently working as a MERN Stack Developer Intern at Root-Sys International, where I 
                develop AI-powered applications and create responsive user interfaces.
              </p>
              <p className="text-gray-300 leading-relaxed">
                I'm passionate about building innovative web solutions that solve real-world problems. 
                My experience spans from frontend React.js applications to full-stack development 
                with Node.js and MongoDB.
              </p>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-gray-700 rounded-xl p-4 text-center"
                >
                  <div 
                    className="counter text-2xl font-bold text-white mb-1"
                    data-target={stat.number}
                  >
                    0+
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-gray-800/30 backdrop-blur-md border border-gray-700 rounded-xl p-6 hover:border-purple-400/50 transition-all duration-300 group cursor-pointer"
              >
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-3 w-fit mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;