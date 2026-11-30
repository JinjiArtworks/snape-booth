import { Nav } from "@/components/Nav";
import { Mark } from "@/components/Mark";
import { BookingForm } from "@/components/BookingForm";
import { Reveal } from "@/components/Reveal";
import { ScrollFx } from "@/components/ScrollFx";
import { Rooms } from "@/components/Rooms";
import { packages, waLink, WA_DISPLAY, IG_URL } from "@/lib/site";

// Gallery order alternates big landscape, strip, small, so the horizontal run
// has rhythm instead of a row of equal cards.
const gallery = [
  { src: "/img/ig-chrome-smile.jpg", w: 1200, h: 1200, size: "xl", alt: "A guest grinning with a silver balloon in the mirror room", cap: "Chrome Room" },
  { src: "/img/ig-bday-mom.jpg", w: 1200, h: 1200, size: "md", alt: "A mother and daughter laughing at a pool party birthday", cap: "Pool party birthday" },
  { src: "/img/strip-jazz.webp", w: 1800, h: 1200, size: "md", alt: "Print strip from The Papandayan Jazz Festival", cap: "The Papandayan Jazz Festival 2026" },
  { src: "/img/ig-chrome-dance.jpg", w: 1200, h: 1200, size: "tall", alt: "A guest dancing with arms raised inside the mirror room", cap: "Chrome Room" },
  { src: "/img/ig-drape-family.jpg", w: 1080, h: 1350, size: "lg", alt: "A family posing in front of terracotta and sage drapes", cap: "Pengajian, soft drape set" },
  { src: "/img/ig-bday-grandma.jpg", w: 1200, h: 1200, size: "sm", alt: "A grandmother with two grandchildren in party hats", cap: "Birthday" },
  { src: "/img/strip-upi.webp", w: 1200, h: 1800, size: "tall", alt: "Print strip from UPI Berhaji 2026", cap: "UPI Berhaji 2026" },
  { src: "/img/ig-chrome-hands.jpg", w: 1200, h: 1200, size: "xl", alt: "A guest hugging a chrome balloon", cap: "Chrome Room" },
  { src: "/img/ig-bday-pose.jpg", w: 1200, h: 1200, size: "md", alt: "Two little girls striking poses at a birthday", cap: "Birthday" },
  { src: "/img/maternity-usg.webp", w: 1920, h: 1280, size: "sm", alt: "Hands holding ultrasound photos", cap: "Season 1, Blooming" },
  { src: "/img/ig-chrome-star2.jpg", w: 1200, h: 1200, size: "lg", alt: "A guest pulling a face behind a chrome star prop", cap: "Chrome Room" },
  { src: "/img/ig-drape-couple.jpg", w: 1080, h: 1350, size: "md", alt: "An expecting mother with family in front of the drape set", cap: "Pengajian 4 bulanan" },
  { src: "/img/strip-birthday.webp", w: 1600, h: 2400, size: "tall", alt: "Pool party birthday print strip", cap: "Pool party birthday" },
  { src: "/img/ig-bday-grandpa.jpg", w: 1200, h: 1200, size: "sm", alt: "A grandfather and granddaughter in matching sunglasses", cap: "Birthday" },
  { src: "/img/corporate-upi.webp", w: 1920, h: 1280, size: "lg", alt: "Graduates posing together in the booth", cap: "Graduation" },
  { src: "/img/ig-chrome-dress.jpg", w: 1200, h: 1200, size: "xl", alt: "A guest in a black dress standing in the mirror room", cap: "Chrome Room" },
];

const occasions = [
  { name: "Weddings", line: "The corner your guests queue for twice.", img: "/img/chrome-duo.webp" },
  { name: "Family & pengajian", line: "Soft drapes and flowers for the gatherings that matter most.", img: "/img/ig-drape-family2.jpg" },
  { name: "Graduation", line: "A whole class, one frame at a time.", img: "/img/corporate-upi.webp" },
  { name: "Brand activations", line: "Your visitors become your content team.", img: "/img/strip-jazz.webp" },
  { name: "Birthdays", line: "Themed down to the name on the print.", img: "/img/ig-bday-mom.jpg" },
  { name: "Maternity", line: "Quiet, soft, and made to keep.", img: "/img/maternity-couple.webp" },
];

const facilities = [
  "Infinity mirror booth",
  "Real-time soft files via QR",
  "Custom print template",
  "4R or polaroid prints",
  "Props on request",
  "Pro camera & lighting",
  "Crew on standby all event",
  "Full gallery via Google Drive",
];

export default function Home() {
  return (
    <>
      <Nav />
      <Reveal />
      <ScrollFx />

      <main id="top">
        {/* HERO: the empty mirror room is the backdrop; real guest shots float in front of it */}
        <section className="hero">
          <img
            className="hero-bg"
            src="/img/chrome-empty.webp"
            alt=""
            width={1920}
            height={1280}
            fetchPriority="high"
          />
          <div className="hero-shade" />

          <div className="hero-cards" aria-hidden="true">
            <figure className="hc hc-1">
              <img src="/img/ig-chrome-smile.jpg" alt="" width={1200} height={1200} />
            </figure>
            <figure className="hc hc-2">
              <img src="/img/strip-upi.webp" alt="" width={1200} height={1800} />
            </figure>
            <figure className="hc hc-3">
              <img src="/img/birthday-candle.webp" alt="" width={1086} height={976} />
            </figure>
          </div>

          <div className="hero-inner wrap">
            <h1 className="hero-title">
              <span className="ht-line">Step inside</span>
              <span className="ht-line">
                the <em className="serif chrome-text">mirror</em> room.
              </span>
            </h1>
            <div className="hero-bottom">
              <p className="hero-lede">
                A 300° photo booth lined with mirrors and chrome. Your guests walk in, the reflections do the
                rest, and the prints come out right there.
              </p>
              <div className="hero-cta">
                <a
                  className="btn btn-light"
                  href={waLink("Hi Snape Booth, I'd like to book a date for my event.")}
                  target="_blank"
                  rel="noopener"
                >
                  Book your date
                </a>
                <a className="btn btn-ghost" href="#work">
                  See the work
                </a>
              </div>
            </div>
          </div>
          <a href="#inside" className="hero-scroll">
            Scroll to walk in
          </a>
        </section>

        {/* WALK IN: a small framed photo opens to full screen as you scroll */}
        <section id="inside" className="zoom" data-progress>
          <div className="zoom-sticky">
            <div className="zoom-intro">
              <p className="zoom-q">Most photo booths are a backdrop in a corner.</p>
              <p className="zoom-a">
                Ours <em className="serif">surrounds</em> you.
              </p>
            </div>
            <div className="zoom-frame">
              <img src="/img/chrome-solo.webp" alt="A guest standing in the middle of the mirror room" width={1920} height={1280} loading="lazy" />
            </div>
            <div className="zoom-facts">
              <div>
                <b>300°</b>
                <span>of mirror walls, so every angle is a good one</span>
              </div>
              <div>
                <b>3D</b>
                <span>chrome balloons, stars and themed props</span>
              </div>
              <div>
                <b>QR</b>
                <span>unlimited prints, plus soft files straight to phones</span>
              </div>
            </div>
          </div>
        </section>

        {/* GALLERY: vertical scroll drives a horizontal run of real event photos */}
        <section id="work" className="hs" data-hscroll>
          <div className="hs-sticky">
            <div className="hs-head wrap">
              <h2>
                Every frame <em className="serif">lives.</em>
              </h2>
              <p>Real guests, real nights, straight from the booth. No stock photos here.</p>
            </div>
            <div className="h-track">
              {gallery.map((g) => (
                <figure key={g.src + g.cap} className={`g g-${g.size}`}>
                  <img src={g.src} alt={g.alt} width={g.w} height={g.h} loading="lazy" />
                  <figcaption>{g.cap}</figcaption>
                </figure>
              ))}
              <a className="g g-end" href={IG_URL} target="_blank" rel="noopener">
                <span>More on Instagram</span>
                <b>@snape.booth</b>
              </a>
            </div>
            <div className="hs-bar" aria-hidden="true">
              <i />
            </div>
          </div>
        </section>

        {/* ROOMS */}
        <section id="rooms" className="rooms wrap">
          <div className="sec-head" data-reveal>
            <h2>
              Pick your <em className="serif">room.</em>
            </h2>
            <p>One booth, several moods. Mix them, or let us build one from scratch for your theme.</p>
          </div>
          <Rooms />
        </section>

        {/* OCCASIONS: expanding panels */}
        <section className="occ">
          <div className="wrap sec-head" data-reveal>
            <h2>
              Made for your <em className="serif">moment.</em>
            </h2>
            <p>From the aisle to the expo floor. Have something else in mind? Every package can be tailored.</p>
          </div>
          <ul className="occ-panels wrap">
            {occasions.map((o, i) => (
              <li key={o.name} className="occ-panel" tabIndex={0}>
                <img src={o.img} alt="" width={1920} height={1280} loading="lazy" />
                <div className="occ-text">
                  <span className="occ-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{o.name}</h3>
                  <p>{o.line}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* PRINTS */}
        <section className="prints">
          <div className="wrap prints-inner">
            <div className="prints-copy" data-reveal>
              <h2>
                Take the night <em className="serif">home.</em>
              </h2>
              <p>
                Unlimited prints in 4R or polaroid size, on a template designed for your event. Every guest also
                gets a QR code that sends the soft file to their phone, ready to post before the party ends.
              </p>
              <p className="prints-made">
                Templates we&rsquo;ve made for The Papandayan Jazz Festival, UPI Berhaji and Klinik Sida Bandung.
              </p>
            </div>
            <div className="prints-table" data-parallax>
              <img className="pt pt-1" src="/img/strip-birthday.webp" alt="Pool party birthday print" width={1600} height={2400} loading="lazy" />
              <img className="pt pt-2" src="/img/strip-jazz-a.webp" alt="Papandayan Jazz Festival print" width={738} height={466} loading="lazy" />
              <img className="pt pt-3" src="/img/strip-upi.webp" alt="UPI Berhaji print strip" width={1200} height={1800} loading="lazy" />
              <img className="pt pt-4" src="/img/strip-maternity.webp" alt="Maternity season print" width={1600} height={1066} loading="lazy" />
            </div>
          </div>
        </section>

        {/* SEASON 2 */}
        <section className="season">
          <img className="season-bg" src="/img/maternity-usg.webp" alt="" width={1920} height={1280} loading="lazy" data-parallax />
          <div className="wrap season-inner" data-reveal>
            <p className="season-kicker">Season 2 · with Klinik Sida Bandung</p>
            <h2>
              <em className="serif">Metamorphosis.</em>
            </h2>
            <p>
              After Season 1, &ldquo;Blooming&rdquo;, our maternity programme returns. This one is about change,
              transformation and the courage to become someone new. Every phase deserves to be celebrated.
            </p>
            <a
              className="btn btn-light"
              href={waLink("Hi Snape Booth, I'd like to ask about the Season 2 Metamorphosis maternity sessions.")}
              target="_blank"
              rel="noopener"
            >
              Ask about sessions
            </a>
          </div>
        </section>

        {/* PACKAGES */}
        <section id="packages" className="packages">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <h2>
                Choose your <em className="serif">experience.</em>
              </h2>
              <p>
                Every package includes unlimited sessions and prints. Pricing depends on your date, venue and how
                custom you want to go, so we quote you directly on WhatsApp.
              </p>
            </div>
            <div className="pk-grid">
              {packages.map((p, i) => (
                <article key={p.name} className={`pk ${i === 3 ? "pk-lux" : ""}`} data-reveal>
                  <header>
                    <p className="pk-tier">{p.tier}</p>
                    <h3>{p.name}</h3>
                    <p className="pk-hours">{p.hours}</p>
                  </header>
                  <ul>
                    {p.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                  <a
                    className={`btn ${i === 3 ? "btn-light" : "btn-dark"}`}
                    href={waLink(`Hi Snape Booth, I'm interested in the ${p.name} package. Could I get a quote?`)}
                    target="_blank"
                    rel="noopener"
                  >
                    Get a {p.name} quote
                  </a>
                </article>
              ))}
            </div>
            <div className="pk-foot" data-reveal>
              <div className="pk-addon">
                <h3>Supercharge it</h3>
                <p>External frames, scrapbooks, custom set pieces and more.</p>
                <a
                  className="link"
                  href={waLink("Hi Snape Booth, I'd like to ask about add-ons (frames, scrapbook, custom props).")}
                  target="_blank"
                  rel="noopener"
                >
                  Ask about add-ons
                </a>
              </div>
              <ul className="pk-fac">
                {facilities.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact">
          <div className="wrap contact-inner">
            <div className="contact-copy">
              <h2>
                Dates go fast in <em className="serif">season.</em>
              </h2>
              <p>
                Tell us a little about your event. The consultation is free with no commitment, and we&rsquo;ll come
                back with package options and availability.
              </p>
              <dl className="contact-list">
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    <a href={waLink("Hi Snape Booth!")} target="_blank" rel="noopener">
                      {WA_DISPLAY}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Instagram</dt>
                  <dd>
                    <a href={IG_URL} target="_blank" rel="noopener">
                      @snape.booth
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Based in</dt>
                  <dd>Bandung, Indonesia</dd>
                </div>
              </dl>
            </div>
            <BookingForm />
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p className="foot-word" aria-label="Snape Booth">
            SNAPE<i>.</i>BOOTH
          </p>
          <div className="foot-row">
            <Mark className="foot-mark" />
            <p className="foot-tag">
              Made for <em className="serif">emotions.</em>
            </p>
            <p className="foot-copy">© 2026 Snape Booth · 300° immersive photo booth</p>
          </div>
        </div>
      </footer>
    </>
  );
}
