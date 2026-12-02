import React, { useState, useEffect } from 'react';
import {
  Camera,
  Instagram,
  Mail,
  Phone,
  MapPin,
  X,
  ChevronLeft,
  ChevronRight,
  Lock,
  LogOut,
  Plus,
  Trash2,
  Edit3,
  Check,
  Sparkles,
  Upload,
  Inbox,
  LayoutGrid,
  Package,
  Sliders,
  ArrowUpRight,
} from 'lucide-react';
import { supabase } from './lib/supabase';

const CATEGORIES = [
  'Wszystkie',
  'Portrety kobiece',
  'Sesje kobiece',
  'Fotografia sportowa',
  'Fotografia eventowa',
];

const DEFAULT_SETTINGS = {
  hero_title: 'ŚWIATŁO, KTÓRE ZATRZYMUJE CHWILĘ.',
  hero_subtitle:
    'Portrety kobiece, sesje kobiece, fotografia sportowa i eventowa — kadry tworzone z dbałością o światło, emocje i ponadczasowy detal.',
  hero_image:
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=2000&q=85',
  about_title: 'Estetyka, w której kadr staje się opowieścią',
  about_text:
    'Nazywam się Derkowski i od lat tworzę fotografię, która łączy wyczucie światła z autentycznymi emocjami. W portretach i sesjach kobiecych szukam spokoju, pewności siebie i subtelnej elegancji; w sporcie i na wydarzeniach — ułamka sekundy, w którym energia i autentyczność osiągają szczyt.',
  about_image:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85',
  instagram_handle: '@derkowski.foto',
  contact_email: 'kontakt@derkowskifoto.pl',
  contact_phone: '+48 600 000 000',
  city: 'Polska',
};

const DEFAULT_PORTFOLIO = [
  {
    id: 'demo-1',
    title: 'Złota Godzina w Studiu',
    category: 'Portrety kobiece',
    image_url:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=85',
    aspect_ratio: 'portrait',
    sort_order: 1,
  },
  {
    id: 'demo-2',
    title: 'Cień i Jedwab',
    category: 'Sesje kobiece',
    image_url:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85',
    aspect_ratio: 'portrait',
    sort_order: 2,
  },
  {
    id: 'demo-3',
    title: 'Determinacja na Torze',
    category: 'Fotografia sportowa',
    image_url:
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1400&q=85',
    aspect_ratio: 'landscape',
    sort_order: 3,
  },
  {
    id: 'demo-4',
    title: 'Wieczór Premiere & Gala',
    category: 'Fotografia eventowa',
    image_url:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=85',
    aspect_ratio: 'landscape',
    sort_order: 4,
  },
  {
    id: 'demo-5',
    title: 'Spokojne Spojrzenie',
    category: 'Portrety kobiece',
    image_url:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=85',
    aspect_ratio: 'portrait',
    sort_order: 5,
  },
  {
    id: 'demo-6',
    title: 'Ruch i Adrenalina',
    category: 'Fotografia sportowa',
    image_url:
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1400&q=85',
    aspect_ratio: 'landscape',
    sort_order: 6,
  },
];

const DEFAULT_PACKAGES = [
  {
    id: 'pkg-1',
    name: 'Sesja Kobieca / Portret',
    price: 'od 900 PLN',
    duration: '1,5 – 2 godz.',
    featured: false,
    description:
      'Kameralna sesja w plenerze, wybranym wnętrzu lub studiu — z pełnym wsparciem przy pozowaniu i doborze stylizacji.',
    features: [
      '20 autorskich zdjęć po selekcji i retuszu',
      'Prywatna galeria online do pobrania w pełnej rozdzielczości',
      'Konsultacja koncepcji i stylizacji przed sesją',
    ],
    sort_order: 1,
  },
  {
    id: 'pkg-2',
    name: 'Pakiet Editorial & Wizerunek',
    price: 'od 1 600 PLN',
    duration: 'do 3,5 godz.',
    featured: true,
    description:
      'Rozbudowana realizacja w estetyce magazynowej — idealna dla kobiet budujących markę osobistą lub szukających wyjątkowej pamiątki.',
    features: [
      '40 dopracowanych kadrów w wersji wysokiej i web',
      'Możliwość zmiany lokalizacji lub kilku stylizacji',
      'Ekspresowy podgląd wybranych ujęć w 48h',
      'Odbitki artystyczne na papierze bawełnianym',
    ],
    sort_order: 2,
  },
  {
    id: 'pkg-3',
    name: 'Sport & Event Reportaż',
    price: 'Wycena indywidualna',
    duration: 'wg harmonogramu',
    featured: false,
    description:
      'Dynamiczny reportaż z wydarzeń sportowych, gal, koncertów i imprez firmowych z naciskiem na emocje i kluczowe momenty.',
    features: [
      'Pełna relacja dopasowana do charakteru wydarzenia',
      'Szybkie przekazanie wybranych zdjęć do social mediów / prasy',
      'Materiał gotowy do publikacji komercyjnej i promocyjnej',
    ],
    sort_order: 3,
  },
];

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [portfolio, setPortfolio] = useState(DEFAULT_PORTFOLIO);
  const [packages, setPackages] = useState(DEFAULT_PACKAGES);
  const [inquiries, setInquiries] = useState([]);
  const [activeCategory, setActiveCategory] = useState('Wszystkie');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const [adminOpen, setAdminOpen] = useState(false);
  const [session, setSession] = useState(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [adminTab, setAdminTab] = useState('portfolio');
  const [toast, setToast] = useState('');

  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Portrety kobiece');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newAspect, setNewAspect] = useState('portrait');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  const [pkgForm, setPkgForm] = useState({
    id: null,
    name: '',
    price: '',
    duration: '',
    featured: false,
    description: '',
    featuresText: '',
  });

  const [contactForm, setContactForm] = useState({
    client_name: '',
    client_email: '',
    session_type: 'Portrety kobiece',
    event_date: '',
    message: '',
  });
  const [contactSent, setContactSent] = useState(false);
  const [contactError, setContactError] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const loadPublicData = async () => {
    if (!supabase) return;
    const [{ data: settingsData }, { data: portfolioData }, { data: packagesData }] =
      await Promise.all([
        supabase.from('site_settings').select('*').eq('id', 1).single(),
        supabase.from('portfolio_items').select('*').order('sort_order', { ascending: true }),
        supabase.from('offer_packages').select('*').order('sort_order', { ascending: true }),
      ]);

    if (settingsData) setSettings((prev) => ({ ...prev, ...settingsData }));
    if (portfolioData && portfolioData.length > 0) setPortfolio(portfolioData);
    if (packagesData && packagesData.length > 0) {
      setPackages(
        packagesData.map((p) => ({
          ...p,
          features: Array.isArray(p.features) ? p.features : [],
        }))
      );
    }
  };

  const loadInquiries = async () => {
    if (!supabase) return;
    const { data } = await supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setInquiries(data);
  };

  useEffect(() => {
    loadPublicData();
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSession(data?.session || null);
      if (data?.session) loadInquiries();
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      if (newSession) loadInquiries();
    });
    return () => listener?.subscription?.unsubscribe();
  }, []);

  const filteredPortfolio =
    activeCategory === 'Wszystkie'
      ? portfolio
      : portfolio.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredPortfolio.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex(
          (prev) => (prev - 1 + filteredPortfolio.length) % filteredPortfolio.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredPortfolio.length]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    if (!supabase) {
      setAuthError('Brak kluczy Supabase w ustawieniach środowiska.');
      return;
    }
    setAuthLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: loginEmail,
      password: loginPassword,
    });
    setAuthLoading(false);
    if (error) {
      setAuthError('Nieprawidłowy e-mail lub hasło.');
    } else {
      showToast('Zalogowano do Panelu Admina');
      loadInquiries();
    }
  };

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
    setSession(null);
    showToast('Wylogowano');
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!supabase || !session) {
      showToast('Zaloguj się w panelu admina, aby wgrać plik.');
      return;
    }
    setUploadingPhoto(true);
    const ext = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const filePath = `portfolio/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('photos')
      .upload(filePath, file, { cacheControl: '3600', upsert: false });

    if (uploadError) {
      setUploadingPhoto(false);
      showToast('Błąd wgrywania zdjęcia do bucketu photos.');
      return;
    }

    const { data: publicUrlData } = supabase.storage.from('photos').getPublicUrl(filePath);
    setNewImageUrl(publicUrlData.publicUrl);
    setUploadingPhoto(false);
    showToast('Zdjęcie wgrane do chmury');
  };

  const handleAddPortfolio = async (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newImageUrl.trim()) return;

    const newItem = {
      title: newTitle.trim(),
      category: newCategory,
      image_url: newImageUrl.trim(),
      aspect_ratio: newAspect,
      sort_order: portfolio.length + 1,
    };

    if (supabase && session) {
      const { data, error } = await supabase
        .from('portfolio_items')
        .insert([newItem])
        .select()
        .single();
      if (error) {
        showToast('Błąd zapisu w bazie');
        return;
      }
      setPortfolio((prev) => [...prev.filter((i) => !String(i.id).startsWith('demo-')), data]);
      setNewTitle('');
      setNewImageUrl('');
      showToast('Dodano zdjęcie do portfolio');
    }
  };

  const handleDeletePortfolio = async (id) => {
    if (String(id).startsWith('demo-')) {
      setPortfolio((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    if (supabase && session) {
      const { error } = await supabase.from('portfolio_items').delete().eq('id', id);
      if (!error) {
        setPortfolio((prev) => prev.filter((item) => item.id !== id));
        showToast('Usunięto zdjęcie');
      }
    }
  };

  const handleSavePackage = async (e) => {
    e.preventDefault();
    if (!pkgForm.name.trim() || !pkgForm.price.trim()) return;

    const featuresArray = pkgForm.featuresText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const payload = {
      name: pkgForm.name.trim(),
      price: pkgForm.price.trim(),
      duration: pkgForm.duration.trim(),
      featured: pkgForm.featured,
      description: pkgForm.description.trim(),
      features: featuresArray,
      sort_order: packages.length + 1,
    };

    if (supabase && session) {
      if (pkgForm.id && !String(pkgForm.id).startsWith('pkg-')) {
        const { data, error } = await supabase
          .from('offer_packages')
          .update(payload)
          .eq('id', pkgForm.id)
          .select()
          .single();
        if (!error && data) {
          setPackages((prev) => prev.map((p) => (p.id === data.id ? data : p)));
          showToast('Zaktualizowano pakiet');
        }
      } else {
        const { data, error } = await supabase
          .from('offer_packages')
          .insert([payload])
          .select()
          .single();
        if (!error && data) {
          setPackages((prev) => [...prev.filter((p) => !String(p.id).startsWith('pkg-')), data]);
          showToast('Dodano nowy pakiet');
        }
      }
    }

    setPkgForm({
      id: null,
      name: '',
      price: '',
      duration: '',
      featured: false,
      description: '',
      featuresText: '',
    });
  };

  const handleDeletePackage = async (id) => {
    if (String(id).startsWith('pkg-')) {
      setPackages((prev) => prev.filter((p) => p.id !== id));
      return;
    }
    if (supabase && session) {
      const { error } = await supabase.from('offer_packages').delete().eq('id', id);
      if (!error) {
        setPackages((prev) => prev.filter((p) => p.id !== id));
        showToast('Usunięto pakiet');
      }
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    if (!supabase || !session) return;
    const { error } = await supabase
      .from('site_settings')
      .upsert({ id: 1, ...settings });
    if (!error) showToast('Zapisano ustawienia strony');
    else showToast('Błąd zapisu ustawień');
  };

  const handleSendContact = async (e) => {
    e.preventDefault();
    setContactError('');
    if (!contactForm.client_name.trim() || !contactForm.client_email.trim()) return;

    if (supabase) {
      const { error } = await supabase.from('inquiries').insert([contactForm]);
      if (error) {
        setContactError('Nie udało się wysłać wiadomości. Spróbuj ponownie.');
        return;
      }
    }
    setContactSent(true);
    setContactForm({
      client_name: '',
      client_email: '',
      session_type: 'Portrety kobiece',
      event_date: '',
      message: '',
    });
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F5F5F0] film-grain relative overflow-x-hidden">
      {/* Powiadomienie Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#141418] border border-[#C5A880]/50 text-[#F5F5F0] px-5 py-3 rounded-full shadow-2xl flex items-center gap-2.5 text-sm">
          <Sparkles className="w-4 h-4 text-[#C5A880]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Nawigacja */}
      <header className="fixed top-0 inset-x-0 z-40 bg-[#09090B]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <span className="w-9 h-9 rounded-full border border-[#C5A880]/40 flex items-center justify-center text-[#C5A880] group-hover:bg-[#C5A880] group-hover:text-[#09090B] transition-all">
              <Camera className="w-4 h-4" />
            </span>
            <div className="flex flex-col">
              <span className="font-serif text-xl tracking-[0.22em] font-semibold">
                DERKOWSKI.FOTO
              </span>
              <span className="text-[10px] tracking-[0.28em] text-[#C5A880] uppercase">
                {settings.instagram_handle}
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-9 text-xs uppercase tracking-[0.2em] text-zinc-300">
            <a href="#portfolio" className="hover:text-[#C5A880] transition-colors">
              Portfolio
            </a>
            <a href="#o-mnie" className="hover:text-[#C5A880] transition-colors">
              O mnie
            </a>
            <a href="#oferta" className="hover:text-[#C5A880] transition-colors">
              Oferta
            </a>
            <a href="#kontakt" className="hover:text-[#C5A880] transition-colors">
              Kontakt
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`https://instagram.com/${settings.instagram_handle.replace('@', '')}`}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:border-[#C5A880]/60 text-xs tracking-wider text-zinc-300 hover:text-[#C5A880] transition-all"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>Instagram</span>
            </a>
            <button
              onClick={() => setAdminOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C5A880]/10 border border-[#C5A880]/40 text-[#C5A880] hover:bg-[#C5A880] hover:text-[#09090B] text-xs uppercase tracking-widest transition-all"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{session ? 'Panel CMS' : 'Admin'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={settings.hero_image}
            alt="DERKOWSKI.FOTO"
            className="w-full h-full object-cover object-center scale-105 opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/50" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-[#C5A880]/30 bg-[#09090B]/60 backdrop-blur-md mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880]" />
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#C5A880]">
                Portret • Sesje Kobiece • Sport • Event
              </span>
            </div>

            <h1 className="font-serif text-5xl sm:text-7xl lg:text-[82px] leading-[1.03] font-medium tracking-tight text-[#F5F5F0] mb-7">
              {settings.hero_title}
            </h1>

            <p className="text-zinc-300 text-base sm:text-lg leading-relaxed max-w-xl mb-10 font-light">
              {settings.hero_subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#portfolio"
                className="px-8 py-4 rounded-full bg-[#C5A880] text-[#09090B] font-semibold text-xs uppercase tracking-[0.2em] hover:bg-[#d6bc96] transition-all"
              >
                Zobacz Portfolio
              </a>
              <a
                href="#kontakt"
                className="px-8 py-4 rounded-full border border-white/20 hover:border-[#C5A880] text-[#F5F5F0] text-xs uppercase tracking-[0.2em] transition-all"
              >
                Zarezerwuj Termin
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-28 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#C5A880] mb-3">
              Wybrane Realizacje
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium">Portfolio</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.16em] transition-all ${
                  activeCategory === cat
                    ? 'bg-[#C5A880] text-[#09090B] font-semibold'
                    : 'bg-white/[0.03] border border-white/10 text-zinc-300 hover:border-[#C5A880]/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Siatka Masonry */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredPortfolio.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className="break-inside-avoid group relative overflow-hidden rounded-2xl bg-[#111114] border border-white/5 cursor-pointer"
            >
              <img
                src={item.image_url}
                alt={item.title}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#C5A880] mb-1">
                  {item.category}
                </span>
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl text-[#F5F5F0]">{item.title}</h3>
                  <span className="w-9 h-9 rounded-full bg-[#C5A880] text-[#09090B] flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* O mnie */}
      <section id="o-mnie" className="py-28 border-t border-white/5 bg-[#0C0C0F]">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-[#C5A880]/20">
              <img
                src={settings.about_image}
                alt="Derkowski Foto"
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C5A880] mb-4">
              Za Obiektywem • {settings.instagram_handle}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl leading-tight mb-7">
              {settings.about_title}
            </h2>
            <p className="text-zinc-300 text-base sm:text-lg leading-relaxed font-light mb-10">
              {settings.about_text}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/10">
              <div>
                <p className="font-serif text-3xl text-[#C5A880]">Portret</p>
                <p className="text-xs text-zinc-400 mt-1">Naturalne światło i charakter</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[#C5A880]">Kobiecość</p>
                <p className="text-xs text-zinc-400 mt-1">Zmysłowość i klasa editorial</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[#C5A880]">Sport</p>
                <p className="text-xs text-zinc-400 mt-1">Dynamika ułamka sekundy</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[#C5A880]">Eventy</p>
                <p className="text-xs text-zinc-400 mt-1">Reportaż z najważniejszych chwil</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Oferta */}
      <section id="oferta" className="py-28 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.28em] text-[#C5A880] mb-3">
            Inwestycja we Wspomnienia i Wizerunek
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl mb-4">Oferta Sesji i Reportaży</h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light">
            Każdą współpracę dopasowuję indywidualnie — wybierz pakiet bazowy lub napisz, czego potrzebujesz.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all ${
                pkg.featured
                  ? 'bg-gradient-to-b from-[#181612] to-[#111114] border-2 border-[#C5A880]/70 shadow-2xl shadow-[#C5A880]/10'
                  : 'bg-[#111114] border border-white/10'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#C5A880]">
                    {pkg.duration || 'Sesja autorska'}
                  </span>
                  {pkg.featured && (
                    <span className="px-3 py-1 rounded-full bg-[#C5A880] text-[#09090B] text-[10px] font-bold uppercase tracking-widest">
                      Najczęściej wybierany
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-3xl mb-3">{pkg.name}</h3>
                <p className="text-2xl font-semibold text-[#C5A880] mb-5">{pkg.price}</p>
                <p className="text-zinc-400 text-sm leading-relaxed mb-8">{pkg.description}</p>

                <ul className="space-y-3.5 mb-10">
                  {(pkg.features || []).map((feat, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-zinc-200">
                      <Check className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#kontakt"
                onClick={() =>
                  setContactForm((prev) => ({ ...prev, session_type: pkg.name }))
                }
                className={`w-full py-3.5 rounded-full text-center text-xs uppercase tracking-[0.2em] font-semibold transition-all ${
                  pkg.featured
                    ? 'bg-[#C5A880] text-[#09090B] hover:bg-[#d6bc96]'
                    : 'border border-white/15 hover:border-[#C5A880] text-[#F5F5F0]'
                }`}
              >
                Zapytaj o termin
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Kontakt */}
      <section id="kontakt" className="py-28 border-t border-white/5 bg-[#0C0C0F]">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C5A880] mb-3">
              Rezerwacja & Współpraca
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl mb-6">Porozmawiajmy o Twojej sesji</h2>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-10 font-light">
              Opisz krótko swój pomysł, planowany termin lub wydarzenie. Odpowiem z propozycją koncepcji i wolnymi datami.
            </p>

            <div className="space-y-5 text-sm text-zinc-300">
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#C5A880]">
                  <Mail className="w-4 h-4" />
                </span>
                <span>{settings.contact_email}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#C5A880]">
                  <Phone className="w-4 h-4" />
                </span>
                <span>{settings.contact_phone}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#C5A880]">
                  <MapPin className="w-4 h-4" />
                </span>
                <span>{settings.city}</span>
              </div>
              <a
                href={`https://instagram.com/${settings.instagram_handle.replace('@', '')}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 text-[#C5A880] hover:underline pt-2"
              >
                <span className="w-10 h-10 rounded-full bg-[#C5A880]/10 flex items-center justify-center">
                  <Instagram className="w-4 h-4" />
                </span>
                <span>{settings.instagram_handle}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#111114] border border-white/10 rounded-3xl p-8 sm:p-10">
              {contactSent ? (
                <div className="py-12 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#C5A880]/15 text-[#C5A880] flex items-center justify-center mx-auto mb-5">
                    <Check className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-3xl mb-3">Wiadomość została wysłana</h3>
                  <p className="text-zinc-400 text-sm mb-8">
                    Dziękuję za kontakt! Wrócę z odpowiedzią najszybciej jak to możliwe.
                  </p>
                  <button
                    onClick={() => setContactSent(false)}
                    className="px-6 py-3 rounded-full border border-white/15 text-xs uppercase tracking-widest hover:border-[#C5A880]"
                  >
                    Wyślij kolejne zapytanie
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSendContact} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">
                        Imię i nazwisko *
                      </label>
                      <input
                        type="text"
                        required
                        value={contactForm.client_name}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, client_name: e.target.value })
                        }
                        placeholder="np. Anna Kowalska"
                        className="w-full px-4 py-3.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-[#C5A880] outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">
                        Adres e-mail *
                      </label>
                      <input
                        type="email"
                        required
                        value={contactForm.client_email}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, client_email: e.target.value })
                        }
                        placeholder="anna@example.com"
                        className="w-full px-4 py-3.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-[#C5A880] outline-none text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">
                        Rodzaj sesji / pakiet
                      </label>
                      <input
                        type="text"
                        value={contactForm.session_type}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, session_type: e.target.value })
                        }
                        className="w-full px-4 py-3.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-[#C5A880] outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">
                        Preferowany termin
                      </label>
                      <input
                        type="text"
                        value={contactForm.event_date}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, event_date: e.target.value })
                        }
                        placeholder="np. przyszły miesiąc / konkretna data"
                        className="w-full px-4 py-3.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-[#C5A880] outline-none text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">
                      Wiadomość
                    </label>
                    <textarea
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, message: e.target.value })
                      }
                      placeholder="Opisz krótko swoją wizję, lokalizację lub charakter wydarzenia..."
                      className="w-full px-4 py-3.5 rounded-xl bg-[#09090B] border border-white/10 focus:border-[#C5A880] outline-none text-sm"
                    />
                  </div>

                  {contactError && <p className="text-red-400 text-xs">{contactError}</p>}

                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-[#C5A880] text-[#09090B] font-semibold text-xs uppercase tracking-[0.22em] hover:bg-[#d6bc96] transition-all"
                  >
                    Wyślij zapytanie
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stopka */}
      <footer className="py-10 border-t border-white/5 text-center text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} DERKOWSKI.FOTO — Wszelkie prawa zastrzeżone.</p>
          <button
            onClick={() => setAdminOpen(true)}
            className="text-zinc-500 hover:text-[#C5A880] transition-colors"
          >
            Panel Administracyjny
          </button>
        </div>
      </footer>

      {/* Lightbox pełnoekranowy */}
      {lightboxIndex !== null && filteredPortfolio[lightboxIndex] && (
        <div className="fixed inset-0 z-50 bg-[#09090B]/95 backdrop-blur-xl flex items-center justify-center p-4">
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-[#C5A880] hover:text-[#09090B] flex items-center justify-center transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            onClick={() =>
              setLightboxIndex(
                (lightboxIndex - 1 + filteredPortfolio.length) % filteredPortfolio.length
              )
            }
            className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/10 hover:bg-[#C5A880] hover:text-[#09090B] flex items-center justify-center transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="max-w-5xl max-h-[85vh] flex flex-col items-center">
            <img
              src={filteredPortfolio[lightboxIndex].image_url}
              alt={filteredPortfolio[lightboxIndex].title}
              className="max-h-[75vh] w-auto rounded-xl object-contain shadow-2xl"
            />
            <div className="mt-4 text-center">
              <p className="text-xs uppercase tracking-[0.22em] text-[#C5A880]">
                {filteredPortfolio[lightboxIndex].category}
              </p>
              <p className="font-serif text-2xl mt-1">
                {filteredPortfolio[lightboxIndex].title}
              </p>
            </div>
          </div>

          <button
            onClick={() =>
              setLightboxIndex((lightboxIndex + 1) % filteredPortfolio.length)
            }
            className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-white/10 hover:bg-[#C5A880] hover:text-[#09090B] flex items-center justify-center transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Modal Panelu Administracyjnego */}
      {adminOpen && (
        <div className="fixed inset-0 z-50 bg-[#09090B]/90 backdrop-blur-xl overflow-y-auto p-4 sm:p-8">
          <div className="max-w-5xl mx-auto bg-[#111114] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-[#C5A880]/15 text-[#C5A880] flex items-center justify-center">
                  <Lock className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="font-serif text-xl">DERKOWSKI.FOTO — Panel CMS</h3>
                  <p className="text-xs text-zinc-400">Zarządzanie portfolio, ofertą i treścią</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {session && (
                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/10 text-xs text-zinc-300 hover:border-red-400 hover:text-red-300"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Wyloguj</span>
                  </button>
                )}
                <button
                  onClick={() => setAdminOpen(false)}
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {!session ? (
              <form onSubmit={handleLogin} className="max-w-md mx-auto py-16 px-6 space-y-5">
                <div className="text-center mb-6">
                  <h4 className="font-serif text-3xl mb-2">Logowanie Administratora</h4>
                  <p className="text-xs text-zinc-400">
                    Zaloguj się kontem utworzonym w Supabase Authentication
                  </p>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">
                    E-mail
                  </label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-white/10 focus:border-[#C5A880] outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">
                    Hasło
                  </label>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-white/10 focus:border-[#C5A880] outline-none text-sm"
                  />
                </div>
                {authError && <p className="text-red-400 text-xs">{authError}</p>}
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-3.5 rounded-full bg-[#C5A880] text-[#09090B] font-semibold text-xs uppercase tracking-widest"
                >
                  {authLoading ? 'Logowanie...' : 'Zaloguj do panelu'}
                </button>
              </form>
            ) : (
              <div className="p-6">
                {/* Zakładki CMS */}
                <div className="flex flex-wrap gap-2 border-b border-white/10 pb-5 mb-8">
                  <button
                    onClick={() => setAdminTab('portfolio')}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-wider ${
                      adminTab === 'portfolio'
                        ? 'bg-[#C5A880] text-[#09090B] font-semibold'
                        : 'bg-white/5 text-zinc-300'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>Portfolio ({portfolio.length})</span>
                  </button>
                  <button
                    onClick={() => setAdminTab('offer')}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-wider ${
                      adminTab === 'offer'
                        ? 'bg-[#C5A880] text-[#09090B] font-semibold'
                        : 'bg-white/5 text-zinc-300'
                    }`}
                  >
                    <Package className="w-3.5 h-3.5" />
                    <span>Oferta ({packages.length})</span>
                  </button>
                  <button
                    onClick={() => setAdminTab('settings')}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-wider ${
                      adminTab === 'settings'
                        ? 'bg-[#C5A880] text-[#09090B] font-semibold'
                        : 'bg-white/5 text-zinc-300'
                    }`}
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    <span>Teksty i Zdjęcia Główne</span>
                  </button>
                  <button
                    onClick={() => setAdminTab('inquiries')}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-wider ${
                      adminTab === 'inquiries'
                        ? 'bg-[#C5A880] text-[#09090B] font-semibold'
                        : 'bg-white/5 text-zinc-300'
                    }`}
                  >
                    <Inbox className="w-3.5 h-3.5" />
                    <span>Zapytania ({inquiries.length})</span>
                  </button>
                </div>

                {/* Zakładka 1: Portfolio */}
                {adminTab === 'portfolio' && (
                  <div className="space-y-8">
                    <form
                      onSubmit={handleAddPortfolio}
                      className="bg-[#09090B] p-6 rounded-2xl border border-white/10 space-y-4"
                    >
                      <h4 className="font-serif text-2xl">Dodaj nowe zdjęcie do portfolio</h4>
                      <div className="grid sm:grid-cols-3 gap-4">
                        <input
                          type="text"
                          required
                          placeholder="Tytuł kadru / sesji"
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          className="px-4 py-3 rounded-xl bg-[#111114] border border-white/10 text-sm outline-none focus:border-[#C5A880]"
                        />
                        <select
                          value={newCategory}
                          onChange={(e) => setNewCategory(e.target.value)}
                          className="px-4 py-3 rounded-xl bg-[#111114] border border-white/10 text-sm outline-none focus:border-[#C5A880]"
                        >
                          {CATEGORIES.filter((c) => c !== 'Wszystkie').map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                        <select
                          value={newAspect}
                          onChange={(e) => setNewAspect(e.target.value)}
                          className="px-4 py-3 rounded-xl bg-[#111114] border border-white/10 text-sm outline-none focus:border-[#C5A880]"
                        >
                          <option value="portrait">Pionowe (Portret)</option>
                          <option value="landscape">Poziome (Krajobraz / Sport)</option>
                        </select>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4 items-center">
                        <label className="w-full sm:w-auto cursor-pointer inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-dashed border-[#C5A880]/50 text-[#C5A880] hover:bg-[#C5A880]/10 text-xs uppercase tracking-wider">
                          <Upload className="w-4 h-4" />
                          <span>{uploadingPhoto ? 'Wgrywanie...' : 'Wgraj plik z dysku'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileUpload}
                            className="hidden"
                          />
                        </label>
                        <span className="text-xs text-zinc-500">lub wklej URL:</span>
                        <input
                          type="url"
                          required
                          placeholder="https://..."
                          value={newImageUrl}
                          onChange={(e) => setNewImageUrl(e.target.value)}
                          className="flex-1 w-full px-4 py-3 rounded-xl bg-[#111114] border border-white/10 text-sm outline-none focus:border-[#C5A880]"
                        />
                        <button
                          type="submit"
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#C5A880] text-[#09090B] font-semibold text-xs uppercase tracking-wider"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Dodaj</span>
                        </button>
                      </div>
                    </form>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {portfolio.map((item) => (
                        <div
                          key={item.id}
                          className="relative group rounded-xl overflow-hidden bg-[#09090B] border border-white/10"
                        >
                          <img
                            src={item.image_url}
                            alt={item.title}
                            className="w-full h-44 object-cover"
                          />
                          <div className="p-3">
                            <p className="text-[10px] uppercase tracking-wider text-[#C5A880]">
                              {item.category}
                            </p>
                            <p className="text-sm font-medium truncate">{item.title}</p>
                          </div>
                          <button
                            onClick={() => handleDeletePortfolio(item.id)}
                            className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500/90 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Zakładka 2: Oferta */}
                {adminTab === 'offer' && (
                  <div className="space-y-8">
                    <form
                      onSubmit={handleSavePackage}
                      className="bg-[#09090B] p-6 rounded-2xl border border-white/10 space-y-4"
                    >
                      <h4 className="font-serif text-2xl">
                        {pkgForm.id ? 'Edytuj pakiet' : 'Dodaj nowy pakiet oferty'}
                      </h4>
                      <div className="grid sm:grid-cols-3 gap-4">
                        <input
                          type="text"
                          required
                          placeholder="Nazwa pakietu"
                          value={pkgForm.name}
                          onChange={(e) => setPkgForm({ ...pkgForm, name: e.target.value })}
                          className="px-4 py-3 rounded-xl bg-[#111114] border border-white/10 text-sm outline-none"
                        />
                        <input
                          type="text"
                          required
                          placeholder="Cena (np. od 900 PLN)"
                          value={pkgForm.price}
                          onChange={(e) => setPkgForm({ ...pkgForm, price: e.target.value })}
                          className="px-4 py-3 rounded-xl bg-[#111114] border border-white/10 text-sm outline-none"
                        />
                        <input
                          type="text"
                          placeholder="Czas trwania (np. 2 godz.)"
                          value={pkgForm.duration}
                          onChange={(e) => setPkgForm({ ...pkgForm, duration: e.target.value })}
                          className="px-4 py-3 rounded-xl bg-[#111114] border border-white/10 text-sm outline-none"
                        />
                      </div>
                      <input
                        type="text"
                        placeholder="Krótki opis pakietu"
                        value={pkgForm.description}
                        onChange={(e) => setPkgForm({ ...pkgForm, description: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#111114] border border-white/10 text-sm outline-none"
                      />
                      <textarea
                        rows={3}
                        placeholder="Elementy pakietu (każdy w nowej linii)"
                        value={pkgForm.featuresText}
                        onChange={(e) => setPkgForm({ ...pkgForm, featuresText: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#111114] border border-white/10 text-sm outline-none"
                      />
                      <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 text-sm text-zinc-300 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={pkgForm.featured}
                            onChange={(e) =>
                              setPkgForm({ ...pkgForm, featured: e.target.checked })
                            }
                          />
                          <span>Wyróżnij jako „Najczęściej wybierany”</span>
                        </label>
                        <button
                          type="submit"
                          className="px-6 py-3 rounded-xl bg-[#C5A880] text-[#09090B] font-semibold text-xs uppercase tracking-wider"
                        >
                          Zapisz pakiet
                        </button>
                      </div>
                    </form>

                    <div className="grid sm:grid-cols-3 gap-4">
                      {packages.map((pkg) => (
                        <div
                          key={pkg.id}
                          className="p-5 rounded-2xl bg-[#09090B] border border-white/10 flex flex-col justify-between"
                        >
                          <div>
                            <p className="text-xs text-[#C5A880]">{pkg.price}</p>
                            <h5 className="font-serif text-xl mt-1">{pkg.name}</h5>
                            <p className="text-xs text-zinc-400 mt-2">{pkg.description}</p>
                          </div>
                          <div className="flex items-center gap-2 mt-5 pt-4 border-t border-white/10">
                            <button
                              onClick={() =>
                                setPkgForm({
                                  id: pkg.id,
                                  name: pkg.name,
                                  price: pkg.price,
                                  duration: pkg.duration || '',
                                  featured: pkg.featured,
                                  description: pkg.description || '',
                                  featuresText: (pkg.features || []).join('\n'),
                                })
                              }
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 text-xs hover:text-[#C5A880]"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Edytuj</span>
                            </button>
                            <button
                              onClick={() => handleDeletePackage(pkg.id)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 text-xs"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Usuń</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Zakładka 3: Ustawienia strony */}
                {adminTab === 'settings' && (
                  <form onSubmit={handleSaveSettings} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Nagłówek główny (Hero)</label>
                        <input
                          type="text"
                          value={settings.hero_title}
                          onChange={(e) => setSettings({ ...settings, hero_title: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-white/10 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">URL zdjęcia w tle (Hero)</label>
                        <input
                          type="text"
                          value={settings.hero_image}
                          onChange={(e) => setSettings({ ...settings, hero_image: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-white/10 text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">Podtytuł główny</label>
                      <input
                        type="text"
                        value={settings.hero_subtitle}
                        onChange={(e) => setSettings({ ...settings, hero_subtitle: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-white/10 text-sm"
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Nagłówek sekcji O mnie</label>
                        <input
                          type="text"
                          value={settings.about_title}
                          onChange={(e) => setSettings({ ...settings, about_title: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-white/10 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">URL Twojego zdjęcia (O mnie)</label>
                        <input
                          type="text"
                          value={settings.about_image}
                          onChange={(e) => setSettings({ ...settings, about_image: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-white/10 text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">Tekst O mnie</label>
                      <textarea
                        rows={3}
                        value={settings.about_text}
                        onChange={(e) => setSettings({ ...settings, about_text: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-white/10 text-sm"
                      />
                    </div>
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">E-mail kontaktowy</label>
                        <input
                          type="text"
                          value={settings.contact_email}
                          onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-white/10 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Telefon</label>
                        <input
                          type="text"
                          value={settings.contact_phone}
                          onChange={(e) => setSettings({ ...settings, contact_phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-white/10 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Miasto / Obszar</label>
                        <input
                          type="text"
                          value={settings.city}
                          onChange={(e) => setSettings({ ...settings, city: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-white/10 text-sm"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="px-8 py-3.5 rounded-full bg-[#C5A880] text-[#09090B] font-semibold text-xs uppercase tracking-widest"
                    >
                      Zapisz wszystkie zmiany
                    </button>
                  </form>
                )}

                {/* Zakładka 4: Zapytania od klientów */}
                {adminTab === 'inquiries' && (
                  <div className="space-y-4">
                    {inquiries.length === 0 ? (
                      <p className="text-sm text-zinc-400 py-8 text-center">
                        Brak nowych zapytań z formularza kontaktowego.
                      </p>
                    ) : (
                      inquiries.map((inq) => (
                        <div
                          key={inq.id}
                          className="p-5 rounded-2xl bg-[#09090B] border border-white/10 space-y-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h5 className="font-semibold text-base">
                              {inq.client_name}{' '}
                              <span className="text-xs font-normal text-zinc-400">
                                ({inq.client_email})
                              </span>
                            </h5>
                            <span className="px-3 py-1 rounded-full bg-[#C5A880]/15 text-[#C5A880] text-xs">
                              {inq.session_type}
                            </span>
                          </div>
                          {inq.event_date && (
                            <p className="text-xs text-zinc-400">Termin: {inq.event_date}</p>
                          )}
                          <p className="text-sm text-zinc-200 pt-1">{inq.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
