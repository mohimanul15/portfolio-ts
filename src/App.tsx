// Portfolio.tsx (Main Homepage Component)
import { useEffect, useState } from 'react';
import { FiGithub, FiLinkedin, FiMail, FiCode, FiServer, FiDatabase, FiLayout } from 'react-icons/fi';
import { FaReact, FaNodeJs, FaWordpress } from 'react-icons/fa';
import { SiTypescript, SiMongodb, SiExpress, SiTailwindcss } from 'react-icons/si';
import { motion } from 'framer-motion';
import ContactForm from './Components/ContactForm/ContactForm';

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize AOS animations
    // AOS.init({
    //   duration: 1000,
    //   once: true,
    //   easing: 'ease-out-cubic'
    // });

    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerChildren = {
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary to-secondary">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-white border-t-transparent rounded-full"
        ></motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-100">
      {/* Navigation */}
      <nav className="navbar fixed top-0 z-50 bg-base-100/90 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex-1">
            <motion.a 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              href="#home" 
              className="btn btn-ghost normal-case text-xl font-bold text-primary"
            >
              Moha<span className="text-secondary">.</span>
            </motion.a>
          </div>
          <div className="flex-none">
            <ul className="menu menu-horizontal px-1 space-x-2">
              <li><a href="#home" className="nav-link">Home</a></li>
              <li><a href="#about" className="nav-link">About</a></li>
              <li><a href="#skills" className="nav-link">Skills</a></li>
              <li><a href="#projects" className="nav-link">Projects</a></li>
              <li><a href="#experience" className="nav-link">Experience</a></li>
              <li><a href="#contact" className="nav-link">Contact</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center pt-16 pb-28">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <motion.div 
              variants={staggerChildren}
              initial="hidden"
              animate="visible"
              className="flex-1 text-center md:text-left"
            >
              <motion.h1 variants={fadeIn} className="text-5xl md:text-6xl font-bold mb-4">
                Hi, I'm <span className="text-primary">MD Mohimanul Islam</span>
              </motion.h1>
              <motion.h2 variants={fadeIn} className="text-2xl md:text-3xl font-semibold mb-6 text-secondary">
                Full Stack Developer (MERN)
              </motion.h2>
              <motion.p variants={fadeIn} className="text-lg mb-8 text-base-content/70 max-w-2xl">
                I build scalable web applications with modern technologies. With 5+ years of experience, 
                I specialize in creating efficient, maintainable code that delivers business value.
              </motion.p>
              <motion.div variants={fadeIn} className="flex flex-wrap gap-4 justify-center md:justify-start">
                <a href="#projects" className="btn btn-primary rounded-full">View My Work</a>
                <a href="#contact" className="btn btn-outline rounded-full">Contact Me</a>
              </motion.div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="flex-1 flex justify-center"
            >
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-full shadow-2xl"></div>
                <div className="absolute inset-4 bg-base-100 rounded-full overflow-hidden shadow-lg">
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
                    <div className="text-6xl text-primary font-bold">M</div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-accent text-accent-content p-4 rounded-lg shadow-lg">
                  <div className="text-lg font-bold">5+ Years Experience</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-base-200">
        <div className="container mx-auto px-4">
          <div data-aos="fade-up" className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">About Me</h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <motion.div 
              data-aos="fade-right"
              className="flex-1"
            >
              <div className="relative">
                <div className="bg-gradient-to-br from-primary to-secondary w-full h-96 rounded-2xl shadow-xl"></div>
                <div className="absolute -bottom-6 -right-6 bg-base-100 p-6 rounded-2xl shadow-lg w-3/4">
                  <h3 className="text-xl font-bold mb-2">My Journey</h3>
                  <p className="text-base-content/70">
                    From WordPress to MERN stack, I've evolved with the web development landscape.
                  </p>
                </div>
              </div>
            </motion.div>
            <motion.div 
              data-aos="fade-left"
              className="flex-1"
            >
              <h3 className="text-3xl font-bold mb-6">Crafting Digital Experiences</h3>
              <p className="text-lg mb-6 text-base-content/70">
                I'm a passionate Full Stack Developer with over 5 years of experience building scalable 
                web applications and enterprise-grade solutions. I've worked with clients across North America 
                and Europe, delivering high-performance digital products.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    <FiCode className="text-2xl" />
                  </div>
                  <div>
                    <h4 className="font-bold">Frontend</h4>
                    <p className="text-sm text-base-content/70">React, Next.js</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-secondary/10 rounded-lg text-secondary">
                    <FiServer className="text-2xl" />
                  </div>
                  <div>
                    <h4 className="font-bold">Backend</h4>
                    <p className="text-sm text-base-content/70">Node.js, Express</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-accent/10 rounded-lg text-accent">
                    <FiDatabase className="text-2xl" />
                  </div>
                  <div>
                    <h4 className="font-bold">Database</h4>
                    <p className="text-sm text-base-content/70">MongoDB, MySQL</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    <FiLayout className="text-2xl" />
                  </div>
                  <div>
                    <h4 className="font-bold">CMS</h4>
                    <p className="text-sm text-base-content/70">WordPress</p>
                  </div>
                </div>
              </div>
              <a href="#contact" className="btn btn-primary rounded-full">Let's Connect</a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="container mx-auto px-4">
          <div data-aos="fade-up" className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Technical Skills</h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            {/* Frontend Skills */}
            <motion.div 
              data-aos="fade-right"
              className="card bg-base-100 shadow-xl p-6"
            >
              <h3 className="text-2xl font-bold mb-6 text-center">Frontend Development</h3>
              <div className="space-y-4">
                {[
                  { name: 'React', level: 90, icon: <FaReact className="text-blue-500" /> },
                  { name: 'TypeScript', level: 85, icon: <SiTypescript className="text-blue-600" /> },
                  { name: 'Next.js', level: 80, icon: <FaReact className="text-gray-800" /> },
                  { name: 'Tailwind CSS', level: 95, icon: <SiTailwindcss className="text-cyan-500" /> },
                ].map((skill, index) => (
                  <div key={index} className="skill-item">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-2">
                        {skill.icon}
                        <span className="font-medium">{skill.name}</span>
                      </div>
                      <span className="text-base-content/70">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-base-300 rounded-full h-2.5">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="h-2.5 rounded-full bg-gradient-to-r from-primary to-secondary"
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Backend Skills */}
            <motion.div 
              data-aos="fade-left"
              className="card bg-base-100 shadow-xl p-6"
            >
              <h3 className="text-2xl font-bold mb-6 text-center">Backend Development</h3>
              <div className="space-y-4">
                {[
                  { name: 'Node.js', level: 88, icon: <FaNodeJs className="text-green-600" /> },
                  { name: 'Express.js', level: 85, icon: <SiExpress className="text-gray-800" /> },
                  { name: 'MongoDB', level: 82, icon: <SiMongodb className="text-green-500" /> },
                  { name: 'WordPress', level: 90, icon: <FaWordpress className="text-blue-800" /> },
                ].map((skill, index) => (
                  <div key={index} className="skill-item">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-2">
                        {skill.icon}
                        <span className="font-medium">{skill.name}</span>
                      </div>
                      <span className="text-base-content/70">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-base-300 rounded-full h-2.5">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="h-2.5 rounded-full bg-gradient-to-r from-primary to-secondary"
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-base-200">
        <div className="container mx-auto px-4">
          <div data-aos="fade-up" className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Real Estate Portal',
                description: 'Full-stack property management system with lead tracking',
                tags: ['React', 'Node.js', 'MongoDB'],
                link: 'https://hilltech-bd.com'
              },
              {
                title: 'E-Commerce Platform',
                description: 'Online store with payment integration and admin dashboard',
                tags: ['Next.js', 'Stripe', 'Tailwind'],
                link: '#'
              },
              {
                title: 'Weight Loss Clinic',
                description: 'Modern healthcare website with appointment booking',
                tags: ['WordPress', 'PHP', 'JavaScript'],
                link: 'https://camedgroup.com'
              },
              {
                title: 'Audio Player Plugin',
                description: 'WordPress plugin for audio podcast management',
                tags: ['WordPress', 'PHP', 'MySQL'],
                link: 'https://sivaramaswami.media/audio'
              },
              {
                title: 'React Dashboard',
                description: 'Analytics dashboard for WordPress plugin with 2K+ users',
                tags: ['React', 'REST API', 'Chart.js'],
                link: '#'
              },
              {
                title: 'Blog Platform',
                description: 'Full-stack blog with authentication and comments',
                tags: ['MERN', 'JWT', 'Redux'],
                link: '#'
              }
            ].map((project, index) => (
              <motion.div
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="card bg-base-100 shadow-xl project-card"
              >
                <div className="card-body">
                  <h3 className="card-title">{project.title}</h3>
                  <p className="text-base-content/70">{project.description}</p>
                  <div className="flex flex-wrap gap-2 my-4">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="badge badge-outline">{tag}</span>
                    ))}
                  </div>
                  <div className="card-actions justify-end">
                    <a href={project.link} className="btn btn-primary btn-sm">View Project</a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <div className="container mx-auto px-4">
          <div data-aos="fade-up" className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Work Experience</h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>
          
          <div className="max-w-7xl mx-auto">
            <div className="timeline gap-3">
              {[
                {
                  role: 'Web Developer and Server Specialist',
                  company: 'Digital Visibility Concepts',
                  period: 'Aug 2022 - Sep 2024',
                  location: 'Burbank, California, USA',
                  description: 'Developed responsive web applications, implemented SEO best practices, and collaborated with design teams.'
                },
                {
                  role: 'Plugin Developer',
                  company: 'Noc Media KFT',
                  period: 'Feb 2021 - Nov 2021',
                  location: 'Frankfurt, Germany',
                  description: 'Created custom WordPress plugins, optimized database performance, and integrated third-party APIs.'
                },
                {
                  role: 'Junior WordPress Developer',
                  company: 'Soul Art Media Agency KFT',
                  period: 'Jan 2021 - Feb 2021',
                  location: 'Hungary',
                  description: 'Built WordPress themes from scratch, maintained client websites, and troubleshooted technical issues.'
                }
              ].map((exp, index) => (
                <motion.div 
                  key={index}
                  data-aos="fade-right"
                  data-aos-delay={index * 100}
                  className="timeline-item mb-12"
                >
                  <div className="flex flex-col md:flex-row">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold">{exp.role}</h3>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold text-primary">{exp.company}</span>
                        <span className="text-base-content/70">• {exp.period}</span>
                      </div>
                      <p className="text-base-content/70 mb-2">{exp.location}</p>
                      <p className="text-base-content/70">{exp.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-base-200">
        <div className="container mx-auto px-4">
          <div data-aos="fade-up" className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-12">
            <motion.div 
              data-aos="fade-right"
              className="flex-1"
            >
              <h3 className="text-2xl font-bold mb-6">Let's work together!</h3>
              <p className="text-lg mb-8 text-base-content/70">
                I'm currently available for freelance work and full-time opportunities. 
                If you have a project that you want to get started or think you need my help 
                with something, then get in touch.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    <FiMail className="text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold">Email</h4>
                    <a href="mailto:mohimanul15@gmail.com" className="text-base-content/70 hover:text-primary">mohimanul15@gmail.com</a>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    <FiLinkedin className="text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold">LinkedIn</h4>
                    <a href="https://linkedin.com/in/mohimanul15" target="_blank" rel="noopener noreferrer" className="text-base-content/70 hover:text-primary">in/mohimanul15</a>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    <FiGithub className="text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold">GitHub</h4>
                    <a href="https://github.com/mohimanul" target="_blank" rel="noopener noreferrer" className="text-base-content/70 hover:text-primary">github.com/mohimanul</a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form Section */}

            <motion.div 
              data-aos="fade-left"
              className="flex-1 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center"
            >
              
              {/* Contact Form Component */}
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer footer-center p-10 bg-base-300 text-base-content rounded">
        <div className="grid grid-flow-col gap-4">
          <a href="#home" className="link link-hover">Home</a>
          <a href="#about" className="link link-hover">About</a>
          <a href="#skills" className="link link-hover">Skills</a>
          <a href="#projects" className="link link-hover">Projects</a>
          <a href="#experience" className="link link-hover">Experience</a>
          <a href="#contact" className="link link-hover">Contact</a>
        </div> 
        <div>
          <div className="grid grid-flow-col gap-6">
            <a href="https://github.com/mohimanul" target="_blank" rel="noopener noreferrer" className="text-2xl">
              <FiGithub />
            </a>
            <a href="https://linkedin.com/in/mohimanul15" target="_blank" rel="noopener noreferrer" className="text-2xl">
              <FiLinkedin />
            </a>
            <a href="mailto:mohimanul15@gmail.com" className="text-2xl">
              <FiMail />
            </a>
          </div>
        </div> 
        <div>
          <p>Copyright © {new Date().getFullYear()} - All rights reserved by MD Mohimanul Islam</p>
        </div>
      </footer>
    </div>
  );
};

export default App;