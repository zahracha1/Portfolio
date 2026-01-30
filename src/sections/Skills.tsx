import { 
  Code2, 
  Database, 
  Cloud, 
  Brain, 
  GitBranch, 
  Server,
  Container
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: Code2,
    color: '#00d4ff',
    skills: ['Java', 'Python', 'HTML', 'CSS', 'JavaScript', 'TypeScript']
  },
  {
    title: 'AI & Data Science',
    icon: Brain,
    color: '#a855f7',
    skills: ['Machine Learning', 'Deep Learning', 'Data Science', 'scikit-learn', 'OpenCV', 'Pandas', 'NumPy', 'Matplotlib']
  },
  {
    title: 'Frameworks & Libraries',
    icon: Server,
    color: '#ec4899',
    skills: ['React.js', 'React TS', 'Node.js', 'Django', 'Chakra UI', 'Chart.js', 'Tkinter', 'Pygame']
  },
  {
    title: 'Databases',
    icon: Database,
    color: '#00d4ff',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'InfluxDB']
  },
  {
    title: 'Cloud & DevOps',
    icon: Cloud,
    color: '#a855f7',
    skills: ['AWS', 'Azure', 'Docker', 'Ubuntu', 'Linux']
  },
  {
    title: 'Development Tools',
    icon: Container,
    color: '#ec4899',
    skills: ['Keycloak', 'Postman', 'Data Warehouse', 'Big Data']
  },
  {
    title: 'Version Control',
    icon: GitBranch,
    color: '#00d4ff',
    skills: ['Git', 'GitHub', 'GitLab']
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A comprehensive toolkit built through academic excellence and professional experience,
            spanning full-stack development, data science, and cloud technologies.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="group glass-card rounded-2xl p-6 hover:scale-105 transition-all duration-500 reveal"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{ 
                      background: `linear-gradient(135deg, ${category.color}20 0%, ${category.color}10 100%)`,
                      border: `1px solid ${category.color}30`
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: category.color }} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{category.title}</h3>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105"
                      style={{
                        background: `linear-gradient(135deg, ${category.color}15 0%, ${category.color}05 100%)`,
                        color: category.color,
                        border: `1px solid ${category.color}20`
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 reveal">
          {[
            { value: '10+', label: 'Skills', color: '#00d4ff' },
            { value: '11+', label: 'Projects Completed', color: '#a855f7' },
            { value: '7+', label: 'Certifications', color: '#ec4899' },
            { value: '3', label: 'Internships', color: '#00d4ff' }
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="glass-card rounded-2xl p-6 text-center group hover:scale-105 transition-all duration-300"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div 
                className="text-4xl font-bold mb-2"
                style={{ 
                  background: `linear-gradient(135deg, ${stat.color} 0%, white 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
