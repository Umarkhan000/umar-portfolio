import { Code2, Database, Layout, Smartphone, Cloud, GitBranch } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend',
    icon: Layout,
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Vue.js', 'Redux'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Backend',
    icon: Database,
    skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Python', 'Django'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Mobile',
    icon: Smartphone,
    skills: ['React Native', 'Flutter', 'iOS', 'Android', 'Expo'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'DevOps',
    icon: Cloud,
    skills: ['Docker', 'AWS', 'CI/CD', 'Kubernetes', 'Terraform', 'Nginx'],
    color: 'from-orange-500 to-red-500',
  },
  {
    title: 'Tools',
    icon: GitBranch,
    skills: ['Git', 'GitHub', 'VS Code', 'Figma', 'Postman', 'Jira'],
    color: 'from-teal-500 to-blue-500',
  },
  {
    title: 'Other',
    icon: Code2,
    skills: ['GraphQL', 'REST APIs', 'WebSockets', 'Testing', 'Agile', 'Microservices'],
    color: 'from-yellow-500 to-orange-500',
  },
];

export default function Skills() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-12 text-center">
          Skills & Technologies
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-slate-100"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-6`}>
                <category.icon className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-white text-slate-700 rounded-lg text-sm font-medium border border-slate-200 hover:border-slate-300 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
