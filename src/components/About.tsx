export default function About() {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-12 text-center">
          About Me
        </h2>
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">
                Turning Ideas Into Reality
              </h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                With over 5 years of experience in web development, I specialize in creating
                seamless user experiences and robust backend systems. My journey in tech
                started with a curiosity for how things work, which evolved into a passion
                for building digital solutions.
              </p>
              <p className="text-slate-600 mb-4 leading-relaxed">
                I believe in writing clean, maintainable code and staying updated with the
                latest industry trends. When I'm not coding, you'll find me exploring new
                technologies, contributing to open-source projects, or sharing knowledge
                with the developer community.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Currently, I'm focused on building scalable web applications and exploring
                the intersection of AI and web development.
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-xl p-6">
                <h4 className="text-lg font-bold text-slate-800 mb-2">Location</h4>
                <p className="text-slate-600">Main Kankapura Road, Benguluru, Karnataka</p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-xl p-6">
                <h4 className="text-lg font-bold text-slate-800 mb-2">Education</h4>
                <p className="text-slate-600">B.Tech Computer Science</p>
                <p className="text-slate-500 text-sm">Jain(Deemed-To-Be-University)</p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-xl p-6">
                <h4 className="text-lg font-bold text-slate-800 mb-2">Interests</h4>
                <p className="text-slate-600">Full Stack Development, Open Source, UI/UX Design</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
