"use client"

import { useState, useEffect } from "react"
import ScrollReveal from "@/components/ScrollReveal"
import ContactForm from "@/components/ContactForm"

export default function Home() {
  const [showNavbar, setShowNavbar] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  const handleScroll = () => {
    const currentScrollY = window.scrollY
    
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      // Scrolling down
      setShowNavbar(false)
    } else {
      // Scrolling up
      setShowNavbar(true)
    }
    
    setLastScrollY(currentScrollY)
  }

  useEffect(() => {
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  return (
    <main className="min-h-screen bg-white text-gray-900">
      
      {/* === SMART HIDING NAVBAR === */}
      <nav className={`fixed top-0 left-0 right-0 z-50 w-full bg-white/80 backdrop-blur-sm border-b border-gray-200 transition-transform duration-300 ${
        showNavbar ? "translate-y-0" : "-translate-y-full"
      }`}>
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            {/* Replace logo with your avatar */}
            <div className="w-8 h-8 rounded-full overflow-hidden">
              <img 
                src="/images/tenzin.png" 
                alt="Tenzin" 
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-xl font-bold">Tenzin Rinchen</h2>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">About</a>
            <a href="#projects" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">Projects</a>
            <a href="#experience" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">Experience</a>
            <a href="#contact" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* === HERO SECTION (Google Stitch Style) === */}
      <section className="min-h-screen flex items-center justify-center px-6 py-20 pt-20">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            
            {/* Left Side - Your Photo */}
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
              <div className="w-full max-w-md">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl">
                  <img 
                    src="/images/tenzin.png" 
                    alt="Tenzin Rinchen"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Side - Your Text */}
            <div className="w-full lg:w-1/2 text-center lg:text-left">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-black tracking-tighter text-gray-900 mb-6">
                Hi, I'm Tenzin, a{" "}
                <span className="text-blue-600">Machine Learning Engineer</span>{" "}
                passionate about turning data into intelligence.
              </h1>
              
              <p className="text-lg text-gray-600 mb-8 max-w-xl leading-relaxed">
                With expertise in NLP and Computer Vision, I specialize in building 
                AI solutions that create real business impact. Explore my portfolio 
                to see how I merge technical expertise with practical problem-solving.
              </p>

              <div className="flex justify-center lg:justify-start">
                <a 
                  href="#projects" 
                  className="inline-flex h-12 items-center justify-center rounded-lg bg-blue-600 px-8 text-base font-bold text-white shadow-lg transition-all hover:bg-blue-700 hover:scale-105"
                >
                  View My Projects
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === ABOUT SECTION (Google Stitch Style) === */}
      <ScrollReveal>
        <section id="about" className="px-6 py-20 flex items-center justify-center bg-gray-50">
          <div className="max-w-3xl text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">About Me</h2>
            <div className="text-gray-600 space-y-6 text-lg leading-relaxed">
              <p>
                A seasoned professional with a proven track record in the tech industry, 
                specializing in <strong>Machine Learning</strong> and <strong>AI Development</strong>.
              </p>
              <p>
                My expertise lies in creating innovative AI solutions and leading projects to achieve 
                ambitious goals. I am passionate about leveraging technology to solve complex problems 
                and drive business growth.
              </p>
              <p>
                With hands-on experience in NLP, Computer Vision, and scalable ML systems, I've honed 
                my skills in various programming languages, agile methodologies, and cross-functional 
                team collaboration. My career is marked by a commitment to continuous learning and 
                staying at the forefront of AI advancements.
              </p>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* === SKILLS SECTION (Google Stitch Style) === */}
      <ScrollReveal>
        <section className="px-6 py-20 flex items-center justify-center bg-gray-50">
          <div className="max-w-4xl w-full">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Skills</h2>
              <p className="text-lg text-gray-600">My technical and professional abilities.</p>
            </div>
            
            <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:gap-16">
              {/* Technical Skills */}
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-gray-900 flex items-center">
                  <span className="mr-3 text-blue-600">💻</span>
                  Technical Skills
                </h3>
                <div className="flex flex-wrap gap-3">
                  {["Python (Expert)", "TensorFlow (Advanced)", "PyTorch (Advanced)", "Computer Vision", "NLP", "BERT", "YOLOv3", "SQL", "Git & GitHub"].map((skill) => (
                    <span key={skill} className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-800">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Professional Skills */}
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-gray-900 flex items-center">
                  <span className="mr-3 text-green-600">👥</span>
                  Professional Skills
                </h3>
                <div className="flex flex-wrap gap-3">
                  {["Problem Solving", "Team Leadership", "Agile Methodologies", "Communication", "Project Management", "Mentorship"].map((skill) => (
                    <span key={skill} className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-800">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* === PROJECTS SECTION (Google Stitch Style) === */}
      <ScrollReveal>
        <section id="projects" className="px-6 py-20 flex items-center justify-center bg-gray-50">
          <div className="max-w-5xl w-full">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">My Projects</h2>
              <p className="text-lg text-gray-600">A selection of my most impactful projects, showcasing my skills and experience.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "AI Newsort",
                  description: "Automated article classification using NLP models (BERT). Built preprocessing, training pipeline, and evaluation metrics.",
                  tech: ["Python", "NLP", "BERT", "Data Analysis"],
                  image: "/images/projects/ainewsort.png"
                },
                {
                  title: "Smart Phone Detection (YOLOv3)",
                  description: "Real-time object detection system to identify mobile phones in varied environments for policy enforcement.",
                  tech: ["Python", "YOLOv3", "Computer Vision"],
                  image: "/images/projects/yolov3-phone.png"
                },
                {
                  title: "AI Personal Trainer & Wellness Coach",
                  description: "Hackathon app to track wellness goals, reinforce habits with XP, and provide AI-driven coaching.",
                  tech: ["Bolt.new", "ElevenLabs", "Productized AI"],
                  image: "/images/projects/ai-trainer.jpg"
                },
                {
                  title: "Language Learning Model (Fiverr)",
                  description: "Fine-tuned a LLaMA/Mistral model, deployed to GPU server and integrated with a production app.",
                  tech: ["Model fine-tuning", "Deployment", "SaaS integration"],
                  image: "/images/projects/language-model.jpg"
                }
              ].map((project) => (
                <div key={project.title} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
                    <p className="text-gray-600 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span key={tech} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* === EXPERIENCE SECTION (Google Stitch Style) === */}
{/* === NEW EXPERIENCE SECTION (Timeline Design) === */}
{/* === YOUR PERSONAL EXPERIENCE TIMELINE WITH COMPANY LOGOS === */}
<ScrollReveal>
  <section id="experience" className="px-6 py-20 flex items-center justify-center">
    <div className="max-w-4xl w-full">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Experience Showcase</h2>
        <p className="text-lg text-gray-600">A journey of growth and achievement.</p>
        
        {/* Download Resume Button */}
        <div className="mt-8">
          <a 
            href="/documents/resume.pdf" 
            download
            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-6 py-3 text-base font-bold text-white shadow-md transition-all hover:bg-blue-700 hover:scale-105"
          >
            <span className="mr-2">📄</span>
            Download Resume
          </a>
        </div>
      </div>
      {/* Timeline Container */}
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-6 top-0 h-full w-0.5 bg-gray-200 sm:left-1/2 sm:-ml-px"></div>
        
        {/* Experience Items with Company Logos */}
        
        {/* 2024 – Present: TD Bank */}
        <div className="group relative mb-12">
          <div className="flex items-center sm:flex-row">
            <div className="flex w-full items-center">
              <div className="z-10 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg border-2 border-green-100 sm:left-1/2">
                <img 
                  src="/images/companies/td-bank.png" 
                  alt="TD Bank"
                  className="h-10 w-10 object-contain"
                />
              </div>
              <div className="ml-4 sm:ml-0 sm:w-1/2 sm:pr-8">
                <div className="rounded-lg bg-gray-100 p-4 sm:bg-transparent sm:p-0">
                  <h3 className="text-xl font-semibold text-gray-900">Customer Experience Associate</h3>
                  <p className="text-md font-medium text-green-600">TD Bank, Toronto, ON</p>
                  <p className="mt-1 text-sm text-gray-500">2024 – Present</p>
                </div>
              </div>
            </div>
            <div className="hidden sm:block sm:w-1/2"></div>
          </div>
          <div className="mt-4 sm:ml-[calc(50%+2.5rem)] sm:pl-9">
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="mr-3 mt-1 text-green-600">→</span>
                <span>Provide client support, compliance checks, and financial solutions in customer-facing environments.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 mt-1 text-green-600">→</span>
                <span>Strengthened teamwork and leadership skills while delivering exceptional customer service.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 2024 (Oct – Dec): Infinite Care Services */}
        <div className="group relative mb-12">
          <div className="flex items-center flex-row-reverse sm:flex-row">
            <div className="flex w-full items-center">
              <div className="z-10 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg border-2 border-blue-100 sm:absolute sm:left-1/2 sm:-ml-8">
                <img 
                  src="/images/companies/infinite-care.png" 
                  alt="Infinite Care Services"
                  className="h-10 w-10 object-contain"
                />
              </div>
              <div className="mr-4 sm:mr-0 sm:w-1/2 sm:pl-8 sm:text-right">
                <div className="rounded-lg bg-gray-100 p-4 sm:bg-transparent sm:p-0">
                  <h3 className="text-xl font-semibold text-gray-900">Administrative Intern</h3>
                  <p className="text-md font-medium text-blue-600">Infinite Care Services, Toronto, ON</p>
                  <p className="mt-1 text-sm text-gray-500">Oct 2024 – Dec 2024</p>
                </div>
              </div>
            </div>
            <div className="hidden sm:block sm:w-1/2"></div>
          </div>
          <div className="mt-4 sm:mr-[calc(50%+2.5rem)] sm:pr-9 sm:text-right">
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start sm:flex-row sm:text-right">
                <span className="ml-3 mt-1 text-blue-600 sm:mr-3 sm:ml-0">→</span>
                <span>Managed client communications and optimized Excel workflows for better efficiency.</span>
              </li>
              <li className="flex items-start sm:flex-row sm:text-right">
                <span className="ml-3 mt-1 text-blue-600 sm:mr-3 sm:ml-0">→</span>
                <span>Introduced data-driven templates to improve reporting efficiency across departments.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 2023 – 2025: Tim Hortons */}
        <div className="group relative mb-12">
          <div className="flex items-center sm:flex-row">
            <div className="flex w-full items-center">
              <div className="z-10 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg border-2 border-orange-100">
                <img 
                  src="/images/companies/tim-hortons.png" 
                  alt="Tim Hortons"
                  className="h-10 w-10 object-contain"
                />
              </div>
              <div className="ml-4 sm:ml-0 sm:w-1/2 sm:pr-8">
                <div className="rounded-lg bg-gray-100 p-4 sm:bg-transparent sm:p-0">
                  <h3 className="text-xl font-semibold text-gray-900">Team Leader / Cashier</h3>
                  <p className="text-md font-medium text-orange-600">Tim Hortons, Toronto, ON</p>
                  <p className="mt-1 text-sm text-gray-500">2023 – 2025</p>
                </div>
              </div>
            </div>
            <div className="hidden sm:block sm:w-1/2"></div>
          </div>
          <div className="mt-4 sm:ml-[calc(50%+2.5rem)] sm:pl-9">
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="mr-3 mt-1 text-orange-600">→</span>
                <span>Supervised daily operations, trained staff, and improved operational efficiency.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 mt-1 text-orange-600">→</span>
                <span>Developed leadership and problem-solving skills under high-pressure settings.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 2021 – 2022: Tata Consultancy Services */}
        <div className="group relative mb-12">
          <div className="flex items-center flex-row-reverse sm:flex-row">
            <div className="flex w-full items-center">
              <div className="z-10 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg border-2 border-purple-100 sm:absolute sm:left-1/2 sm:-ml-8">
                <img 
                  src="/images/companies/tcs.png" 
                  alt="Tata Consultancy Services"
                  className="h-10 w-10 object-contain"
                />
              </div>
              <div className="mr-4 sm:mr-0 sm:w-1/2 sm:pl-8 sm:text-right">
                <div className="rounded-lg bg-gray-100 p-4 sm:bg-transparent sm:p-0">
                  <h3 className="text-xl font-semibold text-gray-900">Assistant System Engineer</h3>
                  <p className="text-md font-medium text-purple-600">Tata Consultancy Services, Bengaluru, India</p>
                  <p className="mt-1 text-sm text-gray-500">Jan 2021 – Oct 2022</p>
                </div>
              </div>
            </div>
            <div className="hidden sm:block sm:w-1/2"></div>
          </div>
          <div className="mt-4 sm:mr-[calc(50%+2.5rem)] sm:pr-9 sm:text-right">
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start sm:flex-row-reverse sm:text-right">
                <span className="ml-3 mt-1 text-purple-600 sm:mr-3 sm:ml-0">→</span>
                <span>Performed SQL queries, bug resolution, and PeopleCode migration.</span>
              </li>
              <li className="flex items-start sm:flex-row-reverse sm:text-right">
                <span className="ml-3 mt-1 text-purple-600 sm:mr-3 sm:ml-0">→</span>
                <span>Improved report generation speed by 30% through optimized scripts and mentored junior team members.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 2020: Wonderslate Technologies */}
        <div className="group relative mb-12">
          <div className="flex items-center sm:flex-row">
            <div className="flex w-full items-center">
              <div className="z-10 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg border-2 border-indigo-100">
                <img 
                  src="/images/companies/wonderslate.png" 
                  alt="Wonderslate Technologies"
                  className="h-10 w-10 object-contain"
                />
              </div>
              <div className="ml-4 sm:ml-0 sm:w-1/2 sm:pr-8">
                <div className="rounded-lg bg-gray-100 p-4 sm:bg-transparent sm:p-0">
                  <h3 className="text-xl font-semibold text-gray-900">Android Developer Intern</h3>
                  <p className="text-md font-medium text-indigo-600">Wonderslate Technologies, Bengaluru, India</p>
                  <p className="mt-1 text-sm text-gray-500">2020 (5 months)</p>
                </div>
              </div>
            </div>
            <div className="hidden sm:block sm:w-1/2"></div>
          </div>
          <div className="mt-4 sm:ml-[calc(50%+2.5rem)] sm:pl-9">
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="mr-3 mt-1 text-indigo-600">→</span>
                <span>Developed Android app features using Java & XML and enhanced UI/UX.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 mt-1 text-indigo-600">→</span>
                <span>Optimized app performance and collaborated with senior developers.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 2019: Curve Organisation */}
        <div className="group relative">
          <div className="flex items-center flex-row-reverse sm:flex-row">
            <div className="flex w-full items-center">
              <div className="z-10 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg border-2 border-teal-100 sm:absolute sm:left-1/2 sm:-ml-8">
                <img 
                  src="/images/companies/curve-org.png" 
                  alt="Curve Organisation"
                  className="h-10 w-10 object-contain"
                />
              </div>
              <div className="mr-4 sm:mr-0 sm:w-1/2 sm:pl-8 sm:text-right">
                <div className="rounded-lg bg-gray-100 p-4 sm:bg-transparent sm:p-0">
                  <h3 className="text-xl font-semibold text-gray-900">Web Developer Intern</h3>
                  <p className="text-md font-medium text-teal-600">Curve Organisation, Bengaluru, India</p>
                  <p className="mt-1 text-sm text-gray-500">2019 (2 months)</p>
                </div>
              </div>
            </div>
            <div className="hidden sm:block sm:w-1/2"></div>
          </div>
          <div className="mt-4 sm:mr-[calc(50%+2.5rem)] sm:pr-9 sm:text-right">
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start sm:flex-row-reverse sm:text-right">
                <span className="ml-3 mt-1 text-teal-600 sm:mr-3 sm:ml-0">→</span>
                <span>Built web applications with HTML, Bootstrap, PHP, and JavaScript.</span>
              </li>
              <li className="flex items-start sm:flex-row-reverse sm:text-right">
                <span className="ml-3 mt-1 text-teal-600 sm:mr-3 sm:ml-0">→</span>
                <span>Delivered responsive and user-friendly websites for clients.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</ScrollReveal>

      {/* === UPDATED CONTACT SECTION WITH FORM === */}
      <ScrollReveal>
        <section id="contact" className="px-6 py-20 flex items-center justify-center bg-gray-50">
          <div className="max-w-2xl w-full text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Contact Me</h2>
            <p className="text-lg text-gray-600 mb-8">
              I'm always open to discussing new projects, creative ideas, or opportunities 
              to be part of your vision. Feel free to reach out!
            </p>
            
            <ContactForm />
          </div>
        </section>
      </ScrollReveal>

      {/* === FOOTER === */}
{/* === FOOTER WITH SOCIAL ICONS === */}
      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-600">© 2024 Tenzin Rinchen. All rights reserved.</p>
            
            <div className="flex items-center gap-6">
              <a 
                href="https://linkedin.com/in/tenzin-rinchen" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
              
              <a 
                href="https://github.com/tenrin" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}