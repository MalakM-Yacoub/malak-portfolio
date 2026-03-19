import React, { useState, useEffect, useRef } from 'react';
import profileImage from './assets/Malak.jpeg';
import { 
  Menu, X, ChevronRight, Github, Linkedin, Mail, Phone, 
  Database, LineChart, FileText, PieChart, ExternalLink, 
  Award, Quote, GraduationCap, Briefcase, Code, MapPin
} from 'lucide-react';

// --- CUSTOM HOOK FOR SCROLL ANIMATIONS ---
const useScrollReveal = (threshold = 0.1) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const currentRef = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(currentRef); // Run once
        }
      },
      { threshold }
    );

    if (currentRef) observer.observe(currentRef);
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [threshold]);

  return [ref, isVisible];
};

// --- ANIMATED COMPONENT WRAPPER ---
const Reveal = ({ children, direction = 'up', delay = 0, className = '' }) => {
  const [ref, isVisible] = useScrollReveal();
  
  const getTransform = () => {
    switch(direction) {
      case 'up': return 'translateY(50px)';
      case 'down': return 'translateY(-50px)';
      case 'left': return 'translateX(-50px)';
      case 'right': return 'translateX(50px)';
      default: return 'translateY(50px)';
    }
  };

  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate(0)' : getTransform(),
        transition: `all 0.8s cubic-bezier(0.17, 0.55, 0.55, 1) ${delay}s`
      }}
      className={className}
    >
      {children}
    </div>
  );
};

// --- DATA FROM PDF ---
const DATA = {
  personal: {
    name: "Malak Mohamed",
    title: "Data Scientist",
    slogan: "When outdated data blocks decisions, I bring clarity that moves projects forward.",
    about: "Hello, I'm Malak, a data analyst who turns complexity into clarity. With one year of hands-on experience, I focus on transforming raw data into meaningful insights and making information simple and actionable. My journey started with curiosity about how data drives decisions, which grew into a passion for uncovering insights and presenting them in ways that create real value. I am motivated by a constant curiosity for learning and improving - for me, data analysis is more than numbers, it's problem-solving, storytelling, and unlocking opportunities that help people move forward with confidence.",
    email: "malakm.yacoub@gmail.com",
    phone: "+02 01143762027",
    linkedin: "https://www.linkedin.com/in/malak-mohamed-yacoub/"
  },
  education: [
    {
      degree: "Bachelor of Computer Science",
      institution: "Ahram Canadian University (ACU)",
      year: "2023 - 2027",
      details: "Currently in 3rd year."
    },
    {
      degree: "High School Diploma",
      institution: "Alsayda Khdija",
      year: "2022",
      details: ""
    }
  ],
  skills: {
    technical: ["Data cleaning & preparation", "Excel Sheets", "Python", "Exploratory data analysis", "Data visualization", "Power BI"],
    soft: ["Communication", "Problem solving", "Adaptability", "Time management", "Team work", "Attention to detail"]
  },
  experience: [
    {
      role: "Data Science Trainee",
      company: "DEPI (Digital Egypt Pioneers Initiative)",
      date: "Nov 2025 – June 2026", 
      description: "Completing an intensive 220-hour Data Science program covering the full data science lifecycle including SQL, Python, machine learning, MLOps, NLP, and data visualization."
    },
    {
      role: "Data Analysis Intern",
      company: "NTI (National Telecommunication Institute)",
      date: "Jul 2025 – Aug 2025", 
      description: "Covered Excel, Data Cleaning, Python, Power BI, and Machine Learning Models."
    },
    {
      role: " MINT by EGBANK Ambassadors Program",
      company: " iCareer & EGBANK",
      date: "Jul 2025 – Aug 2025", 
      description: "Covered Excel, Data Cleaning, Python, Power BI, and Machine Learning Models."
    }


  ],
  services: [
    { title: "Data Cleaning", icon: <Database size={32}/>, desc: "Structuring and preparing raw data for accurate modeling." },
    { title: "Data Analysis", icon: <LineChart size={32}/>, desc: "Extracting meaningful insights to drive strategic decisions." },
    { title: "Reporting", icon: <FileText size={32}/>, desc: "Creating comprehensive, actionable reports for stakeholders." },
    { title: "Data Visualization", icon: <PieChart size={32}/>, desc: "Building intuitive dashboards using Power BI and Python." }
  ],
  projects: [
    {
      title: "Moodenomics",
      role: "Data Analyst",
      team: "Ahmed Talaat, Malak Mohamed Esmail, Rosette Atteya",
      tools: ["Python", "Machine Learning", "Statistical Analysis"],
      challenge: "How does the frequency and manner of social media use relate to mental health problems, considering factors like age?",
      description: "Collected & cleaned survey data on demographics, usage habits, and emotional health. Explored patterns linking screen time to mood & stress.",
      result: "Revealed how social media habits shape mental well-being & emotional balance through an interactive dashboard.",
      image: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      githubLink: "#", // Replace with actual links
      demoLink: "#"
    },
    {
      title: "Zooba Finder - EV Range Predictor",
      role: "Data Scientist / Analyst",
      team: "Individual / Supervised by Dr. Donia Ghars",
      tools: ["Power BI", "Random Forest", "Data Engineering"],
      challenge: "Consumers are confused by battery capacities (kWh) and real-world ranges across different electric vehicle body types.",
      description: "Cleaned and prepared 470+ EV records. Engineered new features such as car footprint, body ratio, and charging rate. Applied multiple ML models.",
      result: "Simplified EV comparisons and highlighted key factors influencing range (battery, efficiency, brand) via a Power BI dashboard.",
      image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      githubLink: "#", // Replace with actual links
      demoLink: "#"
    }
  ],
  achievements: [
    { name: "Top Performer Award", provider: "DEPI Initiative", year: "2025", desc: "Recognized for outstanding model accuracy during the intensive data science bootcamp." },
    { name: "Excellence in Analytics", provider: "Ahram Canadian University", year: "2024", desc: "Awarded for the highest grade in the Exploratory Data Analysis module." }
  ],
  // testimonials: [
  //   { text: "Malak has an incredible ability to look at a messy dataset and instantly see the story hidden within it. A true asset to any data team.", author: "Dr. Donia Ghars", relation: "Project Supervisor" },
  //   { text: "Her dedication to cleaning and prepping data makes the modeling phase significantly smoother. Highly detail-oriented.", author: "Ahmed Talaat", relation: "Collaborator on Moodenomics" }
  // ]
};

// --- MAIN APPLICATION ---
export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ["About", "Experience", "Services", "Projects", "Contact"];

  const scrollToSection = (id) => {
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-900 text-stone-300 font-sans selection:bg-rose-900 selection:text-white overflow-x-hidden">
      
      {/* --- NAVIGATION --- */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-stone-950/90 backdrop-blur-md shadow-lg py-4 border-b border-stone-800' : 'bg-transparent py-6'}`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <span className="text-2xl font-black tracking-tighter text-rose-700 uppercase">Malak<span className="text-stone-50">.</span></span>
          
          <div className="hidden md:flex gap-8 font-medium text-sm tracking-wide text-stone-300">
            {navLinks.map((link) => (
              <button key={link} onClick={() => scrollToSection(link)} className="hover:text-rose-500 transition-colors uppercase">
                {link}
              </button>
            ))}
          </div>

          <button className="md:hidden text-stone-50" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-stone-950 shadow-lg border-t border-stone-800 py-4 px-6 flex flex-col gap-4 md:hidden">
            {navLinks.map((link) => (
              <button key={link} onClick={() => scrollToSection(link)} className="text-left font-medium text-lg text-stone-300 hover:text-rose-500 uppercase">
                {link}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* --- 1. COVER / HERO --- */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-stone-950 text-stone-50">
        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-rose-900 skew-x-12 translate-x-32 opacity-10"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-rose-900 opacity-20 blur-3xl"></div>

        <div className="max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
          <Reveal direction="left">
            <h2 className="text-rose-500 font-medium tracking-widest uppercase mb-4">{DATA.personal.title}</h2>
            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6 uppercase tracking-tight text-stone-50">
              {DATA.personal.name.split(' ')[0]} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-stone-300 to-rose-500">
                {DATA.personal.name.split(' ')[1]}
              </span>
            </h1>
            <p className="text-lg md:text-xl text-stone-400 mb-10 max-w-lg leading-relaxed border-l-4 border-rose-700 pl-4">
              "{DATA.personal.slogan}"
            </p>
            <div className="flex gap-4">
              <button onClick={() => scrollToSection('projects')} className="bg-rose-800 text-stone-50 px-8 py-4 font-bold tracking-wide uppercase hover:bg-rose-700 transition-colors flex items-center gap-2">
                View Work <ChevronRight size={20} />
              </button>
              <button onClick={() => scrollToSection('contact')} className="border border-stone-600 text-stone-300 px-8 py-4 font-bold tracking-wide uppercase hover:border-rose-700 hover:text-rose-500 transition-colors">
                Contact Me
              </button>
            </div>
          </Reveal>
          
          <Reveal direction="right" delay={0.2} className="relative hidden md:block">
            <div className="aspect-[4/5] bg-stone-900 rounded-t-full overflow-hidden border-8 border-stone-800 relative">
              {/* Image Placeholder */}
              {/* <div className="absolute inset-0 flex items-center justify-center text-stone-800"> */}
                {/* <span className="font-bold tracking-widest uppercase rotate-90 opacity-40 text-6xl">Photo</span> */}
              {/* </div> */}
              <img 
                src={profileImage}
                alt="Malak Mohamed" 
                className="w-full h-full object-cover mix-blend-luminosity opacity-60 hover:opacity-100 hover:mix-blend-normal transition-all duration-700"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* --- 2. ABOUT ME & 4. SKILLS --- */}
      <section id="about" className="py-24 bg-stone-900">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-16">
          <Reveal direction="up" className="md:col-span-7">
            <h2 className="text-4xl font-black uppercase text-stone-50 mb-8 border-b-2 border-rose-700 inline-block pb-2">About Me</h2>
            <p className="text-lg text-stone-400 leading-relaxed mb-8">
              {DATA.personal.about}
            </p>
            <div className="grid grid-cols-2 gap-6 p-6 bg-stone-950 border border-stone-800 shadow-sm rounded-sm">
              <div>
                <h3 className="font-bold uppercase text-rose-500 mb-4 flex items-center gap-2"><Code size={18}/> Technical Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {DATA.skills.technical.map(skill => (
                    <span key={skill} className="bg-stone-800 text-stone-300 px-3 py-1 text-sm font-medium border border-stone-700">{skill}</span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-bold uppercase text-rose-500 mb-4 flex items-center gap-2"><Briefcase size={18}/> Soft Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {DATA.skills.soft.map(skill => (
                    <span key={skill} className="bg-rose-950 text-rose-300 px-3 py-1 text-sm font-medium border border-rose-900">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* --- 3. EDUCATION --- */}
          <Reveal direction="left" delay={0.2} className="md:col-span-5 bg-stone-950 border border-stone-800 text-stone-50 p-10 relative overflow-hidden rounded-sm">
            <div className="absolute top-0 right-0 p-8 opacity-5"><GraduationCap size={120} /></div>
            <h2 className="text-3xl font-black uppercase mb-8 relative z-10 text-rose-500">Education</h2>
            <div className="space-y-8 relative z-10">
              {DATA.education.map((edu, idx) => (
                <div key={idx} className="relative pl-6 border-l border-rose-800">
                  <div className="absolute w-3 h-3 bg-rose-500 rounded-full -left-[6.5px] top-1.5"></div>
                  <h4 className="font-bold text-xl">{edu.degree}</h4>
                  <p className="text-rose-400 font-medium my-1">{edu.institution}</p>
                  <p className="text-sm text-rose-300 bg-rose-950/50 inline-block px-2 py-1 mb-2 border border-rose-900/50">{edu.year}</p>
                  {edu.details && <p className="text-sm text-stone-400">{edu.details}</p>}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* --- 5. WORK EXPERIENCE --- */}
      <section id="experience" className="py-24 bg-stone-950 border-y border-stone-800">
        <div className="max-w-4xl mx-auto px-6">
          <Reveal>
            <h2 className="text-4xl font-black uppercase text-center text-stone-50 mb-16">Work Experience</h2>
          </Reveal>
          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-stone-700 before:to-transparent">
            {DATA.experience.map((exp, idx) => (
              <Reveal key={idx} direction={idx % 2 === 0 ? 'right' : 'left'} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-stone-950 bg-rose-800 text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow absolute left-0 md:left-1/2 transform -translate-x-1/2 z-10">
                  <Briefcase size={16} />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-stone-900 p-6 border border-stone-800 shadow-sm hover:border-stone-700 transition-colors ml-16 md:ml-0 rounded-sm">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                    <h3 className="font-black text-xl text-stone-50 uppercase">{exp.role}</h3>
                  </div>
                  <h4 className="text-rose-500 font-bold mb-3">{exp.company}</h4>
                  <span className="inline-block px-3 py-1 bg-rose-950/50 border border-rose-900/50 text-rose-400 text-xs font-bold uppercase tracking-wider mb-4">{exp.date}</span>
                  <p className="text-stone-400 text-sm leading-relaxed">{exp.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- 6. OFFERED SERVICES --- */}
      <section id="services" className="py-24 bg-stone-900 text-stone-50">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className="text-rose-600 font-bold tracking-widest uppercase mb-2">Expertise</h2>
              <h3 className="text-4xl md:text-5xl font-black uppercase">Offered Services</h3>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DATA.services.map((service, idx) => (
              <Reveal key={idx} delay={idx * 0.1} direction="up" className="bg-stone-950 p-8 border border-stone-800 hover:border-rose-800 transition-colors group rounded-sm">
                <div className="text-rose-600 mb-6 group-hover:scale-110 group-hover:text-rose-500 transition-all origin-left">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold uppercase mb-4 text-stone-100">{service.title}</h4>
                <p className="text-stone-400 text-sm leading-relaxed">{service.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- 7. PROJECTS --- */}
      <section id="projects" className="py-24 bg-stone-950">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <h2 className="text-4xl font-black uppercase text-stone-50 mb-16 border-b-2 border-rose-800 inline-block pb-2">Featured Projects</h2>
          </Reveal>
          
          <div className="space-y-24">
            {DATA.projects.map((project, idx) => (
              <Reveal key={idx} direction="up" className="grid md:grid-cols-2 gap-10 items-center">
                <div className={`overflow-hidden border border-stone-800 shadow-lg rounded-sm ${idx % 2 === 1 ? 'md:order-2' : ''}`}>
                  <div className="aspect-video relative group">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 hover:opacity-100" />
                    <div className="absolute inset-0 bg-stone-900/40 mix-blend-multiply pointer-events-none group-hover:bg-transparent transition-colors"></div>
                  </div>
                </div>
                
                <div className={`${idx % 2 === 1 ? 'md:order-1' : ''}`}>
                  <h3 className="text-3xl font-black uppercase text-stone-50 mb-2">{project.title}</h3>
                  <p className="text-rose-500 font-bold mb-6">{project.role} &bull; <span className="text-stone-500 font-medium text-sm">{project.team}</span></p>
                  
                  <div className="mb-6">
                    <h4 className="text-xs font-black uppercase text-stone-500 tracking-widest mb-2">The Challenge</h4>
                    <p className="text-stone-400 text-sm italic border-l-2 border-stone-700 pl-3">"{project.challenge}"</p>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="text-xs font-black uppercase text-stone-500 tracking-widest mb-2">Description & Result</h4>
                    <p className="text-stone-300 text-sm mb-4">{project.description}</p>
                    <p className="text-stone-200 font-bold text-sm bg-stone-900 p-4 border-l-4 border-rose-800 rounded-r-sm shadow-inner">{project.result}</p>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tools.map(tool => (
                      <span key={tool} className="text-xs font-bold px-3 py-1 bg-stone-800 text-stone-300 border border-stone-700 rounded-sm">{tool}</span>
                    ))}
                  </div>

                  {/* Circular Button Links */}
                  <div className="flex gap-4">
                    <a href={project.githubLink} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border-2 border-stone-700 flex items-center justify-center text-stone-400 hover:border-rose-600 hover:text-rose-500 hover:bg-rose-950/30 transition-all group" title="View Source Code">
                      <Github size={20} className="group-hover:scale-110 transition-transform" />
                    </a>
                    <a href={project.demoLink} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border-2 border-stone-700 flex items-center justify-center text-stone-400 hover:border-rose-600 hover:text-rose-500 hover:bg-rose-950/30 transition-all group" title="View Interactive Demo">
                      <ExternalLink size={20} className="group-hover:scale-110 transition-transform" />
                    </a>
                  </div>

                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- 8. ACHIEVEMENTS & 9. TESTIMONIALS (MOCKED) --- */}
      <section className="py-24 bg-rose-950 text-stone-50 overflow-hidden relative border-t border-rose-900">
        {/* Decorative elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-[40px] border-rose-900/30 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-6xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-16">
          
          {/* Achievements */}
          <Reveal direction="left">
            <h2 className="text-3xl font-black uppercase mb-10 flex items-center gap-3"><Award className="text-rose-400"/> Achievements</h2>
            <div className="space-y-6">
              {DATA.achievements.map((ach, idx) => (
                <div key={idx} className="bg-stone-950/50 p-6 border border-rose-900/50 rounded-sm">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-stone-50">{ach.name}</h3>
                    <span className="text-rose-300 font-bold text-sm bg-rose-950 px-2 py-1 border border-rose-800">{ach.year}</span>
                  </div>
                  <p className="text-rose-200 text-sm mb-2 font-medium">{ach.provider}</p>
                  <p className="text-stone-300 text-sm">{ach.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Testimonials
          <Reveal direction="right" delay={0.2}>
            <h2 className="text-3xl font-black uppercase mb-10 flex items-center gap-3"><Quote className="text-rose-400"/> Testimonials</h2>
            <div className="space-y-6">
              {DATA.testimonials.map((test, idx) => (
                <div key={idx} className="bg-stone-900 text-stone-300 p-6 border-l-4 border-rose-700 shadow-lg">
                  <p className="italic text-stone-400 mb-6 relative z-10">"{test.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-stone-800 border border-stone-700 rounded-full flex items-center justify-center font-bold text-stone-300 uppercase">
                      {test.author.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-stone-100 uppercase">{test.author}</h4>
                      <p className="text-xs text-rose-500 font-bold">{test.relation}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal> */}

        </div>
      </section>

      {/* --- 10. CONTACT INFORMATION --- */}
      <section id="contact" className="py-24 bg-stone-900 relative">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Reveal direction="up">
            <h2 className="text-5xl font-black uppercase text-stone-50 mb-6">Let's Collaborate</h2>
            <p className="text-xl text-stone-400 mb-12 max-w-2xl mx-auto">
              Ready to create impact with data? Let's connect and uncover the insights hidden in your datasets.
            </p>
            
            <div className="flex flex-col md:flex-row justify-center gap-6 mb-16">
              <a href={`mailto:${DATA.personal.email}`} className="flex items-center justify-center gap-3 bg-rose-800 text-white px-8 py-4 font-bold uppercase hover:bg-rose-700 transition-colors shadow-lg rounded-sm">
                <Mail size={20} /> Email Me
              </a>
              <a href={DATA.personal.linkedin} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 bg-stone-950 text-stone-100 border border-stone-700 px-8 py-4 font-bold uppercase hover:border-rose-700 hover:text-rose-500 transition-colors rounded-sm">
                <Linkedin size={20} /> LinkedIn
              </a>
            </div>

            <div className="grid md:grid-cols-3 gap-8 text-left border-t border-stone-800 pt-16">
              <div>
                <h4 className="font-bold uppercase text-rose-600 mb-2 text-sm flex items-center gap-2"><Phone size={16}/> Phone</h4>
                <p className="text-stone-300 font-medium">{DATA.personal.phone}</p>
              </div>
              <div>
                <h4 className="font-bold uppercase text-rose-600 mb-2 text-sm flex items-center gap-2"><Mail size={16}/> Email</h4>
                <p className="text-stone-300 font-medium">{DATA.personal.email}</p>
              </div>
              <div>
                <h4 className="font-bold uppercase text-rose-600 mb-2 text-sm flex items-center gap-2"><MapPin size={16}/> Location</h4>
                <p className="text-stone-300 font-medium">Cairo, Egypt</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-500 py-8 text-center text-sm font-medium uppercase tracking-wider border-t border-stone-800">
        <p>&copy; {new Date().getFullYear()} {DATA.personal.name}. All rights reserved.</p>
      </footer>

    </div>
  );
}