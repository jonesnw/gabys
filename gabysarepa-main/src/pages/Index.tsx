import { useEffect, useRef, useState } from "react";
import {
  Instagram,
  ShoppingBag,
  Star,
  Leaf,
  Heart,
  Sparkles,
  ArrowRight,
  ChevronRight,
  HandHeart,
  Snowflake,
  MapPin,
  Phone,
  Truck,
  ChevronLeft,
  Facebook,
} from "lucide-react";
import heroArepa from "@/assets/hero-arepa.jpg";
import arepaCheese from "@/assets/arepa-cheese.jpg";
import arepaVeggie from "@/assets/arepa-veggie.jpg";
import arepaHand from "@/assets/arepa-hand.jpg";
import arepaChicken from "@/assets/arepa-chicken.jpg";
import gabysPackage from "@/assets/gabys-package.jpg";
import gabysStickers from "@/assets/gabys-stickers.jpg";
import gabysGriddle from "@/assets/gabys-griddle.jpg";
import gabysPacks from "@/assets/gabys-packs.jpg";
import gabysCheeseBite from "@/assets/gabys-cheese-bite.jpg";
import gabysAvocadoArepa from "@/assets/gabys-avocado-arepa.jpg";
import gabysLogo from "@/assets/gabys-logo.png";
import gabyFamily from "@/assets/gaby-family.png";
import arepaStorySlide1 from "@/assets/arepa-story-slide-1.png";
import arepaStorySlide2 from "@/assets/arepa-story-slide-2.png";
import arepaStorySlide3 from "@/assets/arepa-story-slide-3.png";
import arepaStorySlide4 from "@/assets/arepa-story-slide-4.png";
import arepaStorySlide5 from "@/assets/arepa-story-slide-5.png";
import arepaStorySlide6 from "@/assets/arepa-story-slide-6.png";
import arepaStorySlide7 from "@/assets/arepa-story-slide-7.png";

const ORDER_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSf-fjqa4CdXrFvQaDCDW_4KJaP6Alp5wyfk6FnLQuMEjKhqQg/viewform";

export default function IndexRoute() {
  return <Index />;
}

const reasons = [
  { icon: HandHeart, title: "Handmade", text: "Made with care using family-style recipes." },
  { icon: Heart, title: "Authentic flavour", text: "A comforting taste rooted in Colombian and Venezuelan tradition." },
  { icon: Snowflake, title: "Freezer-friendly", text: "Keep a pack ready for quick meals anytime." },
  { icon: MapPin, title: "Local", text: "Proudly serving St. Catharines and the Niagara Region." },
];

const arepaStorySlides = [
  { img: arepaStorySlide1, title: "Is the arepa Colombian or Venezuelan?" },
  { img: arepaStorySlide2, title: "The arepa has Pre-Columbian roots" },
  { img: arepaStorySlide3, title: "The word arepa has ancient origins" },
  { img: arepaStorySlide4, title: "In Colombia, the arepa is the ultimate sidekick" },
  { img: arepaStorySlide5, title: "In Venezuela, the arepa is king" },
  { img: arepaStorySlide6, title: "One arepa, two nations" },
  { img: arepaStorySlide7, title: "The tradition continues" },
];

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setShown(true), io.disconnect()),
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, shown };
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav />
      <Hero />
      <Marquee />
      <Story />
      <ArepaStoryCarousel />
      <ArtOfArepa />
      <Gallery />
      <WhyGabys />
      <OrderCTA />
      <OrderInfo />
      <Footer />
      <StickyOrder />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/70 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-5 md:px-10 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <img src={gabysLogo} alt="Gaby's Arepas logo" className="h-14 w-14 rounded-full object-cover bg-[var(--cream)]" />
          <span className="font-display font-bold text-2xl md:text-3xl tracking-tight">Gaby's Arepas</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#story" className="hover:text-primary transition-colors">Story</a>
          <a href="#art" className="hover:text-primary transition-colors">The Arepa</a>
          <a href="#gallery" className="hover:text-primary transition-colors">Gallery</a>
          <a href="#order" className="hover:text-primary transition-colors">Order</a>
        </nav>
        <a
          href={ORDER_FORM_URL}
          target="_blank"
          rel="noreferrer"
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold hover:scale-105 transition-transform"
        >
          Order now <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative px-5 md:px-10 pt-10 md:pt-16 pb-20">
      <div className="mx-auto max-w-7xl grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-6 relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-semibold tracking-wide uppercase text-secondary-foreground animate-reveal">
            <Sparkles className="h-3.5 w-3.5" /> Family-run · St. Catharines, Niagara
          </span>
          <h1 className="mt-6 font-display font-extrabold text-5xl md:text-7xl leading-[0.95] tracking-tight animate-reveal">
            Handmade with{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-[var(--forest)]">amor</span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 14" fill="none">
                <path d="M2 10 Q 100 -4 198 8" stroke="var(--tomato)" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
,<br /> straight from mom's kitchen.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-md animate-reveal" style={{ animationDelay: "0.15s" }}>
            A family-run home business bringing the authentic taste of handmade
            Colombian & Venezuelan arepas straight to your freezer. Premium
            ground corn, shaped by hand, golden crust — comfort food the way
            it's meant to be.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 animate-reveal" style={{ animationDelay: "0.3s" }}>
            <a
              href={ORDER_FORM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-4 font-semibold hover:scale-105 transition-transform shadow-lg shadow-primary/20"
            >
              <ShoppingBag className="h-5 w-5" /> Order Now — $10
            </a>
            <a href="#story" className="inline-flex items-center gap-2 rounded-full border-2 border-foreground/15 px-7 py-4 font-semibold hover:bg-secondary transition-colors">
              Meet the arepa <ChevronRight className="h-5 w-5" />
            </a>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm">
            <div className="flex -space-x-2">
              {[arepaCheese, arepaHand, arepaChicken].map((s, i) => (
                <img key={i} src={s} alt="" className="h-10 w-10 rounded-full object-cover border-2 border-background" />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-[var(--tomato)]">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="text-muted-foreground"><strong className="text-foreground">Loved by</strong> the Niagara community</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-6 relative">
          <div className="absolute -top-10 -left-6 h-72 w-72 bg-accent/40 blur-3xl rounded-full -z-10" />
          <div className="relative aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/10">
            <img src={gabysPackage} alt="Gaby's pack of 5 frozen handmade arepas with branded sticker" className="h-full w-full object-cover img-zoom" />
          </div>

          {/* floating cards */}
          <div className="absolute -left-4 md:-left-10 top-10 bg-card rounded-2xl shadow-xl p-3 pr-4 flex items-center gap-3 animate-float" style={{ "--r": "-4deg" } as React.CSSProperties}>
            <div className="h-10 w-10 grid place-items-center rounded-xl bg-[var(--tomato)]/20"><Snowflake className="h-5 w-5 text-[var(--tomato)]" /></div>
            <div className="text-xs">
              <p className="font-semibold">Pack of 5 for $10</p>
              <p className="text-muted-foreground">Straight to your freezer</p>
            </div>
          </div>
          <div className="absolute -right-2 md:-right-6 bottom-16 bg-card rounded-2xl shadow-xl p-3 pr-4 flex items-center gap-3 animate-float" style={{ animationDelay: "1.5s", "--r": "3deg" } as React.CSSProperties}>
            <div className="h-10 w-10 grid place-items-center rounded-xl bg-accent/40"><Heart className="h-5 w-5 text-[var(--forest)]" /></div>
            <div className="text-xs">
              <p className="font-semibold">Family recipe</p>
              <p className="text-muted-foreground">Handmade with care</p>
            </div>
          </div>
          <div className="absolute right-6 -top-4 bg-primary text-primary-foreground rounded-full h-20 w-20 grid place-items-center text-center text-xs font-bold rotate-12 shadow-lg">
            HAND<br />MADE
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["Handmade by mom", "Family-run in Niagara", "Colombian & Venezuelan roots", "Pack of 5 for $10", "Premium ground corn", "Made with amor"];
  return (
    <div className="border-y border-border bg-primary text-primary-foreground py-4 overflow-hidden">
      <div className="flex gap-12 whitespace-nowrap animate-marquee">
        {[...items, ...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-12 text-sm font-display font-semibold tracking-wide uppercase">
            {t} <Leaf className="h-4 w-4 opacity-70" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Story() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <section id="story" className="px-5 md:px-10 py-24">
      <div ref={ref} className={`mx-auto max-w-7xl grid md:grid-cols-12 gap-12 items-center ${shown ? "animate-reveal" : "opacity-0"}`}>
        <div className="md:col-span-5 relative">
          <div className="rounded-[2rem] shadow-xl bg-[var(--cream)] p-6 md:p-8 flex flex-col items-center text-center gap-5">
            <img src={gabyFamily} alt="Gaby and her family" className="w-full max-w-[78%] object-contain" loading="lazy" />
            <span className="inline-flex items-center rounded-full bg-background/80 px-4 py-2 text-lg font-script text-[var(--forest)]">
              — hola, soy Gaby
            </span>
          </div>
        </div>
        <div className="md:col-span-7">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--tomato)] font-semibold">
            About us
          </span>
          <h2 className="mt-3 font-display font-extrabold text-4xl md:text-5xl leading-tight">
            A small family,<br /> a big love for arepas.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            Gaby's is a small family-run business bringing handmade frozen
            arepas to St. Catharines and the Niagara Region. Built with love,
            family recipes, and local pride, each pack is made to bring comfort,
            convenience, and authentic flavour straight to your kitchen.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {[
              { icon: Heart, label: "Family-run" },
              { icon: HandHeart, label: "Handmade" },
              { icon: MapPin, label: "Niagara-based" },
            ].map((b) => (
              <span key={b.label} className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-[var(--forest)]">
                <b.icon className="h-4 w-4" /> {b.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ArepaStoryCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % arepaStorySlides.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    setActiveIndex(0);
  }, []);

  const goTo = (index: number) => setActiveIndex(index);
  const goNext = () => setActiveIndex((current) => (current + 1) % arepaStorySlides.length);
  const goPrev = () => setActiveIndex((current) => (current - 1 + arepaStorySlides.length) % arepaStorySlides.length);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
    touchEndX.current = null;
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const delta = touchStartX.current - touchEndX.current;
    if (Math.abs(delta) > 40) {
      if (delta > 0) goNext();
      else goPrev();
    }
  };

  return (
    <section className="px-5 md:px-10 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--tomato)] font-semibold">
            The Story of the Arepa
          </span>
          <h2 className="mt-3 font-display font-extrabold text-4xl md:text-6xl tracking-tight">
            A little storybook of <span className="text-[var(--forest)]">maíz, memory, and tradition</span>.
          </h2>
        </div>

        <div
          className="relative mx-auto w-full max-w-2xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="relative w-full overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {arepaStorySlides.map((slide) => (
                <div key={slide.title} className="min-w-full flex items-center justify-center">
                  <img
                    src={slide.img}
                    alt={slide.title}
                    loading="lazy"
                    className="w-full h-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous story slide"
            className="hidden sm:grid absolute left-2 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-background/90 backdrop-blur text-foreground border border-border shadow-md place-items-center transition-transform hover:scale-105"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next story slide"
            className="hidden sm:grid absolute right-2 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-background/90 backdrop-blur text-foreground border border-border shadow-md place-items-center transition-transform hover:scale-105"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous"
              className="sm:hidden h-9 w-9 rounded-full bg-background border border-border grid place-items-center"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="sm:hidden text-sm font-display font-semibold text-foreground tabular-nums">
              {activeIndex + 1} <span className="text-muted-foreground">/ {arepaStorySlides.length}</span>
            </div>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next"
              className="sm:hidden h-9 w-9 rounded-full bg-background border border-border grid place-items-center"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="hidden sm:flex items-center gap-2">
              {arepaStorySlides.map((slide, index) => (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    index === activeIndex ? "w-8 bg-primary" : "w-2.5 bg-foreground/20 hover:bg-foreground/35"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArtOfArepa() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <section id="art" className="px-5 md:px-10 py-28 bg-[var(--cream)]">
      <div
        ref={ref}
        className={`mx-auto max-w-3xl text-center ${shown ? "animate-reveal" : "opacity-0"}`}
      >
        <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[var(--forest)]/70 font-semibold">
          A daily comfort food
        </span>
        <h2 className="mt-4 font-display font-extrabold text-4xl md:text-6xl tracking-tight text-[var(--forest)] underline decoration-[var(--forest)] decoration-2 underline-offset-[6px]">
          The Art of the Arepa.
        </h2>

        <div className="mt-12 space-y-8 text-[var(--forest)] font-display font-bold uppercase tracking-wide text-lg md:text-xl leading-relaxed">
          <p>
            Deeply rooted in Colombian and Venezuelan tradition, the arepa is a
            daily comfort food that we are so excited to share with you.
          </p>
          <p>
            Made from premium ground corn, shaped by hand, and cooked until it
            has that perfect golden crust — it's the ultimate comfort food.
            Every single one is made with love, high-quality ingredients, and a
            whole lot of flavor.
          </p>
          <p>Grab one fresh, warm, and ready to eat.</p>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const tiles = [
    { img: gabysPacks, label: "@eatgabys", caption: "Frozen packs, ready for your freezer" },
    { img: gabysGriddle, label: "@eatgabys", caption: "Cooked golden on the griddle" },
    { img: gabysCheeseBite, label: "@eatgabys", caption: "Cheesy, soft, and homemade" },
    { img: gabysAvocadoArepa, label: "@eatgabys", caption: "Loaded with eggs, avocado & feta" },
    { img: gabysStickers, label: "@eatgabys", caption: "Packaged with care" },
  ];
  return (
    <section id="gallery" className="px-5 md:px-10 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[var(--tomato)] font-semibold">@eatgabys</span>
            <h2 className="mt-3 font-display font-extrabold text-4xl md:text-6xl tracking-tight">From our kitchen to the gram.</h2>
          </div>
          <a href="https://instagram.com/eatgabys" target="_blank" rel="noreferrer" className="hidden md:inline-flex items-center gap-2 text-sm font-semibold hover:text-primary transition-colors">
            <Instagram className="h-5 w-5" /> @eatgabys
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {tiles.map((t, i) => (
            <a
              key={i}
              href="#"
              className={`group relative overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"}`}
            >
              <img src={t.img} alt={t.caption} loading="lazy" className="h-full w-full object-cover img-zoom" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-3 text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                <p className="text-xs font-semibold flex items-center gap-1"><Instagram className="h-3 w-3" /> {t.label}</p>
                <p className="text-sm">{t.caption}</p>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}

function WhyGabys() {
  return (
    <section className="px-5 md:px-10 py-24 bg-primary text-primary-foreground overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight">
            What makes Gaby's <span className="text-accent">special</span>?
          </h2>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 auto-rows-fr">
          {reasons.map((r, i) => (
            <article
              key={r.title}
              className="group bg-[var(--cream)] text-foreground rounded-3xl p-7 border border-transparent hover:border-[var(--tomato)]/40 hover:-translate-y-1 hover:shadow-[0_18px_40px_-15px_rgba(220,90,50,0.45)] transition-all duration-300 flex flex-col h-full"
              style={{ animation: `reveal-up 0.6s ${i * 0.08}s both` }}
            >
              <div className="h-12 w-12 grid place-items-center rounded-2xl bg-[var(--forest)] text-[var(--cream)] mb-4">
                <r.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display font-extrabold text-2xl text-[var(--forest)]">{r.title}</h3>
              <p className="mt-2 text-sm text-foreground/80 leading-relaxed">{r.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function OrderCTA() {
  return (
    <section id="order" className="px-5 md:px-10 py-24">
      <div className="mx-auto max-w-6xl relative rounded-[2.5rem] overflow-hidden bg-card border border-border p-8 md:p-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-[var(--tomato)] font-semibold">Order your pack</span>
          <h2 className="mt-3 font-display font-extrabold text-4xl md:text-6xl leading-tight">
            Choose your <span className="text-[var(--forest)]">pack</span>.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground max-w-md">
            Handmade in St. Catharines and ready for your freezer. Grab one
            pack, stock up with three — same homemade arepas, your call.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              { packs: "1 Pack", arepas: "5 Frozen Arepas", price: "$10" },
              { packs: "2 Packs", arepas: "10 Frozen Arepas", price: "$20", tag: "Popular" },
              { packs: "3 Packs", arepas: "15 Frozen Arepas", price: "$30", tag: "Best value" },
            ].map((o) => (
              <li
                key={o.packs}
                className="group flex items-center justify-between gap-3 min-h-[76px] rounded-2xl border border-border bg-background px-5 py-4 hover:bg-[var(--cream)]/60 hover:border-[var(--tomato)]/50 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-15px_rgba(220,90,50,0.4)] transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  <span className="h-10 w-10 shrink-0 rounded-xl bg-secondary text-[var(--forest)] grid place-items-center">
                    <ShoppingBag className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-base leading-tight whitespace-nowrap">{o.packs}</p>
                    <p className="text-xs text-muted-foreground truncate">{o.arepas}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="font-display font-extrabold text-lg text-[var(--forest)] tabular-nums leading-none">{o.price}</span>
                  {o.tag && (
                    <span className="whitespace-nowrap text-[9px] sm:text-[10px] uppercase tracking-wider font-bold text-[var(--tomato)] leading-none">
                      {o.tag}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <a
            href={ORDER_FORM_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-8 py-4 font-semibold hover:scale-105 transition-transform shadow-lg shadow-primary/30"
          >
            Order Now <ArrowRight className="h-5 w-5" />
          </a>
        </div>
        <div className="relative">
          <div className="aspect-square rounded-[2rem] overflow-hidden">
            <img src={gabysPackage} alt="Pack of 5 Gaby's frozen handmade arepas" className="h-full w-full object-cover img-zoom" loading="lazy" />
          </div>
          <div className="absolute -top-4 -left-4 bg-[var(--tomato)] text-white rounded-2xl px-4 py-2 text-sm font-bold rotate-[-6deg]">
            Pack of 5 · $10
          </div>
          <div className="absolute -bottom-4 right-4 bg-card border border-border rounded-2xl px-4 py-3 shadow-xl">
            <p className="text-xs text-muted-foreground">Packaged with care in</p>
            <p className="font-display font-bold">St. Catharines · Niagara</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function OrderInfo() {
  const cards = [
    {
      icon: ShoppingBag,
      title: "5 frozen arepas for $10",
      text: "Each pack comes ready for the freezer — pull them out whenever you need a quick, comforting meal.",
    },
    {
      icon: Truck,
      title: "Delivery in Niagara (+$5)",
      text: "Local pickup in St. Catharines, or have a pack delivered anywhere in the Niagara Region.",
    },
    {
      icon: Phone,
      title: "We'll confirm by phone or Instagram",
      text: "After you submit the form, mom or I will message you to confirm pickup or delivery details.",
    },
  ];
  return (
    <section id="order-form" className="px-5 md:px-10 pb-24">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--tomato)] font-semibold">
            How to order
          </span>
          <h2 className="mt-3 font-display font-extrabold text-4xl md:text-6xl leading-tight">
            Ready to <span className="text-[var(--forest)]">order?</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto">
            Submit the form and we'll contact you to confirm your order.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {cards.map((c, i) => (
            <article
              key={c.title}
              className="bg-card border border-border rounded-3xl p-7 hover:-translate-y-1 hover:shadow-xl transition-all"
              style={{ animation: `reveal-up 0.6s ${i * 0.08}s both` }}
            >
              <div className="h-12 w-12 grid place-items-center rounded-2xl bg-secondary text-[var(--forest)] mb-4">
                <c.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-xl">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3">
          <a
            href={ORDER_FORM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-8 py-4 font-semibold hover:scale-105 transition-transform shadow-lg shadow-primary/30"
          >
            <ShoppingBag className="h-5 w-5" /> Open Order Form
          </a>
          <p className="text-xs text-muted-foreground">
            Opens in a new tab · We'll reply within 24 hours.
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-5 md:px-10 py-16 border-t border-border bg-[var(--cream)]/40">
      <div className="mx-auto max-w-7xl grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src={gabysLogo} alt="Gaby's Arepas logo" className="h-16 w-16 rounded-full object-cover bg-[var(--cream)]" />
            <span className="font-display font-bold text-3xl tracking-tight">Gaby's Arepas</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-sm">
            A family-run home business in St. Catharines, handcrafting Colombian
            & Venezuelan arepas with mom — one pack at a time.
          </p>
          <div className="mt-5 flex gap-3">
            <a href="https://www.instagram.com/eatgabys/" target="_blank" rel="noreferrer" aria-label="Instagram @eatgabys" className="h-10 w-10 grid place-items-center rounded-full bg-primary text-primary-foreground hover:scale-110 transition-transform">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="https://www.facebook.com/share/18hFgbgKQK/?mibextid=wwXIfr" target="_blank" rel="noreferrer" aria-label="Facebook" className="h-10 w-10 grid place-items-center rounded-full bg-primary text-primary-foreground hover:scale-110 transition-transform">
              <Facebook className="h-5 w-5" />
            </a>
          </div>
        </div>
        <div>
          <p className="font-display font-bold mb-3">Local to</p>
          <p className="text-sm text-muted-foreground">St. Catharines<br />Niagara Region, ON</p>
          <p className="mt-3 text-sm text-muted-foreground">Pack of 5 · $10</p>
        </div>
        <div>
          <p className="font-display font-bold mb-3">Say hola</p>
          <p className="text-sm text-muted-foreground">@eatgabys on Instagram</p>
        </div>
      </div>
      <p className="mt-12 text-xs text-muted-foreground text-center">© {new Date().getFullYear()} Gaby's Arepas Congeladas · Handmade in Niagara with maíz & amor.</p>
    </footer>
  );
}

function StickyOrder() {
  return (
    <a
      href={ORDER_FORM_URL}
      target="_blank"
      rel="noreferrer"
      className="md:hidden fixed bottom-5 left-5 right-5 z-50 rounded-full bg-primary text-primary-foreground px-6 py-4 font-semibold flex items-center justify-between shadow-2xl shadow-primary/40 animate-float"
      style={{ "--r": "0deg" } as React.CSSProperties}
    >
      <span className="flex items-center gap-2"><ShoppingBag className="h-5 w-5" /> Order Now · $10</span>
      <ArrowRight className="h-5 w-5" />
    </a>
  );
}
