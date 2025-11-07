import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'ConversationalAI ChatBot using Log Pattern Detection',
    description: 'Developed a ConversationalAI Chatbotusinglogpattern detection to enhance response accuracy.Integrated NLP and ML to analyze conversation logs and detect user behavior patterns.Implemented log analysis tools (ELK Stack, Splunk) for anomaly detection and optimization.Improved contextual accuracy by leveraging adaptive learning and real-time insights.Builtascalable backendu singPython (Flask/Django) or Node.js for efficient log processing.',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    demo: 'https://github.com/Umarkhan000',
    github: 'https://github.com/Umarkhan000',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Skill Swap App',
    description: 'Developeda full-stack MERN application for users to connect and exchange skills.Implemented GoogleOAuth 2.0 & JWT authentication for secure access.Built real-timechat with Socket.io for peer-to-peer guidance.Added a rating & feedback system to improve credibility and accountability.',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['React.js', 'Node.js', 'Mongoose,', 'Tailwind'],
    demo: 'https://github.com/Umarkhan000',
    github: 'https://github.com/Umarkhan000',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    title: 'React Weather Application',
    description: 'Builtaresponsiveweatherappusing React.js and OpenWeatherMap API for real-time city-based weather data.Implemented API integration using fetch() to retrieve and display temperature, humidity, wind speed, and conditions.Followed modular coding practices, separating logic, styles, and components for maintainability.Appliedsemantic HTMLandaccessible form elements to improve usability and compliance with web standards.',
    image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['React.js', 'Node.js', 'Mongoose,', 'Tailwind'],
    demo: 'https://github.com/Umarkhan000',
    github: 'https://github.com/Umarkhan000',
    gradient: 'from-purple-500 to-pink-500',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4 text-center">
          Featured Projects
        </h2>
        <p className="text-slate-600 text-center mb-12 max-w-2xl mx-auto">
          A selection of projects that showcase my skills and passion for building exceptional digital experiences.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20`}></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-2">{project.title}</h3>
                <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-500 hover:text-blue-600 font-medium text-sm transition-colors"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-600 hover:text-slate-800 font-medium text-sm transition-colors"
                  >
                    <Github size={16} />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
