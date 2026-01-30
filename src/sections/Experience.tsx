import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';

const experiences = [
  {
    company: 'Responsive Web Systems',
    location: 'Sousse, Tunisia',
    position: 'Full-Stack Developer',
    period: 'June 2025 - December 2025',
    type: 'Internship',
    color: '#00d4ff',
    achievements: [
      'Developed an electronic auction platform integrating secure payment solutions and implementing a token pack system for auctions',
      'Fixed numerous initial issues, ensuring proper functioning and project progression',
      'Contributed to application security by implementing best development practices'
    ]
  },
  {
    company: 'Proxym-IT',
    location: 'Sousse, Tunisia',
    position: 'Full-Stack Developer',
    period: 'February 2024 - June 2024',
    type: 'Internship',
    color: '#a855f7',
    achievements: [
      'Designed, developed and deployed an interactive and secure weather application with Keycloak authentication',
      'Integrated weather data from reliable sources like Open-Meteo and created weather prediction algorithms',
      'Developed an alert system to inform users of extreme weather conditions or sudden changes',
      'Containerized the application using Docker and deployed with Azure Portal'
    ]
  },
  {
    company: 'Axia Solutions',
    location: 'Sousse, Tunisia',
    position: 'Web Developer',
    period: 'July 2023 - September 2023',
    type: 'Internship',
    color: '#ec4899',
    achievements: [
      'Created a web application allowing electronic submission and management of requests',
      'Implemented workflow management for internship requests, leave requests, and advance requests with validation process',
      'Optimized workflow by defining clear validation steps and assigning specific responsibilities'
    ]
  }
];

const education = [
  {
    institution: 'École Polytechnique de Sousse (EPS)',
    degree: 'Engineering in Computer Science',
    specialization: 'Data Science Specialization',
    period: '2023 - 2026',
    color: '#00d4ff'
  },
  {
    institution: 'École Polytechnique de Sousse (EPS)',
    degree: 'Bachelor in Software Engineering',
    specialization: '',
    period: '2020 - 2023',
    color: '#a855f7'
  },
  {
    institution: 'Lycée Othmen Chatti, Msaken',
    degree: 'Baccalaureate in Technical Sciences',
    specialization: '',
    period: '2016 - 2020',
    color: '#ec4899'
  }
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Briefcase className="w-4 h-4 text-[#00d4ff]" />
            <span className="text-sm text-gray-300">Professional Journey</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Experience & <span className="gradient-text">Education</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            My professional journey through internships and academic achievements 
            in software engineering and data science.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience Timeline */}
          <div className="reveal">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00d4ff] to-[#a855f7] flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </span>
              Work Experience
            </h3>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00d4ff] via-[#a855f7] to-[#ec4899]" />

              {/* Experience Items */}
              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <div
                    key={exp.company}
                    className="relative pl-14 group"
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    {/* Timeline Dot */}
                    <div 
                      className="absolute left-0 w-10 h-10 rounded-full flex items-center justify-center border-4 border-[#0a0a0f] transition-all duration-300 group-hover:scale-110"
                      style={{ background: exp.color }}
                    >
                      <div className="w-3 h-3 rounded-full bg-white" />
                    </div>

                    {/* Content Card */}
                    <div className="glass-card rounded-2xl p-6 hover:scale-[1.02]">
                      {/* Header */}
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                        <div>
                          <h4 className="text-lg font-semibold text-white group-hover:text-[#00d4ff] transition-colors">
                            {exp.position}
                          </h4>
                          <p className="text-gray-400">{exp.company}</p>
                        </div>
                        <span 
                          className="px-3 py-1 rounded-full text-xs font-medium"
                          style={{
                            background: `${exp.color}15`,
                            color: exp.color,
                            border: `1px solid ${exp.color}30`
                          }}
                        >
                          {exp.type}
                        </span>
                      </div>

                      {/* Meta */}
                      <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" style={{ color: exp.color }} />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" style={{ color: exp.color }} />
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      {/* Achievements */}
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                            <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: exp.color }} />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Education Timeline */}
          <div className="reveal">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#a855f7] to-[#ec4899] flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </span>
              Education
            </h3>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#a855f7] via-[#ec4899] to-[#00d4ff]" />

              {/* Education Items */}
              <div className="space-y-8">
                {education.map((edu, index) => (
                  <div
                    key={edu.institution + edu.period}
                    className="relative pl-14 group"
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    {/* Timeline Dot */}
                    <div 
                      className="absolute left-0 w-10 h-10 rounded-full flex items-center justify-center border-4 border-[#0a0a0f] transition-all duration-300 group-hover:scale-110"
                      style={{ background: edu.color }}
                    >
                      <div className="w-3 h-3 rounded-full bg-white" />
                    </div>

                    {/* Content Card */}
                    <div className="glass-card rounded-2xl p-6 hover:scale-[1.02]  ">
                      {/* Header */}
                      <h4 className="text-lg font-semibold text-white group-hover:text-[#a855f7] transition-colors mb-1">
                        {edu.degree}
                      </h4>
                      <p className="text-gray-400 mb-2">{edu.institution}</p>

                      {/* Specialization */}
                      {edu.specialization && (
                        <p 
                          className="text-sm mb-3"
                          style={{ color: edu.color }}
                        >
                          {edu.specialization}
                        </p>
                      )}

                      {/* Period */}
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Calendar className="w-4 h-4" style={{ color: edu.color }} />
                        <span>{edu.period}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
