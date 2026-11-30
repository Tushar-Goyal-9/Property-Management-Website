import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, MapPin, Zap, Building2, Eye } from 'lucide-react';
import api from '../services/api';
import useAuthStore from '../store/authStore';
import PropertyCard from '../components/property/PropertyCard';
import Spinner from '../components/common/Spinner';
import PageWrapper from '../components/common/PageWrapper';

const Home = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const [featured, setFeatured] = useState([]);
  const [latest, setLatest] = useState([]);
  const [luxury, setLuxury] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState({
    city: '',
    propertyType: '',
    listingType: '',
  });

  useEffect(() => {
    const fetchSections = async () => {
      try {
        const [featuredRes, latestRes, luxuryRes, recommendedRes] = await Promise.all([
          api.get('/properties?featured=true&limit=4'),
          api.get('/properties?sortBy=newest&limit=4'),
          api.get('/properties?propertyType=Villa&limit=4'),
          api.get('/properties?hot=true&limit=4'),
        ]);

        setFeatured(featuredRes.data.properties || []);
        setLatest(latestRes.data.properties || []);
        setLuxury(luxuryRes.data.properties || []);
        setRecommended(recommendedRes.data.properties || []);
      } catch (error) {
        console.error('Failed to load homepage sections:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSections();
  }, []);

  if (loading) return <Spinner />;

  const heroListings = [...featured, ...latest, ...luxury, ...recommended];
  const heroImage = heroListings.find((property) => property.images?.[0])?.images[0];
  const heroImageTwo = heroListings
    .map((property) => property.images?.[0])
    .find((url) => url && url !== heroImage);
  const heroImageThree = heroListings
    .map((property) => property.images?.[0])
    .find((url) => url && url !== heroImage && url !== heroImageTwo);

  const handleSearchChange = (event) => {
    setSearchQuery({
      ...searchQuery,
      [event.target.name]: event.target.value,
    });
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();

    const params = new URLSearchParams();

    if (searchQuery.city.trim()) {
      params.set('city', searchQuery.city.trim());
    }

    if (searchQuery.propertyType) {
      params.set('propertyType', searchQuery.propertyType);
    }

    if (searchQuery.listingType) {
      params.set('listingType', searchQuery.listingType);
    }

    navigate(`/properties${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <PageWrapper>
      <div className="bg-slate-50/50">
<style>{`
  @keyframes propertyDuniaMarquee {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }

  .marquee-track {
    animation: propertyDuniaMarquee 32s linear infinite;
    will-change: transform;
  }

  @media (prefers-reduced-motion: reduce) {
    .marquee-track {
      animation: none;
    }
  }
`}</style>


        {/* ── Hero: Editorial Story + Property Collage ── */}
        <section className="relative overflow-hidden bg-[#f6f2eb]">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:px-8 lg:py-10">

            {/* Editorial copy */}
            <div className="relative z-10 max-w-xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-teal-700" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-teal-700 sm:text-[11px]">
                  YOUR PROPERTY JOURNEY STARTS HERE
                </p>
              </div>

              <h1 className="font-outfit text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-slate-900 sm:text-5xl md:text-6xl lg:text-[4.25rem]">
                Discover spaces
                <br />
                for a brighter{' '}
                <span className="text-teal-600">tomorrow.</span>
              </h1>

              <p className="mt-6 max-w-lg text-sm leading-7 text-slate-600 sm:text-base">
                Browse apartments, houses, flats and offices for sale and rent. Explore detailed listings and connect directly with agents.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/properties"
                  className="group inline-flex w-fit items-center justify-center gap-2 rounded-full bg-teal-700 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-900/10 transition-all duration-200 hover:bg-teal-600 active:scale-[0.98]"
                >
                  Explore Properties
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>

                <span className="text-xs font-medium text-slate-500">
                  Real listings. Direct connections.
                </span>
              </div>
            </div>

            {/* Editorial image collage using existing listing images */}
            <div className="relative min-h-[300px] sm:min-h-[360px] lg:min-h-[400px]">
              {heroImage && (
                <div className="absolute left-0 top-0 h-[76%] w-[72%] overflow-hidden rounded-2xl shadow-xl shadow-slate-900/10 sm:w-[68%]">
                  <img
                    src={heroImage}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <p className="text-sm font-semibold text-white">Apartments</p>
                    <p className="mt-0.5 text-[10px] text-white/80 sm:text-xs">
                      Urban living, redefined
                    </p>
                  </div>
                </div>
              )}

              {heroImageTwo && (
                <div className="absolute right-0 top-[1%] h-[43%] w-[52%] overflow-hidden rounded-xl shadow-lg shadow-slate-900/10 sm:w-[48%]">
                  <img
                    src={heroImageTwo}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/60 to-transparent p-4 pt-10">
                    <p className="text-xs font-semibold text-white">Spacious Homes</p>
                    <p className="mt-0.5 text-[10px] text-white/75">For your family&apos;s future</p>
                  </div>
                </div>
              )}

              {heroImageThree && (
                <div className="absolute bottom-0 right-[2%] h-[40%] w-[52%] overflow-hidden rounded-xl shadow-lg shadow-slate-900/10 sm:right-[5%] sm:w-[48%]">
                  <img
                    src={heroImageThree}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/60 to-transparent p-4 pt-10">
                    <p className="text-xs font-semibold text-white">Modern Spaces</p>
                    <p className="mt-0.5 text-[10px] text-white/75">Explore detailed listings</p>
                  </div>
                </div>
              )}

              <div className="pointer-events-none absolute right-[-1%] top-[45%] hidden rotate-[-4deg] text-right lg:block">
                <span className="font-serif text-xl italic leading-tight text-slate-500/75">
                  Good spaces,
                  <br />
                  better lives.
                </span>
              </div>
            </div>
          </div>

          {/* Search gets its own clean space instead of sitting over photography */}
          <div className="relative z-20 mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8 lg:pb-12">
            <form
              onSubmit={handleSearchSubmit}
              className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-900/8 sm:p-4"
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <div>
                  <h2 className="font-outfit text-lg font-bold text-slate-900 sm:text-xl">
                    Find Your Ideal Property
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Search by location, property type or how you want to use it.
                  </p>
                </div>
                <Search size={19} className="hidden text-teal-600 sm:block" />
              </div>

              <div className="grid gap-2.5 md:grid-cols-[1.5fr_1fr_1fr_auto]">
                <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500/10">
                  <MapPin size={16} className="shrink-0 text-slate-400" />
                  <input
                    type="text"
                    name="city"
                    placeholder="Enter location (e.g. Patiala)"
                    value={searchQuery.city}
                    onChange={handleSearchChange}
                    className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                  />
                </div>

                <select
                  name="propertyType"
                  value={searchQuery.propertyType}
                  onChange={handleSearchChange}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10"
                >
                  <option value="">Property Type</option>
                  <option value="Apartment">Apartments</option>
                  <option value="House">Houses</option>
                  <option value="Flat">Flats</option>
                  <option value="Office">Offices</option>
                  <option value="Villa">Villas</option>
                </select>

                <select
                  name="listingType"
                  value={searchQuery.listingType}
                  onChange={handleSearchChange}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10"
                >
                  <option value="">Buy or Rent</option>
                  <option value="Sale">For Sale</option>
                  <option value="Rent">For Rent</option>
                </select>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-600 active:scale-[0.98]"
                >
                  <Search size={15} />
                  Search
                </button>
              </div>
            </form>
          </div>

        </section>

        {/* ── Section 1: Featured Collection ── */}
        {featured.length > 0 && (
          <section className="bg-white py-12 sm:py-14 lg:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-600">
                      A closer look
                    </p>
                  </div>
                  <h2 className="font-outfit text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    Featured Collection
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                    Explore a selection of current listings with details worth taking a closer look at.
                  </p>
                </div>

                <Link
                  to="/properties?featured=true"
                  className="group inline-flex w-fit items-center gap-1 text-sm font-semibold text-teal-600 hover:text-teal-700"
                >
                  Browse featured
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                {featured.slice(0, 4).map((property) => (
                  <PropertyCard key={property._id} property={property} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── Section 2: Explore by Property Type ── */}
        <section className="bg-[#f6f2eb] py-12 sm:py-14 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-teal-700">
                Explore by type
              </p>
              <h2 className="font-outfit text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Explore spaces that fit your plans
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Start with the type of property that fits your plans, then explore the available listings.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'Apartments', value: 'Apartment', description: 'Practical city living' },
                { label: 'Houses', value: 'House', description: 'Space for everyday life' },
                { label: 'Villas', value: 'Villa', description: 'More room to settle in' },
                { label: 'Offices', value: 'Office', description: 'Spaces for work' },
              ].map((type) => (
                <Link
                  key={type.value}
                  to={`/properties?propertyType=${encodeURIComponent(type.value)}`}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg sm:p-6"
                >
                  <div className="mb-8 flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Building2 size={19} strokeWidth={1.7} />
                  </div>
                  <h3 className="font-outfit text-xl font-bold text-slate-900">
                    {type.label}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">{type.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-teal-600">
                    Explore
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── Section 3: Latest Listings ── */}
        {latest.length > 0 && (
          <section className="bg-white py-14 sm:py-16 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-teal-600">
                    New arrivals
                  </p>
                  <h2 className="font-outfit text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    Latest Listings
                  </h2>
                  <p className="mt-2 text-sm text-slate-500">
                    See the newest properties currently available through the platform.
                  </p>
                </div>

                <Link
                  to="/properties?sortBy=newest"
                  className="group inline-flex items-center gap-1 text-sm font-semibold text-teal-600 hover:text-teal-700"
                >
                  Browse new
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {latest.map((property) => (
                  <PropertyCard key={property._id} property={property} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── Section 4: Editorial story / product journey ── */}
        <section className="overflow-hidden bg-slate-950 py-16 text-white sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
            <div>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-teal-400">
                A simpler property journey
              </p>
              <h2 className="font-outfit text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Explore the property.
                <br />
                Understand the details.
                <br />
                <span className="text-teal-400">Make the connection.</span>
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                Property Dunia brings property discovery, detailed listing information and direct agent contact into one straightforward journey.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {[
                  ['01', 'Explore', 'Browse properties that match what you are looking for.'],
                  ['02', 'Understand', 'Review images, specifications and listing details.'],
                  ['03', 'Connect', 'Reach the relevant owner or agent through the platform.'],
                ].map(([number, title, description]) => (
                  <div key={number} className="border-l border-teal-500/40 pl-4">
                    <p className="text-[10px] font-semibold tracking-[0.15em] text-teal-400">{number}</p>
                    <h3 className="mt-1 font-outfit text-base font-bold">{title}</h3>
                    <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative min-h-[360px] overflow-hidden rounded-3xl bg-slate-900">
              {heroImageTwo && (
                <img
                  src={heroImageTwo}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-90"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />
              <div className="absolute bottom-0 left-0 p-7 sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-300">
                  Property Dunia
                </p>
                <p className="mt-2 max-w-sm font-outfit text-2xl font-bold leading-tight">
                  A clearer way to move from browsing to a real conversation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Section 5: Secondary property search ── */}
        <section className="bg-[#f6f2eb] py-12 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="mb-7 text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-700">
                Search when you know what you want
              </p>
              <h2 className="mt-2 font-outfit text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Looking for something specific?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500">
                Narrow your search by location, property type and whether you want to buy or rent.
              </p>
            </div>

            <form
              onSubmit={handleSearchSubmit}
              className="rounded-3xl border border-slate-200 bg-white p-3.5 shadow-xl shadow-slate-900/5 sm:p-5"
            >
              <div className="grid gap-3 md:grid-cols-[1.5fr_1fr_1fr_auto]">
                <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500/10">
                  <MapPin size={16} className="shrink-0 text-slate-400" />
                  <input
                    type="text"
                    name="city"
                    placeholder="Enter city or locality"
                    value={searchQuery.city}
                    onChange={handleSearchChange}
                    className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                  />
                </div>

                <select
                  name="propertyType"
                  value={searchQuery.propertyType}
                  onChange={handleSearchChange}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 outline-none focus:border-teal-500"
                >
                  <option value="">Property Type</option>
                  <option value="Apartment">Apartments</option>
                  <option value="House">Houses</option>
                  <option value="Flat">Flats</option>
                  <option value="Office">Offices</option>
                  <option value="Villa">Villas</option>
                </select>

                <select
                  name="listingType"
                  value={searchQuery.listingType}
                  onChange={handleSearchChange}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 outline-none focus:border-teal-500"
                >
                  <option value="">Buy or Rent</option>
                  <option value="Sale">For Sale</option>
                  <option value="Rent">For Rent</option>
                </select>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-600 active:scale-[0.98]"
                >
                  <Search size={15} />
                  Search
                </button>
              </div>
            </form>
          </div>
        </section>


        {/* ── Moving editorial strip ── */}
        <section
          aria-label="Property categories"
          className="overflow-hidden border-y border-slate-200 bg-[#174c49] py-4 text-slate-900 sm:py-5"
        >
          <div className="marquee-track flex min-w-max items-center gap-10 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.18em] text-white sm:gap-14 sm:text-xs">
            {[...Array(2)].flatMap((_, copyIndex) =>
              [
                'Apartments',
                'Houses',
                'Villas',
                'Offices',
                'Properties to explore',
                'Direct agent connections',
                'Detailed listings',
              ].map((item, index) => (
                <span
                  key={`${copyIndex}-${item}-${index}`}
                  className="flex items-center gap-10 sm:gap-14"
                >
                  <span>{item}</span>

                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/60" />
                </span>
              ))
            )}
          </div>
        </section>

        {/* ── Section 6: Recommended Properties ── */}
        {recommended.length > 0 && (
          <section className="bg-white py-14 sm:py-16 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-rose-500">
                    Worth exploring
                  </p>
                  <h2 className="font-outfit text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    Recommended Properties
                  </h2>
                  <p className="mt-2 text-sm text-slate-500">
                    A selection from the platform's existing recommended property feed.
                  </p>
                </div>

                <Link
                  to="/properties?hot=true"
                  className="group inline-flex items-center gap-1 text-sm font-semibold text-teal-600 hover:text-teal-700"
                >
                  Browse recommendations
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>

              <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
                <div className="grid gap-6 sm:grid-cols-2">
                  {recommended.slice(0, 2).map((property) => (
                    <PropertyCard key={property._id} property={property} />
                  ))}
                </div>

                <div className="rounded-3xl bg-slate-950 p-8 text-white sm:p-10">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-400">
                    Keep exploring
                  </p>
                  <h3 className="mt-4 font-outfit text-2xl font-bold leading-tight sm:text-3xl">
                    The right property can start with a simple search.
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-slate-400">
                    Browse the wider property directory when you want to compare more listings.
                  </p>
                  <Link
                    to="/properties"
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-500"
                  >
                    Explore Directory
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              {recommended.length > 2 && (
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
                  {recommended.slice(2, 4).map((property) => (
                    <PropertyCard key={property._id} property={property} />
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ── Section 7: Larger homes / villas ── */}
        {luxury.length > 0 && (
          <section className="border-y border-slate-200/70 bg-white py-12 sm:py-14 lg:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-teal-700">
                    Larger homes
                  </p>
                  <h2 className="font-outfit text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    Explore Villas & Larger Spaces
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                    Explore the villa listings already available on the platform.
                  </p>
                </div>

                <Link
                  to="/properties?propertyType=Villa"
                  className="group inline-flex items-center gap-1 text-sm font-semibold text-teal-600 hover:text-teal-700"
                >
                  Browse villas
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>

              <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(260px,0.62fr)] lg:gap-8">
                <div className="max-w-md">
                  <PropertyCard property={luxury[0]} compact />
                </div>

                <div className="rounded-2xl border border-slate-200 bg-[#f6f2eb] p-6 sm:p-7">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-700">
                    A different kind of space
                  </p>

                  <h3 className="mt-3 font-outfit text-2xl font-bold leading-tight text-slate-900">
                    Give larger homes their own moment.
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    Browse the available villa listing, then open it to review the property details.
                  </p>

                  <div className="mt-6 space-y-3 border-t border-slate-200 pt-5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-500">Images</span>
                      <span className="font-semibold text-slate-900">View listing</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-500">Specifications</span>
                      <span className="font-semibold text-slate-900">View listing</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-500">Contact details</span>
                      <span className="font-semibold text-slate-900">View listing</span>
                    </div>
                  </div>

                  <Link
                    to="/properties?propertyType=Villa"
                    className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-600"
                  >
                    Explore villas
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── Section 8: How Property Dunia Works ── */}
        <section className="bg-[#f6f2eb] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start lg:gap-16">
              <div className="lg:sticky lg:top-24">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-700">
                  How it works
                </p>
                <h2 className="mt-2 font-outfit text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  From discovery to connection
                </h2>
                <p className="mt-4 max-w-md text-sm leading-6 text-slate-500">
                  A straightforward property journey built around the information already available in each listing.
                </p>
                <Link
                  to="/properties"
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-700"
                >
                  Start exploring
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>

              <div className="divide-y divide-slate-300/80 border-y border-slate-300/80">
                {[
                  {
                    number: '01',
                    title: 'Explore',
                    description: 'Search and browse apartments, houses, flats, offices and other available property types.',
                    icon: Building2,
                  },
                  {
                    number: '02',
                    title: 'Understand',
                    description: 'Open a listing to review its images, specifications, description and other available details.',
                    icon: Eye,
                  },
                  {
                    number: '03',
                    title: 'Connect',
                    description: 'Use the existing contact flow to reach the relevant owner or agent about the property.',
                    icon: Zap,
                  },
                ].map(({ number, title, description, icon: Icon }) => (
                  <div key={number} className="grid gap-4 py-7 sm:grid-cols-[72px_1fr_auto] sm:items-start sm:gap-6 sm:py-8">
                    <span className="font-outfit text-4xl font-extrabold leading-none text-slate-300">{number}</span>
                    <div>
                      <h3 className="font-outfit text-xl font-bold text-slate-900">{title}</h3>
                      <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">{description}</p>
                    </div>
                    <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-white text-teal-700 sm:flex">
                      <Icon size={18} strokeWidth={1.7} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Section 9: For owners and agents ── */}
        {(!user || user.role === 'user') && (
          <section className="overflow-hidden bg-slate-950 py-16 text-white sm:py-20 lg:py-24">
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.8fr] lg:gap-12 lg:px-8">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-400">
                  For property owners & agents
                </p>
                <h2 className="mt-3 font-outfit text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Have a property to list?
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                  Add a property to the platform with its images, specifications and description so interested visitors can explore the listing.
                </p>
                <Link
                  to="/dashboard"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-teal-500"
                >
                  Become an Agent
                  <ArrowRight size={15} />
                </Link>
              </div>

              <div className="relative min-h-[240px] overflow-hidden rounded-3xl bg-slate-900 sm:min-h-[280px]">
                {heroImageThree && (
                  <img
                    src={heroImageThree}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover opacity-80"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="font-outfit text-xl font-bold">Put your property in context.</p>
                  <p className="mt-1 text-xs text-slate-300">Images, specifications and listing details.</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── Section 10: Final CTA ── */}
        <section className="bg-[#f6f2eb] py-16 sm:py-20 lg:py-20">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-700">
              Your next step
            </p>
            <h2 className="mt-3 font-outfit text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Find a place worth calling home.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
              Explore available properties and find the listing that fits what you are looking for.
            </p>
            <Link
              to="/properties"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-teal-700 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-900/10 transition-colors hover:bg-teal-600"
            >
              Explore Properties
              <ArrowRight size={15} />
            </Link>
          </div>
        </section>

      </div>
    </PageWrapper>
  );
};

export default Home;