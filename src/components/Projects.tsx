import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import ab from '../assets/AorB.jpeg';
import ecom from '../assets/Ecoomerce (1).jpeg';
import tech from '../assets/Tecsib.jpeg';
import { ExternalLink, Github, Code, Palette, Smartphone } from 'lucide-react';

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const projects = [
    {
      title: 'AorB Testing - AI Tool',
      category: 'AI-Powered Web App',
      description: 'Modern, responsive frontend for AI-powered A/B testing tool with seamless API integration and smooth animations.',
      technologies: ['React.js', 'Tailwind CSS', 'Framer Motion', 'RESTful APIs'],
      features: ['AI Integration', 'Responsive Design', 'Smooth Animations', 'API Integration'],
      image: ab,
      color: 'from-purple-600 to-blue-600',
      icon: Code,
      demoLink: 'https://aorb-ai-demo.vercel.app/',   // live demo link
      codeLink: 'https://github.com/AorBai/AorB'      // repo link
    },
    {
      title: 'E-Commerce Platform',
      category: 'Full-Stack Application',
      description: 'Complete e-commerce solution with product listings, shopping cart, user authentication, and admin panel.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Tailwind CSS'],
      features: ['User Authentication', 'Shopping Cart', 'Admin Panel', 'Payment Integration'],
      image: ecom,
      color: 'from-teal-600 to-green-600',
      icon: Smartphone,
      demoLink: 'https://ewebite-h1gh.vercel.app/',   // live demo link
      codeLink: 'https://github.com/AStech01/Ewebite' // repo link
    },
    {
      title: 'TECSIB Company Website',
      category: 'Corporate Website',
      description: 'Responsive corporate website with mobile-first approach and clean, professional UI design.',
      technologies: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript'],
      features: ['Mobile-First Design', 'Clean UI', 'Fast Loading', 'SEO Optimized'],
      image: tech,
      color: 'from-orange-600 to-red-600',
      icon: Palette,
      demoLink: 'https://tecsib-company.vercel.app/',   // live demo link
      codeLink: 'https://github.com/username/tecsib-website' // repo link
    }
  ];

  return (
    <section id="projects" ref={sectionRef} className="py-20 relative">
      <div className="container mx-auto px-6">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-6">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-blue-400 mx-auto mb-8"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A showcase of my recent work and technical achievements
          </p>
        </motion.div>

        {/* Projects list */}
        <div className="grid lg:grid-cols-1 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`relative overflow-hidden rounded-3xl bg-gradient-to-r ${project.color} p-1 group hover:scale-[1.02] transition-all duration-500`}
            >
              <div className="bg-gray-900 rounded-3xl p-8 h-full">
                <div className={`grid lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'lg:grid-cols-2 lg:direction-reverse' : ''}`}>
                  {/* Text info */}
                  <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className={`bg-gradient-to-r ${project.color} rounded-xl p-3`}>
                        <project.icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-400 uppercase tracking-wider">{project.category}</p>
                        <h3 className="text-2xl md:text-3xl font-bold text-white">{project.title}</h3>
                      </div>
                    </div>

                    <p className="text-gray-300 leading-relaxed text-lg">
                      {project.description}
                    </p>

                    {/* Features & Tech */}
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-white font-semibold mb-3">Key Features:</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {project.features.map((feature) => (
                            <div key={feature} className="flex items-center space-x-2">
                              <div className={`w-2 h-2 bg-gradient-to-r ${project.color} rounded-full`} />
                              <span className="text-gray-300 text-sm">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-white font-semibold mb-3">Technologies:</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="bg-gray-800 border border-gray-700 px-3 py-1 rounded-full text-sm text-gray-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex space-x-4 pt-4">
                      {/* Live Demo */}
                      <motion.a
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className={`bg-gradient-to-r ${project.color} text-white px-6 py-3 rounded-full font-medium flex items-center space-x-2 hover:shadow-lg transition-all duration-300`}
                      >
                        <ExternalLink className="w-5 h-5" />
                        <span>Live Demo</span>
                      </motion.a>

                      {/* View Code */}
                      <motion.a
                        href={project.codeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-gray-800 border border-gray-700 text-white px-6 py-3 rounded-full font-medium flex items-center space-x-2 hover:border-gray-600 transition-all duration-300"
                      >
                        <Github className="w-5 h-5" />
                        <span>View Code</span>
                      </motion.a>
                    </div>
                  </div>

                  {/* Image */}
                  <motion.div
                    whileHover={{ scale: 1.05, rotateY: 5 }}
                    transition={{ duration: 0.3 }}
                    className={`relative ${index % 2 === 1 ? 'lg:order-1' : ''}`}
                  >
                    <div className="relative overflow-hidden rounded-2xl shadow-2xl group-hover:shadow-3xl transition-all duration-500">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-64 md:h-80 object-cover transform group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-20 group-hover:opacity-30 transition-opacity duration-300`} />
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
