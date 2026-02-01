
import React, { useEffect, useState, useMemo, useRef } from 'react';
import { HashRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  ExternalLink, 
  MessageCircle, 
  ArrowRight,
  Menu,
  X,
  Code2,
  Layout,
  Terminal,
  Hammer,
  Zap,
  Activity,
  Layers,
  ChevronLeft,
  Twitter,
  Linkedin,
  Github,
  Plus,
  Trash2,
  Edit3,
  Lock,
  Save,
  Upload,
  Link as LinkIcon,
  Image as ImageIcon,
  Download,
  Copy,
  Check,
  RefreshCcw,
  Briefcase,
  Headphones,
  Settings,
  FileImage
} from 'lucide-react';
import { STUDIO_INFO, BLOG_POSTS as INITIAL_POSTS } from './constants';
import { BlogPost } from './types';
import { Assistant } from './components/Assistant';

// --- Shared Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (isMenuOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (targetId: string) => {
    const performScroll = () => {
      const element = document.getElementById(targetId);
      if (element) {
        const offset = window.innerWidth < 768 ? 80 : 100;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    };

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(performScroll, 200);
    } else {
      performScroll();
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
      isScrolled || isMenuOpen 
        ? 'bg-black/80 backdrop-blur-2xl border-b border-white/5 py-4 md:py-5 shadow-2xl' 
        : 'bg-transparent py-7 md:py-9'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center text-white">
        <Link to="/" className="text-xl font-bold font-heading tracking-tighter flex items-center gap-3 relative z-[110]">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-transform hover:rotate-12">
            <Code2 size={22} className="text-white" />
          </div>
          <span className="hidden xs:inline">S2P<span className="text-blue-500">STUDIO</span></span>
        </Link>
        
        <div className="hidden md:flex items-center gap-10 text-xs font-bold uppercase tracking-widest text-white/50">
          <button onClick={() => handleNavClick('portfolio')} className="hover:text-blue-400 transition-colors uppercase font-bold tracking-widest text-xs">Portofolio</button>
          <button onClick={() => handleNavClick('contact')} className="hover:text-blue-400 transition-colors uppercase font-bold tracking-widest text-xs">Kontak</button>
          <Link to="/admin" className="hover:text-white transition-colors uppercase font-bold tracking-widest text-xs">Admin</Link>
          <a href={STUDIO_INFO.discord} target="_blank" className="bg-blue-600 hover:bg-blue-500 px-6 py-2.5 rounded-full text-white transition-all flex items-center gap-2 shadow-lg hover:scale-105">
            <MessageCircle size={14} />
            Discord
          </a>
        </div>

        <button 
          className="md:hidden relative z-[110] text-white p-2 transition-all duration-300" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Menu"
        >
          <div className="relative w-6 h-6">
            <div className={`absolute inset-0 transition-all duration-500 transform ${isMenuOpen ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}`}>
              <Menu size={24} />
            </div>
            <div className={`absolute inset-0 transition-all duration-500 transform ${isMenuOpen ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`}>
              <X size={24} />
            </div>
          </div>
        </button>
      </div>

      <div className={`fixed inset-0 bg-black/98 backdrop-blur-[40px] transition-all duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] md:hidden ${isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
        <div className="h-full flex flex-col pt-32 px-8 pb-12 overflow-y-auto">
          <div className="space-y-8 mb-12">
            {[
              { id: 'portfolio', label: 'Portofolio', num: '01', icon: Briefcase, desc: 'Eksplorasi hasil karya kami' },
              { id: 'contact', label: 'Inkuiri Projek', num: '02', icon: Headphones, desc: 'Mulai bangun visi Anda' },
              { path: '/admin', label: 'Admin Panel', num: '03', icon: Settings, desc: 'Hanya untuk pengembang' }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className={`transform transition-all duration-700 ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                style={{ transitionDelay: `${100 + idx * 100}ms` }}
              >
                {item.id ? (
                  <button 
                    onClick={() => handleNavClick(item.id)} 
                    className="group w-full flex items-start gap-6 text-left"
                  >
                    <span className="text-[10px] font-black text-blue-500 mt-2 font-heading tracking-widest">{item.num}</span>
                    <div>
                      <h3 className="text-4xl font-black font-heading uppercase tracking-tighter text-white group-hover:text-blue-500 transition-colors">
                        {item.label}
                      </h3>
                      <p className="text-white/20 text-[10px] font-bold uppercase tracking-widest mt-1 group-hover:text-white/40">{item.desc}</p>
                    </div>
                  </button>
                ) : (
                  <Link 
                    to={item.path || '/'} 
                    onClick={() => setIsMenuOpen(false)}
                    className="group w-full flex items-start gap-6 text-left"
                  >
                    <span className="text-[10px] font-black text-blue-500 mt-2 font-heading tracking-widest">{item.num}</span>
                    <div>
                      <h3 className="text-4xl font-black font-heading uppercase tracking-tighter text-white group-hover:text-blue-500 transition-colors">
                        {item.label}
                      </h3>
                      <p className="text-white/20 text-[10px] font-bold uppercase tracking-widest mt-1 group-hover:text-white/40">{item.desc}</p>
                    </div>
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className={`mt-auto pt-10 border-t border-white/5 transition-all duration-700 delay-500 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`}>
            <div className="flex flex-col gap-6">
              <div className="space-y-1">
                <div className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em]">Studio Connect</div>
                <p className="text-xs text-white/30">Siap untuk kolaborasi selanjutnya?</p>
              </div>
              <a 
                href={STUDIO_INFO.discord} 
                className="w-full py-5 bg-blue-600 text-center rounded-2xl font-black text-xs uppercase tracking-widest text-white shadow-xl shadow-blue-600/20 active:scale-95 transition-all"
              >
                Diskusi via Discord
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

const ProjectModal = ({ project, onClose }: { project: BlogPost; onClose: () => void }) => {
  useEffect(() => {
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, []);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-8 animate-fade-in text-white">
      {/* Backdrop: 20% Black Overlay + Blur */}
      <div 
        className="absolute inset-0 bg-black/20 backdrop-blur-md transition-all duration-300" 
        onClick={onClose}
      ></div>
      
      <div className="relative w-full max-w-5xl max-h-[90vh] bg-[#0a0a0a] border border-white/10 rounded-[2rem] md:rounded-[3rem] overflow-hidden flex flex-col shadow-[0_30px_100px_rgba(0,0,0,0.8)] animate-scale-in">
        <div className="absolute top-4 right-4 z-50">
          <button onClick={onClose} className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/50 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all text-white shadow-lg"><X size={20} /></button>
        </div>
        <div className="overflow-y-auto custom-scrollbar flex-1">
          <div className="aspect-[16/10] md:aspect-[21/9] w-full relative">
            <img src={project.imageUrl} className="w-full h-full object-cover" alt={project.title} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 md:left-12 pr-12 text-white">
               <div className="inline-block px-3 py-1 rounded-full bg-blue-600 text-[8px] md:text-[9px] font-black uppercase tracking-widest mb-3 shadow-lg">{project.category}</div>
               <h2 className="text-2xl md:text-5xl font-black font-heading uppercase tracking-tighter leading-tight drop-shadow-2xl">{project.title}</h2>
            </div>
          </div>
          <div className="p-6 md:p-16 grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-8 md:space-y-12">
              <section>
                <h4 className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] mb-4 md:mb-6">Ringkasan Teknis</h4>
                <p className="text-sm md:text-xl text-white/70 leading-relaxed font-light">{project.technicalDetails?.overview || project.excerpt}</p>
              </section>
              <section>
                <h4 className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] mb-4 md:mb-6">Tantangan & Solusi</h4>
                <ul className="space-y-4 md:space-y-6">
                  {(project.technicalDetails?.challenges || []).map((challenge, idx) => (
                    <li key={idx} className="flex gap-4 group">
                      <div className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 shadow-[0_0_8px_rgba(37,99,235,0.8)]"></div>
                      <p className="text-xs md:text-base text-white/40 leading-relaxed">{challenge}</p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
            <div className="space-y-6 md:space-y-8">
              <div className="p-6 md:p-8 rounded-2xl md:rounded-3xl bg-white/[0.03] border border-white/5 space-y-6">
                <h4 className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">Spesifikasi</h4>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-500"><Zap size={18} /></div>
                  <div><div className="text-[9px] font-bold text-white/30 uppercase tracking-widest">Kesulitan</div><div className="font-bold text-xs md:text-sm text-white">{project.technicalDetails?.complexity || "Medium"}</div></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-600/10 flex items-center justify-center text-purple-500"><Activity size={18} /></div>
                  <div><div className="text-[9px] font-bold text-white/30 uppercase tracking-widest">FPS Target</div><div className="font-bold text-xs md:text-sm text-white">{project.technicalDetails?.performance || "Optimized"}</div></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-green-600/10 flex items-center justify-center text-green-500"><Layers size={18} /></div>
                  <div><div className="text-[9px] font-bold text-white/30 uppercase tracking-widest">Pilar</div><div className="font-bold text-xs md:text-sm text-white">{project.readTime}</div></div>
                </div>
              </div>
              <a href={STUDIO_INFO.discord} target="_blank" className="w-full py-4 md:py-5 bg-white text-black text-center rounded-xl md:rounded-2xl font-black text-[10px] md:text-xs uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all block shadow-xl">Inkuiri Projek</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ScrollingText = () => (
  <div className="py-10 md:py-20 border-y border-white/5 overflow-hidden whitespace-nowrap bg-white/[0.01] relative z-10">
    <div className="animate-marquee flex items-center">
      {[...Array(10)].map((_, i) => (
        <span key={i} className="text-6xl md:text-[14rem] font-black font-heading text-white/[0.04] uppercase tracking-tighter select-none px-6 md:px-10 leading-none">S2P STUDIO</span>
      ))}
    </div>
  </div>
);

const Hero = ({ onNavigate }: { onNavigate: (id: string) => void }) => (
  <section className="relative min-h-[90vh] md:min-h-screen flex items-center pt-24 md:pt-20 overflow-hidden px-6 text-white">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-30 pointer-events-none">
      <div className="absolute top-1/4 left-1/4 w-72 md:w-[600px] h-72 md:h-[600px] bg-blue-600/20 blur-[120px] md:blur-[180px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 md:w-[500px] h-64 md:h-[500px] bg-indigo-600/10 blur-[120px] md:blur-[180px] rounded-full animate-pulse delay-700"></div>
    </div>
    <div className="container mx-auto relative z-10">
      <div className="max-w-5xl">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[9px] font-bold text-blue-400 mb-8 md:mb-10 animate-fade-in uppercase tracking-widest">Roblox Development & Aset Katalog</div>
        <h1 className="text-4xl xs:text-5xl md:text-9xl font-black font-heading tracking-tight leading-[0.95] md:leading-[0.85] mb-8 md:mb-10 uppercase">DEVELOPMENT <br /><span className="gradient-text">DONE RIGHT.</span></h1>
        <p className="text-base md:text-3xl text-white/50 mb-10 md:mb-16 max-w-3xl font-light leading-relaxed">Keahlian teknis dalam Building, Custom GUI, dan Scripting untuk mewujudkan visi game Roblox yang kompetitif.</p>
        <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
          <button onClick={() => onNavigate('portfolio')} className="w-full sm:w-auto px-10 py-5 bg-white text-black font-bold rounded-2xl flex items-center justify-center gap-3 shadow-2xl transition-transform hover:-translate-y-1">Lihat Galeri <ArrowRight size={20} /></button>
          <button onClick={() => onNavigate('contact')} className="w-full sm:w-auto px-10 py-5 bg-white/5 border border-white/10 text-white font-bold rounded-2xl flex items-center justify-center gap-3 transition-colors hover:bg-white/10">Mulai Diskusi</button>
        </div>
      </div>
    </div>
  </section>
);

const Overview = () => (
  <section id="overview" className="py-24 md:py-40 relative px-6 text-white">
    <div className="container mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
        <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-500 text-[10px] font-black uppercase tracking-widest mb-6 text-blue-500">Expertise</div>
        <h2 className="text-3xl md:text-6xl font-heading font-black mb-6 tracking-tighter uppercase leading-tight">PILAR PENGEMBANGAN</h2>
        <p className="text-white/40 text-base md:text-xl font-light">Kami menguasai tiga aspek kritikal dalam ekosistem Roblox.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 mb-20 md:mb-32">
        {[
          { icon: Hammer, title: 'BUILDING', color: 'blue', desc: 'Environment imersif dengan Future Lighting dan optimasi tinggi.' },
          { icon: Layout, title: 'CUSTOM GUI', color: 'purple', desc: 'Antarmuka modern, responsif, dan UX yang intuitif.' },
          { icon: Terminal, title: 'SCRIPTING', color: 'green', desc: 'Logika permainan efisien dan backend yang kuat.' }
        ].map((item, idx) => (
          <div key={idx} className={`p-8 md:p-12 rounded-[2.5rem] glass-card border-white/5 hover:border-${item.color}-500/30 transition-all duration-500 group`}>
            <div className={`w-14 h-14 bg-${item.color}-600 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-${item.color}-600/30 transition-transform group-hover:scale-110 group-hover:rotate-6`}><item.icon size={28} className="text-white" /></div>
            <h3 className="text-2xl font-black font-heading mb-4 uppercase tracking-tight">{item.title}</h3>
            <p className="text-white/50 text-sm md:text-base leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
      <div className="relative glass-card p-8 md:p-24 rounded-[3rem] border border-white/10 text-center overflow-hidden shadow-2xl">
         <div className="relative z-10">
           <h4 className="text-2xl md:text-5xl font-black font-heading mb-6 md:mb-8 uppercase tracking-tighter">STUDIO <span className="text-blue-500">KOMPREHENSIF.</span></h4>
           <p className="text-base md:text-xl text-white/40 font-light leading-relaxed mb-10 md:mb-12 max-w-2xl mx-auto">{STUDIO_INFO.longDesc}</p>
           <div className="grid grid-cols-2 md:flex md:flex-wrap justify-center gap-8 md:gap-16">
             {[{ val: '100%', label: 'Native' }, { val: '40+', label: 'Rilis' }, { val: '60FPS', label: 'Target' }].map((stat, i) => (
               <div key={i}><div className="text-3xl md:text-5xl font-black font-heading tracking-tighter mb-1 text-white">{stat.val}</div><div className="text-[9px] font-bold text-white/30 uppercase tracking-widest">{stat.label}</div></div>
             ))}
           </div>
         </div>
         <div className="absolute top-0 right-0 w-32 md:w-64 h-32 md:h-64 bg-blue-600/10 blur-[80px] md:blur-[100px] pointer-events-none"></div>
      </div>
    </div>
  </section>
);

const PortfolioSection = ({ projects, onSelectProject }: { projects: BlogPost[], onSelectProject: (p: BlogPost) => void }) => {
  const [filter, setFilter] = useState('Semua');
  const categories = ['Semua', 'Portofolio', 'Aset', 'Devlog'];
  const filteredPosts = useMemo(() => filter === 'Semua' ? projects : projects.filter(p => p.category === filter), [filter, projects]);

  return (
    <section id="portfolio" className="py-24 md:py-40 px-6 text-white">
      <div className="container mx-auto">
        <div className="flex flex-col gap-10 mb-16 md:mb-24">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-6xl font-heading font-black tracking-tighter mb-6 uppercase leading-tight">GALERI PORTOFOLIO</h2>
            <p className="text-white/40 text-base md:text-xl font-light">Showcase visual eksklusif dan daftar aset teknis standar premium.</p>
          </div>
          <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(cat => (
              <button key={cat} onClick={() => setFilter(cat)} className={`px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap ${filter === cat ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-white/5 text-white/40 border border-white/10'}`}>{cat}</button>
            ))}
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 text-white">
          {filteredPosts.map((post) => (
            <article key={post.id} onClick={() => onSelectProject(post)} className="group cursor-pointer flex flex-col h-full animate-fade-in text-white">
              <div className="relative aspect-[16/10] rounded-[2rem] overflow-hidden mb-6 border border-white/5 shadow-xl">
                <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700" />
                <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border border-white/10">{post.category}</div>
              </div>
              <div className="flex items-center gap-3 text-[9px] font-bold text-white/30 uppercase tracking-widest mb-3 text-white/30"><span>{post.date}</span><span className="w-1 h-1 rounded-full bg-blue-500/40"></span><span>{post.readTime}</span></div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors leading-snug tracking-tight text-white">{post.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed mb-6 line-clamp-2 text-white/40">{post.excerpt}</p>
              <div className="mt-auto pt-5 border-t border-white/5 flex items-center justify-between opacity-50 group-hover:opacity-100 transition-opacity"><div className="text-[10px] font-bold text-white/40 uppercase tracking-widest text-white/40">Detail Projek</div><ArrowRight size={16} className="text-blue-500" /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="py-24 md:py-40 px-6 text-white">
    <div className="container mx-auto">
      <div className="relative glass-card p-8 md:p-32 rounded-[3rem] md:rounded-[4rem] overflow-hidden border border-white/10 shadow-2xl">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-blue-600/5 blur-[120px] pointer-events-none"></div>
        <div className="relative z-10 grid lg:grid-cols-2 gap-16 md:gap-32 items-center">
          <div>
            <div className="inline-block px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-500 text-[10px] font-black uppercase tracking-widest mb-8 text-blue-500">Let's Talk</div>
            <h2 className="text-4xl md:text-7xl font-heading font-black tracking-tighter mb-8 leading-[0.95] uppercase text-white">BANGUN VISI <br /><span className="text-blue-500">DENGAN KAMI.</span></h2>
            <p className="text-white/40 text-base md:text-xl font-light mb-12 leading-relaxed max-w-lg text-white/40">Mari diskusikan bagaimana kami bisa menghidupkan proyek impian Anda di Roblox.</p>
            <a href={STUDIO_INFO.discord} target="_blank" className="flex items-center gap-6 p-6 md:p-8 rounded-[2rem] glass-card border-white/5 hover:border-blue-500/50 hover:bg-blue-600/5 transition-all group text-white">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-[#5865F2] flex items-center justify-center shrink-0 shadow-lg shadow-blue-600/20"><MessageCircle size={28} className="text-white" /></div>
              <div><h4 className="font-bold text-lg md:text-xl text-white">DM Lead Developer</h4><p className="text-xs md:text-sm text-white/30 text-white/30">Hubungi kami langsung via Discord.</p></div>
              <ExternalLink size={18} className="ml-auto text-white/20 group-hover:text-white" />
            </a>
          </div>
          <div className="hidden lg:block text-white">
            <div className="p-12 md:p-16 rounded-[3rem] bg-white/5 border border-white/5 space-y-10 text-white">
              <p className="text-2xl md:text-3xl font-light text-white/80 leading-snug italic">"Kami mendedikasikan setiap baris kode dan setiap part untuk kualitas terbaik."</p>
              <div className="flex items-center gap-5 text-white">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 border border-white/10 shadow-lg"></div>
                <div>
                  <div className="font-black text-lg text-white">S2P Team</div>
                  <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest text-white/30">Pemula Developer</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-20 border-t border-white/5 bg-black/40 px-6 text-white">
    <div className="container mx-auto text-white">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-16 mb-20 text-white">
        <div className="md:col-span-2 text-white">
          <div className="text-2xl font-bold font-heading tracking-tighter flex items-center gap-3 mb-6 text-white">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20"><Code2 size={22} className="text-white" /></div>
            <span className="text-white">S2P<span className="text-blue-500">STUDIO</span></span>
          </div>
          <p className="text-white/30 text-sm max-w-sm leading-relaxed mb-8 text-white/30">Premium Roblox Studio Development: Building, Custom GUI, and Scripting.</p>
          <div className="flex gap-4">
            {[Twitter, Linkedin, Github].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-white/30 hover:text-white transition-all text-white/30"><Icon size={18} /></a>
            ))}
          </div>
        </div>
        {['Eksplorasi', 'Hubungi'].map((title, i) => (
          <div key={i}>
            <h5 className="font-bold text-xs uppercase tracking-[0.3em] text-blue-500 mb-6">{title}</h5>
            <ul className="space-y-3 text-sm font-medium text-white/30 text-white/30">
              {i === 0 ? (
                <><li><button className="hover:text-white transition-colors">Visi Developer</button></li><li><button className="hover:text-white transition-colors">Portofolio</button></li></>
              ) : (
                <><li><a href={STUDIO_INFO.discord} target="_blank" className="hover:text-white">Discord</a></li><li><button className="hover:text-white">Karir</button></li></>
              )}
            </ul>
          </div>
        ))}
      </div>
      <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-white">
        <div className="text-center md:text-left text-white"><div className="text-white/20 text-[9px] font-bold uppercase tracking-[0.3em] mb-1 text-white/20">&copy; {new Date().getFullYear()} S2P STUDIO. Building • Custom GUI • Scripting.</div><div className="text-white/10 text-[8px] font-medium tracking-[0.2em] uppercase text-white/10">website by Senyooo</div></div>
        <div className="text-white/10 text-[9px] italic text-center md:text-right uppercase tracking-widest text-white/10">Portofolio & Catalog Only</div>
      </div>
    </div>
  </footer>
);

const AdminPage = ({ projects, setProjects }: { projects: BlogPost[], setProjects: React.Dispatch<React.SetStateAction<BlogPost[]>> }) => {
  const [pin, setPin] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editingProject, setEditingProject] = useState<Partial<BlogPost> | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  useEffect(() => {
    if (editingProject) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [editingProject]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("File terlalu besar (Maks 2MB)");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (editingProject) {
          setEditingProject({ ...editingProject, imageUrl: reader.result as string });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center p-6 bg-[#050505] text-white">
        <div className="w-full max-w-md glass-card p-10 md:p-12 rounded-[2.5rem] text-center border-white/10 shadow-2xl">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-blue-600/30 text-white"><Lock size={28} className="text-white" /></div>
          <h2 className="text-2xl md:text-3xl font-black font-heading mb-4 uppercase tracking-tighter text-white">Admin Login</h2>
          <form onSubmit={(e) => { e.preventDefault(); if (pin === '1234') setIsAuthenticated(true); else alert('PIN Salah!'); }} className="space-y-6">
            <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="••••" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-center text-2xl tracking-[1em] focus:ring-1 focus:ring-blue-600 outline-none text-white transition-all text-white" />
            <button className="w-full py-4 bg-white text-black font-bold rounded-2xl hover:bg-blue-600 hover:text-white transition-all shadow-xl">Akses Panel</button>
            <Link to="/" className="block text-[10px] text-white/20 uppercase font-bold tracking-widest text-white/20">Kembali ke Beranda</Link>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-[#050505] px-6 text-white">
      <div className="container mx-auto text-white">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12 text-white">
          <div className="text-white"><h1 className="text-3xl md:text-5xl font-black font-heading tracking-tighter uppercase mb-2 text-white">Management</h1><p className="text-white/40 text-sm text-white/40">Kelola katalog portofolio secara lokal.</p></div>
          <div className="flex flex-wrap gap-4 w-full md:w-auto text-white">
             <button onClick={() => { setEditingProject({ title: '', category: 'Portofolio', imageUrl: '', excerpt: '', technicalDetails: { overview: '', challenges: [], performance: '', complexity: 'Medium' }, readTime: 'Building' }); }} className="flex-1 md:flex-none px-6 py-4 bg-blue-600 text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg hover:bg-blue-500 transition-all"><Plus size={18} /> Tambah Projek</button>
             <button onClick={() => setIsAuthenticated(false)} className="flex-1 md:flex-none px-6 py-4 bg-white/5 border border-white/10 text-white/40 rounded-2xl hover:text-white transition-all text-white/40">Logout</button>
          </div>
        </div>
        <div className="grid gap-4 text-white">
          {projects.map(p => (
            <div key={p.id} className="glass-card p-4 md:p-6 rounded-[1.5rem] border-white/5 flex flex-col sm:flex-row items-center gap-6 group text-white">
              <img src={p.imageUrl} className="w-full sm:w-32 h-24 rounded-xl object-cover border border-white/10 shadow-lg" alt="" />
              <div className="flex-1 text-center sm:text-left text-white">
                <div className="text-[9px] font-black text-blue-500 uppercase tracking-widest mb-1 text-blue-500">{p.category}</div>
                <h3 className="font-bold text-lg mb-1 text-white">{p.title}</h3>
                <p className="text-xs text-white/30 line-clamp-1 text-white/30">{p.excerpt}</p>
              </div>
              <div className="flex gap-2 shrink-0 w-full sm:w-auto text-white">
                <button onClick={() => setEditingProject(p)} className="flex-1 sm:flex-none w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/30 hover:text-white hover:bg-blue-600 transition-all shadow-md text-white/30"><Edit3 size={18} /></button>
                <button onClick={() => { if(confirm('Hapus projek?')) setProjects(projects.filter(x => x.id !== p.id)); }} className="flex-1 sm:flex-none w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/30 hover:text-red-500 hover:bg-red-500/10 transition-all shadow-md text-white/30"><Trash2 size={18} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {editingProject && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-6 animate-fade-in text-white">
          {/* Backdrop: 20% Black Overlay + Blur */}
          <div className="absolute inset-0 bg-black/20 backdrop-blur-md transition-all duration-300" onClick={() => setEditingProject(null)}></div>
          
          <div className="relative w-full max-w-2xl bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] flex flex-col shadow-[0_30px_100px_rgba(0,0,0,0.8)] overflow-hidden animate-scale-in max-h-[90vh] text-white">
            <div className="p-6 md:p-8 border-b border-white/5 flex justify-between items-center bg-white/[0.02] text-white">
               <div>
                 <h2 className="text-xl md:text-2xl font-black font-heading uppercase tracking-tighter text-white">Editor Projek</h2>
                 <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold text-white/30">Mode Pengeditan Mobile & Desktop</p>
               </div>
               <button onClick={() => setEditingProject(null)} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/5 transition-colors text-white/50 hover:text-white text-white/50"><X size={20} /></button>
            </div>
            
            <form onSubmit={(e) => {
              e.preventDefault();
              if (editingProject.id) {
                setProjects(projects.map(p => p.id === editingProject.id ? (editingProject as BlogPost) : p));
              } else {
                setProjects([...projects, { ...editingProject, id: Date.now().toString(), date: 'Mei 2024' } as BlogPost]);
              }
              setEditingProject(null);
            }} className="p-6 md:p-8 overflow-y-auto space-y-8 flex-1 custom-scrollbar text-white">
               
               {/* File Upload Section */}
               <div className="space-y-4 text-white">
                 <label className="text-[10px] font-black text-blue-500 uppercase tracking-widest flex items-center gap-2 text-blue-500"><Upload size={12} /> Aset Visual Projek</label>
                 <div className="flex flex-col gap-4 text-white">
                    {editingProject.imageUrl ? (
                      <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/10 shadow-inner bg-black/40 text-white">
                        <img src={editingProject.imageUrl} className="w-full h-full object-cover" alt="Preview" />
                        <button type="button" onClick={() => setEditingProject({...editingProject, imageUrl: ''})} className="absolute top-2 right-2 bg-red-600 p-2 rounded-xl shadow-lg hover:scale-105 transition-all text-white"><Trash2 size={16} /></button>
                      </div>
                    ) : (
                      <button type="button" onClick={() => fileInputRef.current?.click()} className="w-full aspect-video rounded-2xl border-2 border-dashed border-white/10 bg-white/5 flex flex-col items-center justify-center gap-3 hover:bg-white/[0.08] hover:border-blue-500/50 transition-all text-white/40 group">
                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:text-blue-500 transition-colors"><FileImage size={24} /></div>
                        <div className="text-center">
                          <div className="text-xs font-bold text-white/60 text-white/60">Ketuk untuk Unggah Gambar</div>
                          <div className="text-[9px] uppercase tracking-widest mt-1 text-white/40">Galeri / File (Max 2MB)</div>
                        </div>
                      </button>
                    )}
                    <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
                 </div>
               </div>

               <div className="grid md:grid-cols-2 gap-6 text-white">
                 <div className="space-y-3 text-white">
                   <label className="text-[10px] font-black text-blue-500 uppercase tracking-widest flex items-center gap-2 text-blue-500"><Layout size={12} /> Judul Projek</label>
                   <input required className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none text-white transition-all placeholder:text-white/10" placeholder="Contoh: City District" value={editingProject.title} onChange={e => setEditingProject({...editingProject, title: e.target.value})} />
                 </div>
                 <div className="space-y-3 text-white">
                   <label className="text-[10px] font-black text-blue-500 uppercase tracking-widest flex items-center gap-2 text-blue-500"><Layers size={12} /> Kategori</label>
                   <select className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:ring-2 focus:ring-blue-600 outline-none text-white transition-all appearance-none cursor-pointer text-white" value={editingProject.category} onChange={e => setEditingProject({...editingProject, category: e.target.value as any})}>
                     {['Portofolio', 'Aset', 'Devlog', 'Update'].map(c => <option key={c} value={c} className="bg-[#0a0a0a] text-white">{c}</option>)}
                   </select>
                 </div>
               </div>

               <div className="space-y-3 text-white">
                 <label className="text-[10px] font-black text-blue-500 uppercase tracking-widest flex items-center gap-2 text-blue-500"><ImageIcon size={12} /> Atau URL Gambar Luar</label>
                 <div className="relative group text-white">
                   <input className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 pl-12 focus:ring-2 focus:ring-blue-600 outline-none text-white transition-all text-white" placeholder="https://domain.com/image.jpg" value={editingProject.imageUrl?.startsWith('data:') ? '' : editingProject.imageUrl} onChange={e => setEditingProject({...editingProject, imageUrl: e.target.value})} />
                   <LinkIcon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-blue-500 transition-colors" />
                 </div>
               </div>

               <div className="space-y-3 text-white">
                 <label className="text-[10px] font-black text-blue-500 uppercase tracking-widest flex items-center gap-2 text-blue-500"><Activity size={12} /> Ringkasan Deskripsi</label>
                 <textarea required className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 h-28 resize-none outline-none text-white focus:ring-2 focus:ring-blue-600 transition-all placeholder:text-white/10 text-white" placeholder="Deskripsi pendek untuk tampilan kartu di galeri..." value={editingProject.excerpt} onChange={e => setEditingProject({...editingProject, excerpt: e.target.value})} />
               </div>

               <div className="pt-4 flex flex-col md:flex-row gap-4 sticky bottom-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a] to-transparent py-4 z-10 text-white">
                  <button type="submit" className="flex-1 py-5 bg-blue-600 text-white font-black text-xs uppercase tracking-widest rounded-2xl flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(37,99,235,0.3)] hover:bg-blue-500 active:scale-95 transition-all text-white"><Save size={18} /> Simpan Katalog</button>
                  <button type="button" onClick={() => setEditingProject(null)} className="px-10 py-5 bg-white/5 border border-white/10 rounded-2xl text-white/40 font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all text-white/40">Batal</button>
               </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

function App() {
  const [projects, setProjects] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('s2p_projects');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });
  
  const [selectedProject, setSelectedProject] = useState<BlogPost | null>(null);

  useEffect(() => {
    localStorage.setItem('s2p_projects', JSON.stringify(projects));
  }, [projects]);

  const handleManualNav = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = window.innerWidth < 768 ? 80 : 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <Router>
      <div className="min-h-screen selection:bg-blue-500 selection:text-white overflow-x-hidden bg-[#050505] text-white">
        <Navbar />
        <main className="text-white">
          <Routes>
            <Route path="/" element={
              <>
                <Hero onNavigate={handleManualNav} />
                <ScrollingText />
                <Overview />
                <PortfolioSection projects={projects} onSelectProject={setSelectedProject} />
                <Contact />
              </>
            } />
            <Route path="/admin" element={<AdminPage projects={projects} setProjects={setProjects} />} />
          </Routes>
        </main>
        <Footer />
        <Assistant />
        {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
      </div>
    </Router>
  );
}

export default App;
