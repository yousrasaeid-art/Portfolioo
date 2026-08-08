import React, { useState, useEffect } from 'react';

const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const LinkedinIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);

const WhatsAppIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle">
        <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
);

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'portfolio', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 60,
        behavior: 'smooth',
      });
    }
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'portfolio', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  const projects = [
    { 
        id: 1, 
        title: 'Olist E-Commerce Analysis', 
        tech: 'Excel, Power BI', 
        image: 'https://placehold.co/600x400/2563eb/ffffff?text=E-Commerce+Analysis',
        description: 'Cleaned and modeled data from 9 tables. Created an interactive Power BI dashboard and built a sales forecasting model to help anticipate future demand and optimize shipping delays.',
        images: [
            'https://placehold.co/800x500/2563eb/ffffff?text=Dashboard+View+1',
            'https://placehold.co/800x500/1e40af/ffffff?text=Data+Model'
        ],
        link: '#'
    },
    { 
        id: 2, 
        title: 'Online Retail Customer Segmentation', 
        tech: 'Python, SQL, Power BI', 
        image: 'https://placehold.co/600x400/7c3aed/ffffff?text=Customer+Segmentation',
        description: 'Applied data mining techniques, RFM analysis, and K-Means clustering using Python and SQL to segment customers for targeted marketing campaigns, visualized through Power BI dashboards.',
        images: [
            'https://placehold.co/800x500/7c3aed/ffffff?text=Clustering+Results',
            'https://placehold.co/800x500/5b21b6/ffffff?text=Marketing+Dashboard'
        ],
        link: '#'
    },
    { 
        id: 3, 
        title: 'Marketing Strategy - Ideal Customer Profiles', 
        tech: 'SQL, ETL Tools, Power BI, Tableau', 
        image: 'https://placehold.co/600x400/059669/ffffff?text=Marketing+Strategy',
        description: 'Identified key customer types and built robust ETL pipelines to consolidate multi-source data, presenting actionable business insights via Power BI and Tableau dashboards.',
        images: [
            'https://placehold.co/800x500/059669/ffffff?text=Tableau+Viz'
        ],
        link: '#'
    },
    { 
        id: 4, 
        title: 'Adventure Works BI Dashboard', 
        tech: 'Power BI, DAX', 
        image: 'https://placehold.co/600x400/db2777/ffffff?text=BI+Dashboard',
        description: 'Built a comprehensive star schema data model and implemented complex DAX measures for advanced time intelligence, year-over-year growth, and product performance tracking.',
        images: [
            'https://placehold.co/800x500/db2777/ffffff?text=Executive+Summary',
            'https://placehold.co/800x500/9d174d/ffffff?text=Product+Details'
        ],
        link: '#'
    },
    { 
        id: 5, 
        title: 'Superstore Dashboard', 
        tech: 'Tableau', 
        image: 'https://placehold.co/600x400/ea580c/ffffff?text=Superstore+Sales',
        description: 'Visualized sales, inventory, and customer trends over a 4-year period, highlighting geographical distribution and identifying unprofitable sub-categories.',
        images: [
            'https://placehold.co/800x500/ea580c/ffffff?text=Profit+Map',
            'https://placehold.co/800x500/c2410c/ffffff?text=Time+Series+Analysis'
        ],
        link: '#'
    },
  ];

  const skills = [
    'SQL', 'Python (Pandas, NumPy)', 'Power BI', 'Tableau', 'Data Modeling', 
    'DAX', 'ETL Pipelines', 'Excel', 'Statistics', 'Business Intelligence'
  ];

  const email = "abdelrahmansaadeldien96@gmail.com";
  const phone = "01090751724";

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans selection:bg-blue-200">
      <nav className="fixed w-full bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100 shadow-sm transition-all duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 cursor-pointer" onClick={() => scrollToSection('home')}>
              <span className="text-xl font-bold tracking-tighter text-blue-600">Abdelrahman SaadEldien</span>
            </div>

            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                    activeSection === link.id ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 hover:text-blue-600 focus:outline-none"
              >
                {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-100 shadow-lg absolute w-full">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                    activeSection === link.id ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <main className="pt-16">
        <section id="home" className="min-h-[90vh] flex items-center justify-center bg-gradient-to-b from-white to-gray-50 px-4 py-20 lg:py-0">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 text-center lg:text-left">
                <div className="inline-block p-2 bg-blue-100 text-blue-700 rounded-full mb-6 animate-bounce">
                    <span className="text-2xl">📊</span>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 mb-4">
                  Hi there, I am <span className="text-blue-600">Abdelrahman</span>.
                </h1>
                <h2 className="text-2xl md:text-3xl font-medium text-gray-600 mb-6">
                  A Data Analyst & Power BI Developer.
                </h2>
                <p className="text-lg text-gray-500 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  I specialize in turning raw data into strategic <span className="font-semibold text-gray-700">Business Intelligence</span>. Leveraging advanced <span className="font-semibold text-gray-700">Power BI</span> dashboards, robust <span className="font-semibold text-gray-700">Data Modeling</span>, and deep analytical insights, I empower stakeholders to drive operational efficiency and make high-impact, data-driven decisions.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <button 
                    onClick={() => scrollToSection('portfolio')}
                    className="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                  >
                    View my work
                  </button>
                  <button 
                    onClick={() => scrollToSection('about')}
                    className="w-full sm:w-auto px-8 py-3 bg-white text-gray-700 font-semibold rounded-lg shadow-sm border border-gray-200 hover:bg-gray-50 hover:shadow transition-all duration-300"
                  >
                    More about me
                  </button>
                </div>
            </div>

            <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
                <div className="relative w-72 h-80 sm:w-80 sm:h-96 lg:w-96 lg:h-[420px]">
                    <div className="absolute inset-0 bg-blue-200 rounded-2xl blur-2xl opacity-30"></div>
                    <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-gray-100">
                        <img 
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" 
                            alt="Abdelrahman SaadEldien" 
                            className="w-full h-full object-cover object-top transform hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-20 bg-white px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-16 text-gray-900 relative inline-block left-1/2 -translate-x-1/2">
              About Me
              <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-600 rounded mt-2 transform translate-y-3"></span>
            </h2>
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-gray-800">Professional Background</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  I am a results-driven Data Analyst based in Giza, Egypt, with a strong academic foundation in economics and business from South Valley University. My expertise lies in designing seamless ETL pipelines, complex data modeling, and creating powerful interactive business intelligence tools.
                </p>
                <div className="pl-4 border-l-4 border-blue-600 bg-blue-50/50 p-4 rounded-r-lg shadow-sm hover:shadow-md transition-shadow">
                    <h4 className="font-bold text-gray-900 flex items-center gap-2 mb-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                            <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
                        </svg>
                        Data Analyst at CRC Dorra
                    </h4>
                    <p className="text-sm text-blue-600 font-medium mb-2">June 2024 - Present</p>
                    <p className="text-gray-700 text-sm leading-relaxed">
                        In my current role at CRC Dorra, I specialize in data extraction, transformation, and visually presenting data using SQL, Python, and Power BI tools. I build interactive dashboards and automated processes that enhance reporting efficiency, reduce operational overhead, and support senior management with precise business intelligence.
                    </p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                    <h4 className="text-xl font-bold text-gray-800 mb-4">Technical Expertise</h4>
                    <div className="flex flex-wrap gap-2">
                        {skills.map(tech => (
                            <span key={tech} className="px-3 py-2 bg-white border border-gray-200 text-gray-700 text-sm rounded-lg font-medium hover:border-blue-300 hover:text-blue-700 transition-colors shadow-sm cursor-default">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
                
                <div className="p-6 bg-blue-50 rounded-xl border border-blue-100">
                    <h4 className="text-lg font-semibold text-blue-900 mb-2">Education & Training</h4>
                    <ul className="text-blue-800 text-sm space-y-2 list-disc list-inside">
                        <li>Power BI Development Track - ITI (2023)</li>
                        <li>B.Sc. Commerce (Economics Major) - South Valley University</li>
                        <li>Data Analysis Professional Certificate - edX</li>
                        <li>FWD Challenger & Professional Track - Udacity</li>
                    </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="portfolio" className="py-20 bg-gray-50 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-16 text-gray-900 relative inline-block left-1/2 -translate-x-1/2">
              Featured Projects
              <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-600 rounded mt-2 transform translate-y-3"></span>
            </h2>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <div 
                  key={project.id} 
                  onClick={() => setSelectedProject(project)}
                  className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group flex flex-col cursor-pointer transform hover:-translate-y-1"
                >
                  <div className="relative overflow-hidden h-48">
                    <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/20 transition-colors duration-300 flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 text-white font-semibold bg-blue-600 px-4 py-2 rounded-lg transition-opacity duration-300">View Details</span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                        <h3 className="text-xl font-bold text-gray-800 mb-3 leading-tight group-hover:text-blue-600 transition-colors">{project.title}</h3>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {project.tech.split(', ').map(t => (
                                <span key={t} className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded">
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <div 
              className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
              onClick={() => setSelectedProject(null)}
            ></div>
            
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col animate-in fade-in zoom-in-95 duration-200">
              <div className="sticky top-0 bg-white/95 backdrop-blur z-10 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-2xl font-bold text-gray-900 pr-8">{selectedProject.title}</h3>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                >
                  <CloseIcon />
                </button>
              </div>

              <div className="p-6 space-y-8">
                <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.split(', ').map(t => (
                        <span key={t} className="px-3 py-1 bg-blue-50 text-blue-700 text-sm font-semibold rounded-full border border-blue-100">
                            {t}
                        </span>
                    ))}
                </div>

                <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Project Overview</h4>
                    <p className="text-gray-600 leading-relaxed text-lg">
                        {selectedProject.description}
                    </p>
                </div>

                <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-4">Gallery & Dashboards</h4>
                    <div className="space-y-6">
                        {selectedProject.images.map((img, index) => (
                            <img 
                                key={index} 
                                src={img} 
                                alt={`${selectedProject.title} screenshot ${index + 1}`} 
                                className="w-full rounded-xl border border-gray-200 shadow-sm"
                            />
                        ))}
                    </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <section id="contact" className="py-20 bg-white px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8 text-gray-900 relative inline-block">
              Let's Connect
              <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-600 rounded mt-2 transform translate-y-3"></span>
            </h2>
            <p className="text-gray-600 text-lg mb-10 max-w-2xl mx-auto">
              I am always open to discussing data analytics opportunities, business intelligence dashboards, or any data-driven projects. Feel free to reach out via Email, WhatsApp, or LinkedIn!
            </p>
            
            <div className="flex justify-center gap-6 mb-12">
                <a href={`https://wa.me/20${phone}`} target="_blank" rel="noreferrer" title="WhatsApp Me" className="p-4 bg-gray-50 rounded-full text-gray-600 hover:text-green-600 hover:bg-green-50 transition-all duration-300 hover:shadow-md transform hover:-translate-y-1">
                    <WhatsAppIcon />
                </a>
                <a href={`mailto:${email}`} title="Email Me" className="p-4 bg-gray-50 rounded-full text-gray-600 hover:text-red-500 hover:bg-red-50 transition-all duration-300 hover:shadow-md transform hover:-translate-y-1">
                    <MailIcon />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" title="LinkedIn Profile" className="p-4 bg-gray-50 rounded-full text-gray-600 hover:text-blue-700 hover:bg-blue-50 transition-all duration-300 hover:shadow-md transform hover:-translate-y-1">
                    <LinkedinIcon />
                </a>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a href={`mailto:${email}`} className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-gray-900 text-white font-semibold rounded-lg shadow-lg hover:bg-800 hover:shadow-xl transition-all duration-300">
                    <MailIcon /> Send an Email
                </a>
                <a href={`https://wa.me/20${phone}`} target="_blank" rel="noreferrer" className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-green-600 text-white font-semibold rounded-lg shadow-lg hover:bg-green-700 hover:shadow-xl transition-all duration-300">
                    <WhatsAppIcon /> WhatsApp Message
                </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-400 py-8 text-center border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4">
            <p className="mb-2">Designed & Built for Abdelrahman SaadEldien</p>
            <p className="text-sm text-gray-500">© {new Date().getFullYear()} All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
