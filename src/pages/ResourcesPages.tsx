import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Droplets, Search, Sprout, Sun } from 'lucide-react';
import { BLOG_POSTS, FAQS, PLANTS } from '../data/siteData';
import { Breadcrumbs, SafeImage, SectionHeader } from '../components/SharedUI';
import { filterPlants } from '../utils/calculators';

export function PlantGuidePage() {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('All');
  const [sun, setSun] = useState('All');
  const [water, setWater] = useState('All');
  const [zone, setZone] = useState('All');

  const filtered = filterPlants(PLANTS, { query, type, sun, water, zone });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <Breadcrumbs items={[{ label: 'Plant Guide' }]} />
      <SectionHeader
        eyebrow="Display-Only Reference"
        title="Recommended Trees, Shrubs & Native Plants"
        description="Filter proven performers by sun exposure, water demand, plant type, and USDA hardiness zone."
      />

      {/* Filter Bar */}
      <div className="rounded-[16px] bg-[#E8EBE0] p-5 mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="relative lg:col-span-1">
          <Search className="w-4 h-4 text-[#78726A] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search plant name..."
            aria-label="Search plants"
            className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-white pl-9 pr-3 py-2.5 text-sm"
          />
        </div>
        <select aria-label="Filter by plant type" value={type} onChange={(e) => setType(e.target.value)} className="rounded-[10px] border border-[#3E2F23]/20 bg-white px-3 py-2.5 text-sm">
          {['All', 'Trees', 'Shrubs', 'Perennials', 'Grasses', 'Groundcovers'].map((t) => <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>)}
        </select>
        <select aria-label="Filter by sun needs" value={sun} onChange={(e) => setSun(e.target.value)} className="rounded-[10px] border border-[#3E2F23]/20 bg-white px-3 py-2.5 text-sm">
          {['All', 'Full Sun', 'Part Shade', 'Full Shade'].map((s) => <option key={s} value={s}>{s === 'All' ? 'Any Sun' : s}</option>)}
        </select>
        <select aria-label="Filter by water needs" value={water} onChange={(e) => setWater(e.target.value)} className="rounded-[10px] border border-[#3E2F23]/20 bg-white px-3 py-2.5 text-sm">
          {['All', 'Low', 'Moderate', 'Regular'].map((w) => <option key={w} value={w}>{w === 'All' ? 'Any Water' : w}</option>)}
        </select>
        <select aria-label="Filter by USDA zone" value={zone} onChange={(e) => setZone(e.target.value)} className="rounded-[10px] border border-[#3E2F23]/20 bg-white px-3 py-2.5 text-sm">
          <option value="All">All USDA Zones</option>
          {[4, 5, 6, 7, 8, 9, 10, 11].map((z) => <option key={z} value={String(z)}>Zone {z}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[14px] bg-white border border-[#3E2F23]/10 p-10 text-center space-y-3">
          <p className="font-semibold text-[#3E2F23]">No plants match your current filters.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setType('All');
              setSun('All');
              setWater('All');
              setZone('All');
            }}
            className="rounded-full bg-[#4C9A2A] px-5 py-2 text-sm font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((p) => (
            <div key={p.id} className="rounded-[14px] bg-white border border-[#3E2F23]/10 p-5 flex flex-col justify-between space-y-4">
              <div>
                <p className="text-xs text-[#78726A] flex items-center justify-between">
                  <span>{p.type}</span>
                  <span>Zone {p.usdaZones}</span>
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <Sprout className="w-5 h-5 text-[#4C9A2A] shrink-0" />
                  <h2 className="text-lg font-semibold text-[#3E2F23] leading-snug">{p.commonName}</h2>
                </div>
                <p className="text-xs italic text-[#78726A] mt-0.5">{p.botanicalName}</p>
                <p className="text-sm text-[#2A2723]/85 mt-3">{p.bloomNote}</p>
              </div>
              <div className="pt-3 border-t border-[#3E2F23]/10 space-y-1.5 text-xs text-[#78726A]">
                <p className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1"><Sun className="w-3.5 h-3.5" /> {p.sun}</span>
                  <span className="inline-flex items-center gap-1"><Droplets className="w-3.5 h-3.5" /> {p.water} water</span>
                </p>
                <p>Mature size: <span className="text-[#3E2F23] font-medium">{p.matureSize}</span></p>
                {p.deerResistant && <p className="text-[#4C9A2A] font-medium">Deer-resistant selection</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function BlogPage() {
  const [cat, setCat] = useState('All');
  const cats = ['All', 'Lawn Care', 'Planting', 'Watering', 'Pest & Weed', 'Design Ideas'];
  const list = cat === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((b) => b.category === cat);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <Breadcrumbs items={[{ label: 'Blog & Garden Tips' }]} />
      <SectionHeader
        eyebrow="Field Notes & Advice"
        title="Lawn Care Guides & Garden Tips"
        description="Practical seasonal recommendations written by our Austin designers, irrigators, and crew leaders."
      />

      <div className="flex flex-wrap gap-2 mb-10">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium ${
              cat === c ? 'bg-[#3E2F23] text-white' : 'bg-white border border-[#3E2F23]/15 text-[#3E2F23] hover:bg-[#E8EBE0]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((post) => (
          <Link key={post.slug} to={`/blog/${post.slug}`} className="group rounded-[14px] bg-white border border-[#3E2F23]/10 overflow-hidden shadow-sm">
            <div className="aspect-[16/10] overflow-hidden bg-[#E8EBE0]">
              <SafeImage src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="p-6 space-y-2">
              <p className="text-xs text-[#78726A]">{post.category} · {post.date} · {post.readTime}</p>
              <h2 className="text-xl font-semibold text-[#3E2F23] group-hover:text-[#4C9A2A] leading-snug">{post.title}</h2>
              <p className="text-sm text-[#78726A] leading-relaxed">{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function BlogPostPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-3xl font-semibold text-[#3E2F23]">Article Not Found</h1>
        <Link to="/blog" className="inline-flex rounded-full bg-[#4C9A2A] px-6 py-3 text-sm font-semibold text-white">Back to Blog</Link>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-8">
      <div>
        <Breadcrumbs items={[{ label: 'Blog', to: '/blog' }, { label: post.title }]} />
        <p className="text-sm text-[#78726A]">{post.category} · {post.date} · {post.readTime} · By {post.author}</p>
        <h1 className="text-3xl md:text-5xl font-bold text-[#3E2F23] mt-2 leading-tight">{post.title}</h1>
      </div>

      <div className="aspect-[16/9] rounded-[16px] overflow-hidden bg-[#E8EBE0]">
        <SafeImage src={post.image} alt={post.title} className="w-full h-full object-cover" />
      </div>

      <p className="text-lg text-[#2A2723] leading-relaxed">{post.excerpt}</p>

      <div className="space-y-8 pt-2">
        {post.sections.map((sec) => (
          <section key={sec.heading} className="space-y-2">
            <h2 className="text-2xl font-semibold text-[#3E2F23]">{sec.heading}</h2>
            <p className="text-base text-[#2A2723]/90 leading-relaxed">{sec.body}</p>
          </section>
        ))}
      </div>

      <div className="pt-8 border-t border-[#3E2F23]/12 flex flex-wrap items-center justify-between gap-4">
        <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3E2F23] hover:text-[#4C9A2A]">
          <ArrowLeft className="w-4 h-4" /> Back to Garden Tips
        </Link>
        <Link to="/quote" className="rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] px-6 py-2.5 text-sm font-semibold text-white">
          Need Help With Your Yard?
        </Link>
      </div>
    </article>
  );
}

export function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <Breadcrumbs items={[{ label: 'FAQ' }]} />
      <SectionHeader
        eyebrow="Frequently Asked Questions"
        title="Answers About Pricing, Scheduling & Care"
        description="Everything homeowners and HOA managers ask before booking their first visit."
      />

      <div className="space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q} className="rounded-[14px] bg-white border border-[#3E2F23]/12 overflow-hidden">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
              >
                <div>
                  <p className="text-xs text-[#78726A] mb-0.5">{item.category}</p>
                  <span className="text-base font-semibold text-[#3E2F23]">{item.q}</span>
                </div>
                <ChevronDown className={`w-5 h-5 text-[#4C9A2A] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 text-sm text-[#2A2723]/85 leading-relaxed border-t border-[#3E2F23]/8 pt-4">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-10 rounded-[16px] bg-[#E8EBE0] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-[#3E2F23]">Still have a question?</h2>
          <p className="text-sm text-[#78726A]">Reach our local office Mon–Sat, 7 AM – 6 PM.</p>
        </div>
        <Link to="/contact" className="rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] px-6 py-2.5 text-sm font-semibold text-white">
          Contact Us
        </Link>
      </div>
    </div>
  );
}
