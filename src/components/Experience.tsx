import { Briefcase, GraduationCap } from 'lucide-react';


const experiences = [
  {
    title: 'Bachelor of Technology',
    company: 'Jain(Deemed-To-Be-University)',
    period: '2022 - Present',
    description: 'I am pursuing a Bachelor of Technology (B.Tech) in Computer Science and Engineering (CSE), a four-year undergraduate program focused on the foundations and applications of computing technologies. The course covers core areas such as data structures, algorithms, operating systems, database management systems, computer networks, object-oriented programming, software engineering, web development, and machine learning.',
    achievements: [
      // 'Architected and deployed microservices reducing latency by 40%',
      // 'Led team of 5 developers in building customer portal',
      // 'Implemented CI/CD pipeline improving deployment frequency by 3x',
    ],
  },
  {
    title: 'XII Class(PCM)',
    company: 'C.N.Raju Junior College',
    period: '2020 - 2022',
    description: 'I completed my 12th grade in the MPC stream (Mathematics, Physics, and Chemistry). This stream provided me with a strong foundation in analytical thinking, numerical ability, and problem-solving. Through MPC, I gained a solid understanding of core scientific principles, mathematical reasoning, and logical analysis, which helped prepare me for engineering and technology-related studies.',
    achievements: [
      // 'Built real-time analytics dashboard serving 10K+ users',
      // 'Reduced API response time by 60% through optimization',
      // 'Implemented automated testing reducing bugs by 45%',
    ],
  },
  {
    title: 'X Class',
    company: 'Sri Chaitanya Techno School',
    period: '2019 - 2020',
    description: 'I completed my 10th grade (Secondary School Education), where I built a strong foundation in core subjects such as Mathematics, Science, Social Studies, English, and regional languages. This stage helped me develop essential academic skills, discipline, and overall understanding, preparing me for higher secondary education and future career goals.',
    achievements: [
      'Developed 20+ reusable React components',
      'Collaborated on 3 successful product launches',
      'Improved test coverage from 40% to 80%',
    ],
  },
];

const education = [
  {
    degree: 'Bachelor of Science in Computer Science',
    school: 'Stanford University',
    period: '2015 - 2019',
    details: 'Graduated with honors. Focus on Software Engineering and Artificial Intelligence.',
  },
];

export default function Experience() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-12 text-center">
          Education
        </h2>

        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center">
<GraduationCap className="text-white" size={24} />            </div>
            <h3 className="text-2xl font-bold text-slate-800">Education</h3>
          </div>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="relative pl-8 border-l-2 border-slate-200 pb-8 last:pb-0"
              >
                <div className="absolute left-0 top-0 w-4 h-4 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full transform -translate-x-[9px]"></div>
                <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <h4 className="text-xl font-bold text-slate-800">{exp.title}</h4>
                    <span className="text-sm font-medium text-blue-500">{exp.period}</span>
                  </div>
                  <p className="text-slate-600 font-medium mb-3">{exp.company}</p>
                  <p className="text-slate-600 mb-4">{exp.description}</p>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0"></span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-8">
            
            {/* <h3 className="text-2xl font-bold text-slate-800">Education</h3> */}
          </div>

        </div>
      </div>
    </section>
  );
}
