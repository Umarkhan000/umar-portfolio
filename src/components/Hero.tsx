import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react';
import image from './umar.jpg';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative px-6 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8 animate-fade-in">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-white-500 to-teal-500 p-1">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-blue-500 to-teal-500">
              {/* <img
                src="./umar.jpg"
                alt="umar"
                className="w-full h-full object-cover"
              /> */}
 <img src={image} alt="example"  className="w-full h-full object-cover rounded-full" 
 style={{ width: "300px", height: "180px" }}/>
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-800 mb-4">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-500">Umar Khan</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 mb-8">
            Full Stack Developer & Creative Problem Solver
          </p>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-12">
            I craft beautiful, user-centric digital experiences with clean code and modern technologies.
            Passionate about building scalable applications that make a difference.
          </p>
          <div className="flex gap-4 justify-center mb-12">
            <a
              href="#contact"
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              className="px-8 py-3 bg-white text-slate-700 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 border border-slate-200"
            >
              View Work
            </a>
          </div>
          <div className="flex gap-6 justify-center">
            <a
              href="https://github.com/Umarkhan000"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-white text-slate-700 hover:text-blue-500 hover:shadow-md transition-all duration-200"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/umar-khan-32a303250"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-white text-slate-700 hover:text-blue-500 hover:shadow-md transition-all duration-200"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:mayanaumarahamedkhan@gmail.com"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-white text-slate-700 hover:text-blue-500 hover:shadow-md transition-all duration-200"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-slate-400 hover:text-slate-600 transition-colors animate-bounce"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  );
}
