import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import Footer from '@/components/layout/Footer';
import { AnimatedContent } from '@/components/animations/AnimatedContent';
import { SERVICES_DETAIL } from '@/data/servicesData';
import { mockProjects } from '@/data/mockProjects';
import AdsInsightsCharts from '@/components/portfolio/AdsInsightsCharts';

// Dynamically glob all WebP files in the Portfolio Images directory
const galleryGlob = import.meta.glob<{ default: string }>('../assets/Portfolio Images/**/*.webp', { eager: true });

// Map project slugs to their respective asset subfolders
const folderMapping: Record<string, string> = {
  'albatross-edvisors-social-media-graphics': 'Albatross',
  'daehan-links-social-media-ads-management': 'Daehan Links',
  'hdo-pakistan-branding-graphics': 'HDO Pakistan',
  'kingdom-watch-company-social-graphics': 'Kingdom Watch Company',
  'nma-watch-guy-graphics-ads': 'Nma Watch Guy',
  'sa-cosmetics-posters-video-boost': 'SA Cosmetics',
  'sam-associates-study-abroad-graphics': 'SAM Associates',
  'syloflow-complete-branding-service': 'Syloflow',
  'gold-of-himalaya-shopify-meta-ads': 'Gold Of Himalya',
  'tooth-clinic-mansehra-meta-ads': 'Tooth Clinic',
  'sterling-smiles': 'Sterling Smiles'
};

const renderPortableText = (blocks: any[] | undefined) => {
  if (!blocks || blocks.length === 0) return <p className="text-gray-400 text-lg leading-relaxed">Detailed content for this project will be available soon.</p>;

  return blocks.map((block, idx) => {
    if (block._type !== 'block') return null;
    const text = block.children?.map((child: any) => child.text).join('');
    
    switch (block.style) {
      case 'h2': return <h2 key={idx} className="text-3xl font-bold mt-12 mb-6 text-white">{text}</h2>;
      case 'h3': return <h3 key={idx} className="text-xl font-bold mt-8 mb-4 text-white/90">{text}</h3>;
      default: return <p key={idx} className="text-gray-400 text-lg leading-relaxed mb-6">{text}</p>;
    }
  });
};


const CaseStudy = () => {
  const { slug } = useParams<{ slug: string }>();
  const activeProject = mockProjects.find(p => p.slug.current === slug);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  useEffect(() => {
    if (!selectedImage) return;
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelectedImage(null); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [selectedImage]);
  const relatedMap: Record<string, string[]> = {
    'Social Media Advertising': ['smm','digital-marketing'],
    'Social Media Management': ['social-media-management','smm'],
    'Graphics Design': ['graphics-designing','social-media-management'],
    'Web Development': ['web-development','ui-ux-designing'],
    'E-Commerce Development': ['online-shops','digital-marketing'],
    'Custom Software Development': ['custom-app-development','quality-assurance'],
    'Artificial Intelligence': ['custom-app-development','consulting-services'],
    'Content Creation': ['content-writing','social-media-management'],
    'Video Editing': ['social-media-management','digital-marketing'],
  };
  const relatedServices = activeProject ? relatedMap[activeProject.category] || [] : [];
  const activeFolder = activeProject ? folderMapping[activeProject.slug.current] : null;
  const projectImages = activeFolder 
    ? Object.keys(galleryGlob)
        .filter(key => key.includes(`/Portfolio Images/${activeFolder}/`))
        .map(key => galleryGlob[key].default)
    : [];
  
  return (
    <div className="bg-[#030303] min-h-screen text-white selection:bg-green-500/30">

      
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[-5%] w-[500px] h-[500px] bg-green-500/[0.03] blur-[120px]" />
        <div className="absolute bottom-[20%] right-[-5%] w-[400px] h-[400px] bg-blue-600/[0.03] blur-[120px]" />
        <div className="absolute inset-0 grid-bg-fade opacity-30" />
      </div>

      <main className="relative z-10 pt-24 sm:pt-28 md:pt-32 pb-20 sm:pb-28 md:pb-32">
        {activeProject ? (
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            {/* Breadcrumb */}
            <AnimatedContent direction="up">
              <HashLink 
                smooth
                to="/portfolio" 
                className="inline-flex items-center gap-2 text-gray-500 hover:text-green-400 transition-colors mb-12 group"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform"><path d="m15 18-6-6 6-6"/></svg>
                <span className="text-sm font-medium tracking-wide uppercase">Back to Portfolio</span>
              </HashLink>
            </AnimatedContent>

            {/* Header Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-20">
              <div className="lg:col-span-8">
                <AnimatedContent direction="up" delay={0.1}>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-[10px] font-bold tracking-widest uppercase">
                      {activeProject.category}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span className="text-gray-500 text-[10px] font-bold tracking-widest uppercase">Case Study</span>
                  </div>
                  <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
                    {activeProject.title}
                  </h1>
                </AnimatedContent>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <AnimatedContent direction="up" delay={0.2}>
                  <p className="text-gray-400 text-lg leading-relaxed max-w-sm lg:ml-auto">
                    {activeProject.slug.current.includes('-demo') ? 'An interactive demonstration of our development capabilities.' : 'Explore the project requirements, approach and deliverables.'}
                  </p>
                </AnimatedContent>
              </div>
            </div>

            {/* Hero Image */}
            <AnimatedContent direction="up" delay={0.3}>
              <div className="relative aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9] rounded-[1.5rem] sm:rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border border-white/[0.08] shadow-2xl group mb-16 sm:mb-24 md:mb-32 bg-[#050505]">
                {activeProject.image3D ? (
                  <div className="absolute inset-0 w-full h-full">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#050505] via-[#0A0A0A] to-green-900/20" />
                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.2) 1px, transparent 0)', backgroundSize: '32px 32px' }} />

                    {/* Left Side Props */}
                    <div className="absolute left-0 top-0 bottom-0 w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center pointer-events-none z-10">
                      <div className="w-16 h-1 bg-gradient-to-r from-green-500 to-transparent mb-6 md:mb-8" />
                      <div className="text-white/[0.04] font-black text-4xl xs:text-5xl md:text-8xl tracking-tighter uppercase leading-[0.85] break-words">
                        {activeProject.category.split('/')[0].trim()}<br/>
                        Overview
                      </div>
                      
                      <div className="mt-8 md:mt-12 flex flex-wrap gap-2 md:gap-3">
                        {activeProject.techStack?.slice(0, 4).map((t: string) => (
                          <div key={t} className="px-3 py-1.5 md:px-4 md:py-2 rounded-xl md:rounded-2xl bg-white/[0.03] border border-white/[0.05] backdrop-blur-md text-white/40 text-[10px] md:text-xs font-mono uppercase tracking-widest shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
                            {t}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right Side 3D Image */}
                    <div className="absolute top-0 bottom-0 -right-4 md:-right-10 w-[80%] md:w-[60%] flex items-center justify-end pointer-events-none z-20">
                      <img
                        src={activeProject.image3D}
                        alt={`${activeProject.title} 3D Preview`}
                        className="w-full h-[120%] object-contain object-right transition-transform duration-1000 group-hover:scale-105 group-hover:-translate-x-2 md:group-hover:-translate-x-4 drop-shadow-[0_40px_60px_rgba(0,0,0,0.8)]"
                      />
                    </div>
                  </div>
                ) : activeProject.image ? (
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-white/5 to-transparent flex items-center justify-center">
                    <span className="text-gray-500 font-mono text-xs tracking-widest uppercase italic">High-Fidelity Preview: {activeProject.title}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 pointer-events-none" />
              </div>
            </AnimatedContent>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
              {/* Sidebar Info */}
              <div className="lg:col-span-4 space-y-12 order-2 lg:order-1">
                <AnimatedContent direction="up" delay={0.4}>
                  <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm">
                    <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Technologies Used</h3>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.techStack?.map((tech: string, i: number) => (
                        <span key={i} className="px-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.06] text-gray-300 text-sm font-medium hover:bg-white/[0.08] transition-colors">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </AnimatedContent>

                {activeProject.liveUrl && (
                  <AnimatedContent direction="up" delay={0.45}>
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative flex items-center justify-between p-6 rounded-3xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 hover:from-green-500/20 hover:to-emerald-500/20 border border-green-500/30 hover:border-green-500/50 transition-all duration-300 shadow-[0_0_20px_rgba(34,197,94,0.05)] hover:shadow-[0_0_30px_rgba(34,197,94,0.15)] overflow-hidden"
                    >
                      {/* Decorative glowing gradient effect */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.15)_0%,transparent_70%)]" />
                      <div className="relative z-10 flex flex-col">
                        <span className="text-[10px] font-bold text-green-400 uppercase tracking-widest mb-1">Live Application</span>
                        <span className="text-lg font-bold text-white group-hover:text-green-300 transition-colors">Visit Live Demo</span>
                      </div>
                      <div className="relative z-10 p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-green-500 group-hover:text-black group-hover:border-transparent transition-all duration-300">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
                      </div>
                    </a>
                  </AnimatedContent>
                )}

                <AnimatedContent direction="up" delay={0.5}>
                  <div className="p-8 rounded-3xl bg-gradient-to-br from-green-500/10 to-transparent border border-green-500/20">
                    <h3 className="text-sm font-bold text-green-400 uppercase tracking-widest mb-4">The Impact</h3>
                    <p className="text-gray-300 leading-relaxed">
                      Review the project scope, solution and available deliverables below. Results depend on project context; no universal performance improvement is assumed.
                    </p>
                  </div>
                </AnimatedContent>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-8 order-1 lg:order-2">
                <AnimatedContent direction="up" delay={0.4}>
                  <div className="space-y-16">
                    <section>
                      <h2 className="text-green-500 font-mono text-sm tracking-widest uppercase mb-6 flex items-center gap-4">
                        <span className="w-8 h-[1px] bg-green-500/30" />
                        The Challenge
                      </h2>
                      <div className="prose prose-invert max-w-none">
                        {renderPortableText(activeProject.challenge)}
                      </div>
                    </section>

                    <section>
                      <h2 className="text-blue-500 font-mono text-sm tracking-widest uppercase mb-6 flex items-center gap-4">
                        <span className="w-8 h-[1px] bg-blue-500/30" />
                        The Solution
                      </h2>
                      <div className="prose prose-invert max-w-none">
                        {renderPortableText(activeProject.solution)}
                      </div>
                    </section>
                  </div>
                </AnimatedContent>
              </div>
            </div>

            {/* Ads Insights Charts Showcase */}
            {(activeProject.slug.current === 'daehan-links-social-media-ads-management' || 
              activeProject.slug.current === 'gold-of-himalaya-shopify-meta-ads' ||
              activeProject.slug.current === 'tooth-clinic-mansehra-meta-ads' ||
              activeProject.slug.current === 'sterling-smiles') && (
              <AdsInsightsCharts slug={activeProject.slug.current} />
            )}

            {/* Campaign Video Showcase */}
            {activeProject && 'videos' in activeProject && Array.isArray((activeProject as any).videos) && (activeProject as any).videos.length > 0 && (
              <AnimatedContent direction="up" delay={0.5}>
                <section className="mt-24 sm:mt-32">
                  <div className="flex flex-col mb-12">
                    <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold tracking-widest uppercase self-start mb-4">
                      Creative Deliverables
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight flex items-center gap-4">
                      Campaign Reels & Video Creative Assets
                    </h2>
                    <p className="text-gray-400 mt-2 max-w-2xl leading-relaxed">
                      Actual high-performing video creatives produced and managed for the campaigns. Scroll horizontally or swipe to view the dynamic content.
                    </p>
                  </div>

                  {/* Horizontal Scroll Snap Container */}
                  <div className="flex gap-6 overflow-x-auto pb-8 pt-4 px-2 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent snap-x snap-mandatory">
                    {(activeProject as any).videos.map((video: any, idx: number) => {
                      const isString = typeof video === 'string';
                      const type = isString ? 'instagram' : video.type;
                      const id = isString ? video : video.id;

                      const embedUrl = type === 'instagram'
                        ? `https://www.instagram.com/reel/${id}/embed/`
                        : `https://www.tiktok.com/embed/v2/${id}`;

                      return (
                        <div 
                          key={idx} 
                          className="flex-shrink-0 w-[300px] snap-center flex flex-col"
                        >
                          {/* Glassmorphic Mobile Phone Mockup Frame */}
                          <div className="relative mx-auto w-full aspect-[9/16] rounded-[2rem] border-[4px] border-white/10 bg-[#09090c] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden group hover:border-green-500/30 transition-all duration-500 flex flex-col justify-between">
                            {/* Phone Speaker/Notch Decor */}
                            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-16 h-3 bg-white/10 rounded-full z-20 flex items-center justify-center">
                              <div className="w-8 h-[2px] bg-white/20 rounded-full" />
                            </div>

                            {/* Iframe container */}
                            <div className="w-full h-full pt-8 pb-4 px-1 flex-1">
                              <iframe 
                                src={embedUrl}
                                className="w-full h-full rounded-2xl bg-black border-0"
                                scrolling="no"
                                allowFullScreen={false}
                                allow="encrypted-media"
                                title={`Campaign Video Creative ${idx + 1}`}
                              />
                            </div>
                          </div>

                          {/* Fallback / View Link */}
                          <div className="mt-4 text-center">
                            <a 
                              href={type === 'instagram' ? `https://www.instagram.com/reel/${id}/` : `https://www.tiktok.com/video/${id}`} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-green-400 font-mono transition-colors"
                            >
                              <span>View on {type === 'instagram' ? 'Instagram' : 'TikTok'}</span>
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </AnimatedContent>
            )}

            {/* Gallery Showcase Section */}
            {projectImages.length > 0 && (
              <AnimatedContent direction="up" delay={0.5}>
                <section className="mt-24 sm:mt-32">
                  <h2 className="text-white text-2xl font-bold mb-8 flex items-center gap-4">
                    <span className="w-8 h-[1px] bg-green-500/30" />
                    Project Deliverables & Creative Visuals
                  </h2>
                  <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
                    {projectImages.map((src, i) => (
                      <button type="button"
                        key={i} 
                        onClick={() => setSelectedImage(src)}
                        aria-label={`Open ${activeProject.title} deliverable ${i + 1}`}
                        className="break-inside-avoid rounded-2xl overflow-hidden border border-white/[0.08] hover:border-green-500/30 transition-all duration-300 group cursor-pointer bg-white/[0.02] shadow-lg"
                      >
                        <img 
                          src={src} 
                          alt={`${activeProject.title} – deliverable ${i + 1}`}
                          className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500" 
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                </section>
              </AnimatedContent>
            )}

            <section className="mt-20">
              <h2 className="text-2xl font-bold mb-5">Related services</h2>
              <div className="flex flex-wrap gap-4">{relatedServices.map(slug => <Link key={slug} to={'/services/' + slug} className="text-green-400 border border-white/10 rounded-xl px-4 py-3 hover:border-green-500">{SERVICES_DETAIL[slug]?.title}</Link>)}</div>
            </section>
            {/* Next Project Link */}
            <AnimatedContent direction="up" delay={0.6}>
              <div className="mt-32 pt-20 border-t border-white/[0.06] flex justify-center">
                <Link 
                  to="/portfolio"
                  className="group flex flex-col items-center gap-4 text-center"
                >
                  <span className="text-gray-500 text-xs font-bold tracking-[0.3em] uppercase">Next Adventure</span>
                  <span className="text-4xl md:text-6xl font-bold text-white group-hover:text-green-500 transition-colors flex items-center gap-4">
                    View Portfolio
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-4 transition-transform"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  </span>
                </Link>
              </div>
            </AnimatedContent>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto px-6 text-center py-40">
            <h1 className="text-6xl font-extrabold mb-8">Project <span className="text-green-500">Not Found</span></h1>
            <p className="text-gray-500 text-xl mb-12 max-w-lg mx-auto">
              The project you're looking for doesn't exist or has been moved.
            </p>
            <Link to="/" className="inline-flex items-center gap-2 bg-white text-black font-bold px-8 py-4 rounded-full hover:bg-green-500 transition-all">
              Return Home
            </Link>
          </div>
        )}
      </main>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          role="dialog" aria-modal="true" aria-label="Project image preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 transition-all duration-300 animate-in fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white/60 hover:text-white cursor-pointer transition-colors p-2 rounded-full bg-white/5 border border-white/10"
            aria-label="Close lightbox" autoFocus onClick={() => setSelectedImage(null)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
          <img 
            src={selectedImage} 
            alt="Full screen project deliverable preview" 
            className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <Footer />
    </div>
  );
};

export default CaseStudy;
