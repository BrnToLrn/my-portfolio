import Link from 'next/link';
import GridScan from '@/components/Gridscan';

type AccentColor = 'emerald' | 'cyan' | 'purple';

interface Project {
  title: string;
  tag: string;
  description: string;
  link: string;
  accent: AccentColor;
  image?: string;
}

export default function Home() {
  const projects: Project[] = [
    {
      title: "OSOLink Payroll System",
      tag: "Laravel",
      description: "Streamline employee management and automate payroll processing.",
      link: "https://github.com/BrnToLrn/OSOlink",
      accent: "emerald",
      image: "/osolink-preview.png"
    },
    {
      title: "University Lost & Found",
      tag: "Flutter",
      description: "Real-time mobile app with instant notifications and secure storage.",
      link: "https://github.com/BrnToLrn/university-lost-and-found",
      accent: "cyan",
      image: "/lost-and-found-preview.png"
    },
    {
      title: "Raycasting Engine",
      tag: "Python",
      description: "High-performance 3D rendering with advanced collision detection.",
      link: "https://github.com/AtheJboynotbot/Raycasting-Project",
      accent: "purple",
      image: "/raycasting-preview.png"
    }
  ];

  const colorMap: Record<AccentColor, string> = {
    emerald: "bg-emerald-500/10 border-emerald-500/30 hover:border-emerald-500/60 hover:shadow-emerald-500/10",
    cyan: "bg-cyan-500/10 border-cyan-500/30 hover:border-cyan-500/60 hover:shadow-cyan-500/10",
    purple: "bg-purple-500/10 border-purple-500/30 hover:border-purple-500/60 hover:shadow-purple-500/10"
  };

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      <GridScan />
      
      <div className="pixel-blast-container fixed inset-0 -z-10 opacity-60"></div>
      
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-500/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl animate-float-delayed" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-cyan-400/20 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <style>{`
        .pixel-blast-container {
          width: 100%;
          height: 100%;
          position: relative;
          overflow: hidden;
          background: 
            radial-gradient(circle at 20% 50%, rgba(16, 185, 129, 0.3) 0%, transparent 60%),
            radial-gradient(circle at 80% 80%, rgba(6, 182, 212, 0.3) 0%, transparent 60%),
            radial-gradient(circle at 60% 20%, rgba(147, 51, 234, 0.2) 0%, transparent 50%);
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-30px) translateX(20px);
          }
        }
        
        @keyframes float-delayed {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(20px) translateX(-30px);
          }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
      `}</style>

      <nav className="sticky top-0 z-50 backdrop-blur-md bg-black/40 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tight">AH</div>
          <div className="flex gap-8 items-center">
            <Link href="#work" className="text-sm text-zinc-400 hover:text-white transition">
              Work
            </Link>
            <a href="https://github.com/BrnToLrn" target="_blank" rel="noopener noreferrer" className="text-sm text-zinc-400 hover:text-white transition">
              GitHub
            </a>
            <a href="mailto:afdhisu-an@addu.edu.ph" className="text-sm px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition border border-white/20">
              Email
            </a>
          </div>
        </div>
      </nav>

      <section className="max-w-6xl mx-auto px-6 py-32 space-y-8">
        <div className="space-y-4">
          <p className="text-sm text-emerald-400 font-mono uppercase tracking-wider">Developer & Student</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
            Building mobile apps & backend systems.
          </h1>
        </div>
        <p className="text-lg text-zinc-400 max-w-2xl leading-relaxed">
          I&apos;m a 3rd-year Computer Science student specializing in Flutter mobile development and Laravel backends. Passionate about solving complex problems.
        </p>
        <div className="flex gap-4 pt-4">
          <a href="#work" className="px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-zinc-200 transition">
            View Projects
          </a>
          <a href="mailto:afdhisu-an@addu.edu.ph" className="px-6 py-3 border border-white/20 text-white font-semibold rounded-lg hover:bg-white/10 transition">
            Get in Touch
          </a>
        </div>
      </section>

      <section id="work" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-sm text-zinc-400 uppercase tracking-widest mb-12 font-mono">Featured Projects</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-max">
          {projects.map((project, i) => (
            <a
              key={i}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative overflow-hidden rounded-xl border transition-all duration-300 p-8 flex flex-col justify-between h-full ${colorMap[project.accent]}`}
            >
              {project.image && (
                <div className="relative -mx-8 -mt-8 mb-6 h-40 overflow-hidden rounded-t-xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-linear-to-br from-white/5 to-transparent pointer-events-none"></div>
              
              <div className="relative z-10 space-y-4">
                <div className="flex items-start justify-between">
                  <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">{project.tag}</span>
                  <span className="text-2xl group-hover:translate-x-1 transition-transform duration-300">→</span>
                </div>
                <h3 className="text-2xl font-bold group-hover:translate-x-1 transition-transform duration-300">
                  {project.title}
                </h3>
              </div>
              
              <p className="relative z-10 text-zinc-400 text-sm leading-relaxed group-hover:text-zinc-300 transition mt-4">
                {project.description}
              </p>
            </a>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-white/10">
        <h2 className="text-sm text-zinc-400 uppercase tracking-widest mb-12 font-mono">Tech Stack</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {["Flutter", "Laravel", "Python", "React", "Dart", "C#", "PostgreSQL", "Supabase"].map((tech) => (
            <div
              key={tech}
              className="px-6 py-4 text-sm text-zinc-300 font-mono text-center"
            >
              {tech}
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-white/10">
        <div className="text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Interested in working together?</h2>
          <p className="text-lg text-zinc-400">
            I&apos;m open to internship opportunities and collaborations.
          </p>
          <a
            href="mailto:afdhisu-an@addu.edu.ph"
            className="inline-block px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-zinc-200 transition"
          >
            Send me an email
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8">
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center text-sm text-zinc-500">
          <p>© 2026 Al Franzianne Hisu-an</p>
          <div className="flex gap-6">
            <a href="https://github.com/BrnToLrn" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
              GitHub
            </a>
            <a href="mailto:afdhisu-an@addu.edu.ph" className="hover:text-white transition">
              Email
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}