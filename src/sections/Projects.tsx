import { useState } from 'react';
import { 
  Folder, 
  ExternalLink, 
  Github, 
  Database, 
  Brain,
  Gamepad2,
  ShoppingBag,
  Mail,
  Stethoscope,
  Building2,
  Users
} from 'lucide-react';

const projects = [
  {
    title: 'Triage Medical',
    description: 'Medical triage system based on Mamdani fuzzy logic, capable of estimating patient severity level from multiple clinical parameters with an intuitive GUI.',
    technologies: ['Python', 'NumPy', 'scikit-fuzzy', 'Matplotlib', 'Tkinter'],
    icon: Stethoscope,
    color: '#00d4ff',
    category: 'AI/ML',
    github: 'https://github.com/zahracha1',
    demo: null
  },
  {
    title: 'Vente DW',
    description: 'Data warehouse for decision support applying Business Intelligence concepts with multidimensional modeling, ETL processes, and KPI dashboards.',
    technologies: ['Python', 'Pandas', 'PostgreSQL', 'SQLAlchemy', 'pygramETL', 'Matplotlib'],
    icon: Database,
    color: '#a855f7',
    category: 'Data Science',
    github: 'https://github.com/zahracha1',
    demo: null
  },
  {
    title: 'Gestion Médicale',
    description: 'Complete medical management application for patient management, appointments, consultations, and medical records in a medical office.',
    technologies: ['Java', 'MySQL', 'Swing'],
    icon: Building2,
    color: '#ec4899',
    category: 'Desktop App',
    github: 'https://github.com/zahracha1',
    demo: null
  },
  {
    title: 'E-commerce Cosmétique',
    description: 'Full web application for product list management with CRUD operations and responsive UI built with Bootstrap.',
    technologies: ['Python', 'Django', 'HTML', 'CSS', 'Bootstrap'],
    icon: ShoppingBag,
    color: '#00d4ff',
    category: 'Web Dev',
    github: 'https://github.com/zahracha1',
    demo: null
  },
  {
    title: 'Snake Game',
    description: 'A modern and developed version of the classic Snake game with updated graphical and functional elements.',
    technologies: ['Python', 'Pygame'],
    icon: Gamepad2,
    color: '#a855f7',
    category: 'Game Dev',
    github: 'https://github.com/zahracha1',
    demo: null
  },
  {
    title: 'Library Management',
    description: 'Complete library management application including book tracking, loans, and student management.',
    technologies: ['Python', 'Tkinter', 'SQLite'],
    icon: Folder,
    color: '#ec4899',
    category: 'Desktop App',
    github: 'https://github.com/zahracha1',
    demo: null
  },
  {
    title: 'Community Life',
    description: 'Associative website combining e-commerce and social impact, allowing users to buy artisanal products while donating profits to charities.',
    technologies: ['HTML', 'CSS', 'Bootstrap', 'PHP', 'MySQL'],
    icon: Users,
    color: '#00d4ff',
    category: 'Web Dev',
    github: 'https://github.com/zahracha1',
    demo: null
  },
  {
    title: 'Faces Age Detection',
    description: 'Detect, locate and classify faces in a given image using deep learning and comparing model performances.',
    technologies: ['Deep Learning', 'OpenCV', 'pandas', 'matplotlib', 'scikit-learn'],
    icon: Brain,
    color: '#a855f7',
    category: 'AI/ML',
    github: 'https://github.com/zahracha1',
    demo: null
  },
  {
    title: 'NordSanitaire',
    description: 'Professional website developed for a French company specializing in sanitary equipment.',
    technologies: ['React JS', 'Material UI'],
    icon: ExternalLink,
    color: '#ec4899',
    category: 'Web Dev',
    github: null,
    demo: 'https://nord-sanitaire.vercel.app'
  },
  {
    title: 'Postfix Mail Server',
    description: 'Implementation of a Postfix mail server on Ubuntu providing electronic messaging system for an organization.',
    technologies: ['Ubuntu', 'Postfix', 'Protocols'],
    icon: Mail,
    color: '#00d4ff',
   
    github: 'https://github.com/zahra-charana',
    demo: null
  },
  {
    title: 'Maison de Bois',
    description: 'Professional website developed for a wood company showcasing their products and services.',
    technologies: ['React JS', 'CSS'],
    icon: Building2,
    color: '#a855f7',
    category: 'Web Dev',
    github: null,
    demo: null
  } 
];

const categories = ['All'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 reveal">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Folder className="w-4 h-4 text-[#ec4899]" />
            <span className="text-sm text-gray-300">Portfolio</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A collection of projects showcasing my skills in full-stack development, 
            data science, AI/ML, and software engineering.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 reveal">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-[#00d4ff] to-[#a855f7] text-white'
                  : 'glass text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={project.title}
                className="group glass-card rounded-2xl p-6 hover:scale-105 transition-all duration-500 "
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div 
                    className="w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{ 
                      background: `linear-gradient(135deg, ${project.color}20 0%, ${project.color}10 100%)`,
                      border: `1px solid ${project.color}30`
                    }}
                  >
                    <Icon className="w-7 h-7" style={{ color: project.color }} />
                  </div>
                  <span 
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{
                      background: `${project.color}15`,
                      color: project.color,
                      border: `1px solid ${project.color}30`
                    }}
                  >
                    {project.category}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-[#00d4ff] transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-grow">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 rounded-lg text-xs font-medium bg-white/5 text-gray-400 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-2 py-1 rounded-lg text-xs font-medium bg-white/5 text-gray-400 border border-white/10">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg glass text-sm text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-300"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-white transition-all duration-300 hover:scale-105"
                      style={{
                        background: `linear-gradient(135deg, ${project.color} 0%, ${project.color}dd 100%)`
                      }}
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
