import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Heart, Maximize2, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/siteData';
import { BeforeAfterSlider, Breadcrumbs, SafeImage, SectionHeader } from '../components/SharedUI';

const PROJECT_FILTERS = [
  'All',
  'Lawns',
  'Gardens',
  'Patios',
  'Walkways',
  'Retaining Walls',
  'Outdoor Kitchens',
  'Lighting',
  'Irrigation',
  'Favorites',
];

export function ProjectsPage() {
  const [filter, setFilter] = useState('All');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [lightboxItem, setLightboxItem] = useState<ProjectItem | null>(null);

  const toggleFav = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const filtered = PROJECTS.filter((p) => {
    if (filter === 'All') return true;
    if (filter === 'Favorites') return favorites.includes(p.id);
    return p.category === filter;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <Breadcrumbs items={[{ label: 'Projects & Portfolio' }]} />
      <SectionHeader
        eyebrow="Our Work"
        title="Residential & Commercial Landscape Portfolio"
        description="Filter by project type, save favorites to discuss at your estimate, or drag the comparison slider."
      />

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter projects">
        {PROJECT_FILTERS.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={filter === cat}
            onClick={() => setFilter(cat)}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
              filter === cat
                ? 'bg-[#3E2F23] text-[#F6F5F0]'
                : 'bg-white border border-[#3E2F23]/15 text-[#3E2F23] hover:bg-[#E8EBE0]'
            }`}
          >
            {cat === 'Favorites' ? `Favorites (${favorites.length})` : cat}
          </button>
        ))}
      </div>

      {/* Featured Interactive Slider */}
      <div className="rounded-[18px] bg-[#E8EBE0] p-6 sm:p-8 mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <BeforeAfterSlider
            beforeSrc={PROJECTS[0].beforeImage}
            afterSrc={PROJECTS[0].afterImage}
            beforeAlt="Yard before renovation"
            afterAlt="Yard after renovation"
          />
        </div>
        <div className="lg:col-span-5 space-y-3">
          <p className="text-xs font-medium text-[#78726A]">Interactive Comparison</p>
          <h2 className="text-2xl font-semibold text-[#3E2F23]">{PROJECTS[0].title}</h2>
          <p className="text-sm text-[#2A2723]/80 leading-relaxed">{PROJECTS[0].summary}</p>
          <Link to={`/projects/${PROJECTS[0].slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4C9A2A] hover:underline">
            View case study <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Gallery Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-[14px] bg-white border border-[#3E2F23]/10 p-12 text-center space-y-3">
          <p className="text-lg font-semibold text-[#3E2F23]">No projects match &ldquo;{filter}&rdquo; yet.</p>
          <p className="text-sm text-[#78726A]">
            {filter === 'Favorites'
              ? 'Tap the heart icon on any project card to save favorites here.'
              : 'Browse all categories to inspect our completed installations.'}
          </p>
          <button
            type="button"
            onClick={() => setFilter('All')}
            className="rounded-full bg-[#4C9A2A] px-5 py-2 text-sm font-semibold text-white"
          >
            Show All Projects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((proj) => {
            const isFav = favorites.includes(proj.id);
            return (
              <div key={proj.id} className="group rounded-[14px] bg-white border border-[#3E2F23]/10 overflow-hidden shadow-sm">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#E8EBE0]">
                  <SafeImage
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleFav(proj.id)}
                      aria-label={isFav ? `Remove ${proj.title} from favorites` : `Save ${proj.title} to favorites`}
                      className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors ${
                        isFav ? 'bg-[#4C9A2A] text-white' : 'bg-[#3E2F23]/75 text-white hover:bg-[#3E2F23]'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-white' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxItem(proj)}
                      aria-label={`Open full preview of ${proj.title}`}
                      className="w-9 h-9 rounded-full bg-[#3E2F23]/75 text-white hover:bg-[#3E2F23] flex items-center justify-center backdrop-blur-sm transition-colors"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="p-5 space-y-2">
                  <p className="text-xs text-[#78726A]">{proj.category} · {proj.location}</p>
                  <h3 className="text-lg font-semibold text-[#3E2F23]">{proj.title}</h3>
                  <p className="text-sm text-[#78726A] leading-relaxed">{proj.summary}</p>
                  <div className="pt-3 flex items-center justify-between text-xs border-t border-[#3E2F23]/8">
                    <span className="font-semibold text-[#3E2F23] tabular-nums">{proj.budgetRange}</span>
                    <Link to={`/projects/${proj.slug}`} className="font-semibold text-[#4C9A2A] hover:underline inline-flex items-center gap-1">
                      Case Study <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-[85] bg-[#2A2723]/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
        >
          <div className="relative max-w-4xl w-full rounded-[16px] bg-[#F6F5F0] overflow-hidden shadow-2xl">
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#3E2F23]/85 text-white flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-[16/10] bg-[#E8EBE0]">
              <SafeImage src={lightboxItem.afterImage} alt={lightboxItem.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-[#3E2F23]">{lightboxItem.title}</h3>
                <p className="text-xs text-[#78726A]">{lightboxItem.location} · {lightboxItem.timeline} · {lightboxItem.budgetRange}</p>
              </div>
              <Link
                to={`/projects/${lightboxItem.slug}`}
                onClick={() => setLightboxItem(null)}
                className="rounded-full bg-[#4C9A2A] px-5 py-2 text-sm font-semibold text-white"
              >
                Open Case Study
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function CaseStudyPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-3xl font-semibold text-[#3E2F23]">Case Study Not Found</h1>
        <Link to="/projects" className="inline-flex rounded-full bg-[#4C9A2A] px-6 py-3 text-sm font-semibold text-white">
          Back to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12">
      <div>
        <Breadcrumbs items={[{ label: 'Projects', to: '/projects' }, { label: project.title }]} />
        <p className="text-sm font-medium text-[#4C9A2A]">{project.category} · {project.location}</p>
        <h1 className="text-3xl md:text-5xl font-bold text-[#3E2F23] mt-2 leading-tight">{project.title}</h1>
        <p className="text-base md:text-lg text-[#78726A] mt-3 max-w-3xl">{project.summary}</p>
      </div>

      {/* Meta Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="rounded-[12px] bg-[#E8EBE0] p-4">
          <p className="text-xs text-[#78726A]">Project Size</p>
          <p className="font-semibold text-[#3E2F23] tabular-nums mt-0.5">{project.areaSqFt.toLocaleString('en-US')} sq ft</p>
        </div>
        <div className="rounded-[12px] bg-[#E8EBE0] p-4">
          <p className="text-xs text-[#78726A]">Build Timeline</p>
          <p className="font-semibold text-[#3E2F23] mt-0.5">{project.timeline}</p>
        </div>
        <div className="rounded-[12px] bg-[#E8EBE0] p-4">
          <p className="text-xs text-[#78726A]">Budget Range</p>
          <p className="font-semibold text-[#3E2F23] tabular-nums mt-0.5">{project.budgetRange}</p>
        </div>
        <div className="rounded-[12px] bg-[#E8EBE0] p-4">
          <p className="text-xs text-[#78726A]">Location</p>
          <p className="font-semibold text-[#3E2F23] mt-0.5">{project.location}</p>
        </div>
      </div>

      {/* Before / After Slider */}
      <div className="max-w-4xl">
        <BeforeAfterSlider
          beforeSrc={project.beforeImage}
          afterSrc={project.afterImage}
          beforeAlt={`${project.title} before`}
          afterAlt={`${project.title} after`}
        />
      </div>

      {/* Goals & Challenges */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-[16px] bg-white border border-[#3E2F23]/10 p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-[#3E2F23] mb-4">Client Goals</h2>
          <ul className="space-y-2.5 text-sm text-[#2A2723]">
            {project.clientGoals.map((g) => (
              <li key={g} className="flex items-start gap-2">
                <span className="text-[#4C9A2A] font-bold">•</span>
                <span>{g}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[16px] bg-white border border-[#3E2F23]/10 p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-[#3E2F23] mb-4">Site Challenges Solved</h2>
          <ul className="space-y-2.5 text-sm text-[#2A2723]">
            {project.challenges.map((c) => (
              <li key={c} className="flex items-start gap-2">
                <span className="text-[#3E2F23] font-bold">•</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Materials & Plants */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-[16px] bg-[#E8EBE0] p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-[#3E2F23] mb-4">Materials Used</h2>
          <ul className="space-y-2 text-sm text-[#2A2723]">
            {project.materialsUsed.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-[16px] bg-[#E8EBE0] p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-[#3E2F23] mb-4">Plants Installed</h2>
          <ul className="space-y-2 text-sm text-[#2A2723]">
            {project.plantsUsed.map((pl) => (
              <li key={pl}>{pl}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Testimonial */}
      <blockquote className="rounded-[18px] bg-[#3E2F23] text-[#F6F5F0] p-8 sm:p-10 space-y-3">
        <p className="font-display text-xl sm:text-2xl leading-snug">&ldquo;{project.testimonial.quote}&rdquo;</p>
        <footer className="text-sm text-[#F7E8B5]">
          — {project.testimonial.author}, {project.testimonial.neighborhood}
        </footer>
      </blockquote>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3E2F23] hover:text-[#4C9A2A]">
          <ArrowLeft className="w-4 h-4" /> Back to Portfolio
        </Link>
        <Link to="/quote" className="rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] px-6 py-3 text-sm font-semibold text-white">
          Request a Similar Project Quote
        </Link>
      </div>
    </div>
  );
}
