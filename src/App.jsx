import React, { useState } from "react";
import { Terminal, Code2, Database, Globe, Cpu, ChevronRight, Sparkles, BookOpen, Lightbulb, Target } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  const NavButton = ({ name, icon, label }) => (
    <button
      onClick={() => setActiveTab(name)}
      className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all duration-300 ${
        activeTab === name
          ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg scale-105"
          : "text-gray-700 hover:bg-gray-100 hover:scale-105"
      }`}
    >
      {icon}
      <span className="capitalize">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-md">
              <Terminal className="text-white w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                My Learning Journey
              </h1>
              <p className="text-sm text-gray-500">Student Developer | Learning Enthusiast</p>
            </div>
          </div>

          <nav className="flex flex-wrap justify-center gap-2">
            <NavButton name="home" icon="👋" label="About" />
            <NavButton name="skills" icon="⚡" label="Skills" />
            <NavButton name="projects" icon="🚀" label="Projects" />
            <NavButton name="reflection" icon="💭" label="Reflection" />
          </nav>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-20 space-y-20">
        {/* HOME / ABOUT ME */}
        {activeTab === "home" && (
          <section className="space-y-16 animate-fade-in">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div>
                  <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
                    👋 Hello! I'm a passionate learner
                  </span>
                  <h2 className="text-4xl md:text-5xl font-bold mb-4">
                    I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Sofia Cera</span>
                  </h2>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Hello! I am a college student who is still learning more about programming and system development. 
                    I may not be very good at coding, but I am eager to learn and improve my skills. 
                    I enjoy exploring how systems work and how technology can be used to solve real-life problems. 
                    I believe that with continuous practice and learning, I can improve my skills.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-2xl shadow-md border border-blue-100">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-yellow-100 rounded-lg">
                        <Target className="w-5 h-5 text-yellow-600" />
                      </div>
                      <h3 className="font-bold text-lg">Biggest Accomplishment</h3>
                    </div>
                    <p className="text-gray-600">
                      Being able to create simple systems and projects for school requirements, 
                      such as basic management systems.
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-white p-6 rounded-2xl shadow-md border border-purple-100">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <Cpu className="w-5 h-5 text-purple-600" />
                      </div>
                      <h3 className="font-bold text-lg">Area of Interest</h3>
                    </div>
                    <p className="text-gray-600">
                      Web development and backend systems, especially using PHP and MySQL. 
                      Also curious about AI-based systems.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <div className="relative">
                  <div className="w-72 h-72 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                    <img
                      src="/profile.jpg"
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-xl shadow-lg">
                    <span className="font-medium">IT Student</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { 
                  title: "Continuous Learning", 
                  description: "Always eager to learn new technologies and improve my skills",
                  icon: <BookOpen className="w-8 h-8" />,
                  color: "from-blue-500 to-cyan-500"
                },
                { 
                  title: "Problem Solving", 
                  description: "Enjoy finding solutions to real-world problems through code",
                  icon: <Lightbulb className="w-8 h-8" />,
                  color: "from-yellow-500 to-orange-500"
                },
                { 
                  title: "System Design", 
                  description: "Interested in how different system components work together",
                  icon: <Globe className="w-8 h-8" />,
                  color: "from-green-500 to-emerald-500"
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${item.color} text-white mb-4`}>
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SKILLS */}
        {activeTab === "skills" && (
          <section className="space-y-16 animate-fade-in">
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-4">Skills & Technologies</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                I have basic knowledge of programming languages and tools that I've learned through 
                academic projects and personal practice.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
              <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                  <Code2 className="w-6 h-6 text-blue-600" />
                  <h3 className="text-2xl font-bold">Programming Languages</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {["PHP", "HTML5", "CSS3", "SQL", "Visual Basic"].map((skill, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                  <Database className="w-6 h-6 text-purple-600" />
                  <h3 className="text-2xl font-bold">Tools & Platforms</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {["VS Code", "XAMPP", "MySQL", "phpMyAdmin", "Git"].map((tool, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-purple-50 text-purple-700 rounded-lg font-medium"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100">
              <h3 className="text-2xl font-bold mb-4">Learning Journey</h3>
              <p className="text-gray-700">
                Although I am still learning, I am continuously improving my skills through practice 
                and school activities. Each project teaches me something new, and I'm excited to keep 
                growing as a developer.
              </p>
            </div>
          </section>
        )}

        {/* PROJECTS */}
        {activeTab === "projects" && (
          <section className="space-y-16 animate-fade-in">
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-4">My Projects</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Academic projects that helped me understand programming concepts and system development.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
              {[
                {
                  title: "Beauty Salon Appointment System",
                  description: "A simple system that manages salon appointments including scheduling, client records, and service tracking.",
                  role: "Designed the forms, created the database tables, and handled basic CRUD functions.",
                  tech: ["Visual Basic", "MySQL"],
                  color: "from-pink-500 to-rose-500"
                },
                {
                  title: "Boat Management System",
                  description: "A basic system that manages boat records, user roles, and access permissions for a maritime organization.",
                  role: "Developed the login and dashboard interface and handled user access control.",
                  tech: ["HTML", "CSS", "PHP", "MySQL"],
                  color: "from-blue-500 to-cyan-500"
                },
              ].map((project, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className={`h-2 bg-gradient-to-r ${project.color}`}></div>
                  <div className="p-8">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-2xl font-bold">{project.title}</h3>
                      <div className="p-2 bg-gray-100 rounded-lg">
                        <Sparkles className="w-5 h-5 text-gray-600" />
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-6">{project.description}</p>
                    
                    <div className="mb-6">
                      <h4 className="font-bold text-gray-700 mb-2">My Role:</h4>
                      <p className="text-gray-600">{project.role}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-bold text-gray-700 mb-2">Technologies Used:</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, i) => (
                          <span 
                            key={i}
                            className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* REFLECTION */}
        {activeTab === "reflection" && (
          <section className="max-w-4xl mx-auto space-y-16 animate-fade-in">
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-4">My Learning Reflection</h2>
              <p className="text-gray-600">Thoughts on my journey and future aspirations</p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-blue-100 rounded-lg mt-1">
                      <ChevronRight className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl mb-2">What technologies did you use and why?</h3>
                      <p className="text-gray-700">
                        I used HTML, CSS, PHP, MySQL, and Visual Basic because they were taught in our classes and are suitable 
                        for creating simple management systems. These technologies helped me understand basic programming 
                        concepts and database handling.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-green-100 rounded-lg mt-1">
                        <span className="text-green-600 font-bold">✓</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">Easiest Parts</h3>
                        <p className="text-gray-700">
                          Designing the interface and writing project descriptions because I had direct experience working on them.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-red-100 rounded-lg mt-1">
                        <span className="text-red-600 font-bold">!</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">Most Challenging</h3>
                        <p className="text-gray-700">
                          Coding the logic, especially database connections and fixing errors. Debugging and understanding 
                          why code doesn't work correctly was difficult.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-purple-100 rounded-lg mt-1">
                      <Cpu className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl mb-2">Technologies I'm interested in learning</h3>
                      <p className="text-gray-700">
                        I am interested in learning more about web development, JavaScript, and AI-related technologies 
                        to make my systems smarter and more interactive.
                      </p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {["JavaScript", "React", "Node.js", "AI/ML", "Python"].map((tech, i) => (
                          <span 
                            key={i}
                            className="px-3 py-1 bg-gradient-to-r from-purple-50 to-pink-50 text-purple-700 rounded-lg text-sm border border-purple-100"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-indigo-100 rounded-lg mt-1">
                      <Target className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl mb-2">Future Application Goals</h3>
                      <p className="text-gray-700">
                        In the future, I want to build useful web-based applications, such as management systems 
                        and AI-assisted tools that can help people in daily tasks. I aim to create solutions that 
                        are both practical and innovative.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* FOOTER */}
      <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-gray-400 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex justify-center items-center gap-3 mb-6">
            <Terminal className="w-6 h-6 text-blue-400" />
            <h3 className="text-xl font-bold text-white">Keep Learning, Keep Growing</h3>
          </div>
          <p className="mb-4">Every line of code is a step forward in my learning journey</p>
          <p className="text-sm">© {new Date().getFullYear()} Sofia Bianca D. Cera - Portfolio</p>
          <p className="text-sm mt-2 text-gray-500">Made with React & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}