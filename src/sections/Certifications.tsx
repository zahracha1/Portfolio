import { Award, Shield, Cloud, Brain, Lock, Database, Users } from 'lucide-react';

const certifications = [
  {
    title: 'Cisco Certified Network Associate',
    subtitle: 'CCNA1 / CCNA2',
    issuer: 'Cisco',
    icon: Shield,
    color: '#00d4ff',
    description: 'Networking fundamentals, routing and switching technologies'
  },
  {
    title: 'AWS Academy Cloud Foundations',
    subtitle: 'Cloud Computing',
    issuer: 'Amazon Web Services',
    icon: Cloud,
    color: '#a855f7',
    description: 'Cloud concepts, AWS services, security, and architecture'
  },
  {
    title: 'IBM Building AI Solutions',
    subtitle: 'Advanced Algorithms & Open Source',
    issuer: 'IBM',
    icon: Brain,
    color: '#ec4899',
    description: 'Building AI solutions using advanced algorithms and frameworks'
  },
  {
    title: 'Cisco Introduction to IoT',
    subtitle: 'Internet of Things',
    issuer: 'Cisco',
    icon: Database,
    color: '#00d4ff',
    description: 'IoT concepts, applications, and career opportunities'
  },
  {
    title: 'Cisco Introduction to Cybersecurity',
    subtitle: 'Cybersecurity Fundamentals',
    issuer: 'Cisco',
    icon: Lock,
    color: '#a855f7',
    description: 'Cybersecurity basics, threats, and protection methods'
  },
  {
    title: 'Scrum Fundamentals Certified',
    subtitle: 'SFC™',
    issuer: 'Scrum Study',
    icon: Users,
    color: '#ec4899',
    description: 'Agile methodology and Scrum framework fundamentals'
  },
  {
    title: 'InfluxDB Essentials',
    subtitle: 'Time-Series Database',
    issuer: 'InfluxData',
    icon: Database,
    color: '#00d4ff',
    description: 'Time-series data management and InfluxDB fundamentals'
  }
];

const languages = [
  { name: 'French', level: 'Advanced', percentage: 90, color: '#00d4ff' },
  { name: 'English', level: 'Advanced', percentage: 80, color: '#a855f7' },
  { name: 'Arabic', level: 'Native', percentage: 100, color: '#ec4899' }
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Award className="w-4 h-4 text-[#a855f7]" />
            <span className="text-sm text-gray-300">Professional Credentials</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Certifications & <span className="gradient-text">Languages</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Continuous learning and professional development through industry-recognized certifications.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {certifications.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <div
                key={cert.title}
                className="group glass-card rounded-2xl p-6 hover:scale-105 "
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Icon & Issuer */}
                <div className="flex items-start justify-between mb-4">
                  <div 
                    className="w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{ 
                      background: `linear-gradient(135deg, ${cert.color}20 0%, ${cert.color}10 100%)`,
                      border: `1px solid ${cert.color}30`
                    }}
                  >
                    <Icon className="w-7 h-7" style={{ color: cert.color }} />
                  </div>
                  <span 
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{
                      background: `${cert.color}15`,
                      color: cert.color,
                      border: `1px solid ${cert.color}30`
                    }}
                  >
                    {cert.issuer}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-[#00d4ff] transition-colors">
                  {cert.title}
                </h3>
                <p className="text-sm mb-3" style={{ color: cert.color }}>
                  {cert.subtitle}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {cert.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Languages Section */}
        <div className="reveal">
          <h3 className="text-2xl font-bold text-center mb-10">
            <span className="gradient-text">Languages</span>
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {languages.map((lang, index) => (
              <div
                key={lang.name}
                className="glass-card rounded-2xl p-6 group hover:scale-105 transition-all duration-300"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-semibold text-white">{lang.name}</h4>
                  <span 
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{
                      background: `${lang.color}15`,
                      color: lang.color,
                      border: `1px solid ${lang.color}30`
                    }}
                  >
                    {lang.level}
                  </span>
                </div>
                
                {/* Progress Bar */}
                <div className="relative h-3 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: `${lang.percentage}%`,
                      background: `linear-gradient(90deg, ${lang.color} 0%, white 100%)`
                    }}
                  />
                </div>
                
                <div className="mt-2 text-right text-sm text-gray-400">
                  {lang.percentage}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
