// import { useEffect, useRef } from 'react';
// import { motion, useInView } from 'framer-motion';
// import { gsap } from 'gsap';
// import { Code, Database, Globe, Wrench } from 'lucide-react';

// const Skills = () => {
//   const sectionRef = useRef<HTMLDivElement>(null);
//   const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
//   const progressRef = useRef<HTMLDivElement>(null);

//   const skillCategories = [
//     {
//       icon: Code,
//       title: 'Frontend',
//       color: 'from-purple-500 to-pink-500',
//       skills: [
//         { name: 'React.js', level: 90 },
//         { name: 'Next.js', level: 85 },
//         { name: 'TypeScript', level: 80 },
//         { name: 'Tailwind CSS', level: 95 },
//         { name: 'Framer Motion', level: 85 }
//       ]
//     },
//     {
//       icon: Database,
//       title: 'Backend & Database',
//       color: 'from-blue-500 to-teal-500',
//       skills: [
//         { name: 'Node.js', level: 85 },
//         { name: 'Express.js', level: 90 },
//         { name: 'MongoDB', level: 85 },
//         { name: 'JWT Auth', level: 80 },
//         { name: 'RESTful APIs', level: 90 }
//       ]
//     },
//     {
//       icon: Globe,
//       title: 'Web Technologies',
//       color: 'from-teal-500 to-green-500',
//       skills: [
//         { name: 'HTML5', level: 95 },
//         { name: 'CSS3', level: 90 },
//         { name: 'JavaScript', level: 90 },
//         { name: 'Responsive Design', level: 95 },
//         { name: 'Redux', level: 80 }
//       ]
//     },
//     {
//       icon: Wrench,
//       title: 'Tools & Others',
//       color: 'from-orange-500 to-red-500',
//       skills: [
//         { name: 'Git & GitHub', level: 85 },
//         { name: 'Vite', level: 90 },
//         { name: 'Vercel', level: 80 },
//         { name: 'Postman', level: 85 },
//         { name: 'Bootstrap', level: 80 }
//       ]
//     }
//   ];

//   useEffect(() => {
//     if (isInView && progressRef.current) {
//       const progressBars = progressRef.current.querySelectorAll('.progress-bar');
      
//       progressBars.forEach((bar) => {
//         const width = bar.getAttribute('data-width');
//         gsap.to(bar, {
//           width: width + '%',
//           duration: 2,
//           ease: 'power2.out',
//           delay: 0.3
//         });
//       });
//     }
//   }, [isInView]);

//   return (
//     <section id="skills" ref={sectionRef} className="py-20 relative">
//       <div className="container mx-auto px-6">
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           animate={isInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.8 }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-6">
//             Technical Skills
//           </h2>
//           <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-blue-400 mx-auto mb-8"></div>
//           <p className="text-gray-400 text-lg max-w-2xl mx-auto">
//             A comprehensive overview of my technical expertise and proficiency levels
//           </p>
//         </motion.div>

//         <div ref={progressRef} className="grid lg:grid-cols-2 gap-8">
//           {skillCategories.map((category, categoryIndex) => (
//             <motion.div
//               key={category.title}
//               initial={{ opacity: 0, y: 30 }}
//               animate={isInView ? { opacity: 1, y: 0 } : {}}
//               transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
//               className="bg-gray-800/50 backdrop-blur-md border border-gray-700 rounded-2xl p-8 hover:border-purple-400/50 transition-all duration-300"
//             >
//               <div className="flex items-center mb-8">
//                 <div className={`bg-gradient-to-r ${category.color} rounded-lg p-3 mr-4`}>
//                   <category.icon className="w-8 h-8 text-white" />
//                 </div>
//                 <h3 className="text-2xl font-bold text-white">{category.title}</h3>
//               </div>

//               <div className="space-y-6">
//                 {category.skills.map((skill, skillIndex) => (
//                   <motion.div
//                     key={skill.name}
//                     initial={{ opacity: 0, x: -20 }}
//                     animate={isInView ? { opacity: 1, x: 0 } : {}}
//                     transition={{ duration: 0.5, delay: (categoryIndex * 0.2) + (skillIndex * 0.1) }}
//                   >
//                     <div className="flex justify-between items-center mb-2">
//                       <span className="text-white font-medium">{skill.name}</span>
//                       <span className="text-gray-400 text-sm">{skill.level}%</span>
//                     </div>
//                     <div className="bg-gray-700 rounded-full h-2 overflow-hidden">
//                       <div 
//                         className={`progress-bar h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-300`}
//                         data-width={skill.level}
//                         style={{ width: '0%' }}
//                       />
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {/* Certifications */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={isInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.8, delay: 0.8 }}
//           className="mt-16"
//         >
//           <h3 className="text-2xl font-bold text-white mb-8 text-center">Education & Certifications</h3>
//           <div className="grid md:grid-cols-3 gap-6">
//             {[
//               {
//                 title: 'Diploma in Computer Engineering',
//                 institution: 'Madin Polytechnic College',
//                 year: '2021-2024'
//               },
//               {
//                 title: 'AI & Machine Learning',
//                 institution: 'Verdant IT Solutions',
//                 year: '2023'
//               },
//               {
//                 title: 'Introduction to C++',
//                 institution: 'Techmindz Software Institute',
//                 year: '2022'
//               }
//             ].map((cert, index) => (
//               <motion.div
//                 key={cert.title}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={isInView ? { opacity: 1, y: 0 } : {}}
//                 transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
//                 whileHover={{ scale: 1.05, y: -5 }}
//                 className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-gray-700 rounded-xl p-6 hover:border-purple-400/50 transition-all duration-300 cursor-pointer"
//               >
//                 <h4 className="font-bold text-white mb-2">{cert.title}</h4>
//                 <p className="text-gray-400 text-sm mb-1">{cert.institution}</p>
//                 <p className="text-gray-500 text-xs">{cert.year}</p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Skills;


import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { Code, Database, Globe, Wrench, Award, TrendingUp } from 'lucide-react';

const Skills = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const circleRef = useRef<HTMLDivElement>(null);

  const skillCategories = [
    {
      icon: Code,
      title: 'Frontend Development',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20',
      skills: [
        { name: 'React.js', level: 90, description: 'Advanced component architecture' },
        { name: 'Next.js', level: 85, description: 'Full-stack React framework' },
        { name: 'TypeScript', level: 80, description: 'Type-safe development' },
        { name: 'Tailwind CSS', level: 95, description: 'Utility-first CSS framework' },
        { name: 'Framer Motion', level: 85, description: 'Advanced animations' }
      ]
    },
    {
      icon: Database,
      title: 'Backend & Database',
      color: 'from-blue-500 to-teal-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20',
      skills: [
        { name: 'Node.js', level: 85, description: 'Server-side JavaScript runtime' },
        { name: 'Express.js', level: 90, description: 'Web application framework' },
        { name: 'MongoDB', level: 85, description: 'NoSQL database management' },
        { name: 'JWT Auth', level: 80, description: 'Secure authentication' },
        { name: 'RESTful APIs', level: 90, description: 'API design & development' }
      ]
    },
    {
      icon: Globe,
      title: 'Web Technologies',
      color: 'from-teal-500 to-green-500',
      bgColor: 'bg-teal-500/10',
      borderColor: 'border-teal-500/20',
      skills: [
        { name: 'HTML5', level: 95, description: 'Semantic markup language' },
        { name: 'CSS3', level: 90, description: 'Modern styling techniques' },
        { name: 'JavaScript', level: 90, description: 'ES6+ programming' },
        { name: 'Responsive Design', level: 95, description: 'Mobile-first approach' },
        { name: 'Redux', level: 80, description: 'State management' }
      ]
    },
    {
      icon: Wrench,
      title: 'Tools & DevOps',
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/20',
      skills: [
        { name: 'Git & GitHub', level: 85, description: 'Version control systems' },
        { name: 'Vite', level: 90, description: 'Build tool & dev server' },
        { name: 'Vercel', level: 80, description: 'Deployment platform' },
        { name: 'Postman', level: 85, description: 'API testing & documentation' },
        { name: 'Bootstrap', level: 80, description: 'CSS framework' }
      ]
    }
  ];

  const CircularProgress = ({ percentage, color, size = 120 }: { percentage: number; color: string; size?: number }) => {
    const circleRef = useRef<SVGCircleElement>(null);
    const radius = (size - 20) / 2;
    const circumference = 2 * Math.PI * radius;

    useEffect(() => {
      if (isInView && circleRef.current) {
        gsap.fromTo(circleRef.current, 
          { strokeDashoffset: circumference },
          { 
            strokeDashoffset: circumference - (percentage / 100) * circumference,
            duration: 2,
            ease: 'power2.out',
            delay: 0.5
          }
        );
      }
    }, [isInView, percentage, circumference]);

    return (
      <div className="relative">
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-gray-700"
          />
          <circle
            ref={circleRef}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="url(#gradient)"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
            strokeLinecap="round"
            className="transition-all duration-300"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" className={`text-purple-500`} stopColor="currentColor" />
              <stop offset="100%" className={`text-blue-500`} stopColor="currentColor" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">{percentage}%</div>
            <div className="text-xs text-gray-400">Proficiency</div>
          </div>
        </div>
      </div>
    );
  };

  const SkillCard = ({ skill, index, categoryColor }: { skill: any; index: number; categoryColor: string }) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="bg-gray-800/40 backdrop-blur-md border border-gray-700/50 rounded-2xl p-6 hover:border-purple-400/30 transition-all duration-500 group cursor-pointer"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="text-lg font-semibold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-blue-400 group-hover:bg-clip-text transition-all duration-300">
            {skill.name}
          </h4>
          <p className="text-sm text-gray-400 mt-1">{skill.description}</p>
        </div>
        <div className="flex-shrink-0">
          <CircularProgress percentage={skill.level} color={categoryColor} size={80} />
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <TrendingUp className="w-4 h-4 text-green-400" />
          <span className="text-sm text-gray-300">
            {skill.level >= 90 ? 'Expert' : skill.level >= 80 ? 'Advanced' : skill.level >= 70 ? 'Intermediate' : 'Proficient'}
          </span>
        </div>
        <div className="flex space-x-1">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i < Math.floor(skill.level / 20) 
                  ? `bg-gradient-to-r ${categoryColor}` 
                  : 'bg-gray-600'
              }`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );

  return (
    <section id="skills" ref={sectionRef} className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-6">
            <Award className="w-8 h-8 text-purple-400 mr-3" />
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Technical Expertise
            </h2>
          </div>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-blue-400 mx-auto mb-8"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Comprehensive technical skills with proven proficiency across modern web development technologies
          </p>
        </motion.div>

        {/* Skills Overview Stats */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {[
            { label: 'Technologies', value: '15+', icon: Code },
            { label: 'Years Experience', value: '2+', icon: TrendingUp },
            { label: 'Projects Completed', value: '10+', icon: Award },
            { label: 'Avg. Proficiency', value: '87%', icon: Database }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              className="bg-gray-800/30 backdrop-blur-md border border-gray-700/50 rounded-xl p-6 text-center hover:border-purple-400/30 transition-all duration-300"
            >
              <stat.icon className="w-8 h-8 text-purple-400 mx-auto mb-3" />
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div> */}

        {/* Skills Categories */}
        <div className="space-y-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              className="relative"
            >
              {/* Category Header */}
              <div className="flex items-center mb-8">
                <div className={`bg-gradient-to-r ${category.color} rounded-2xl p-4 mr-6`}>
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{category.title}</h3>
                  <div className={`w-20 h-1 bg-gradient-to-r ${category.color} rounded-full`}></div>
                </div>
              </div>

              {/* Skills Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.skills.map((skill, skillIndex) => (
                  <SkillCard 
                    key={skill.name} 
                    skill={skill} 
                    index={skillIndex} 
                    categoryColor={category.color}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Education & Certifications</h3>
            <div className="w-16 h-1 bg-gradient-to-r from-purple-400 to-blue-400 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Diploma in Computer Engineering',
                institution: 'Madin Polytechnic College',
                year: '2021-2024',
                type: 'Degree'
              },
              {
                title: 'AI & Machine Learning',
                institution: 'Verdant IT Solutions',
                year: '2023',
                type: 'Certification'
              },
              {
                title: 'Introduction to C++',
                institution: 'Techmindz Software Institute',
                year: '2022',
                type: 'Course'
              }
            ].map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-gray-800/40 backdrop-blur-md border border-gray-700/50 rounded-2xl p-8 hover:border-purple-400/30 transition-all duration-500 group cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <Award className="w-8 h-8 text-purple-400 flex-shrink-0" />
                  <span className="text-xs text-gray-400 bg-gray-700/50 px-2 py-1 rounded-full">
                    {cert.type}
                  </span>
                </div>
                <h4 className="font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-blue-400 group-hover:bg-clip-text transition-all duration-300">
                  {cert.title}
                </h4>
                <p className="text-gray-400 text-sm mb-2">{cert.institution}</p>
                <p className="text-gray-500 text-xs font-medium">{cert.year}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;