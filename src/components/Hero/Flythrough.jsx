import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { NavLink } from '../../context/RouterContext';
import stairImg from '../../assets/stair-feature.webp';
import kitchenImg from '../../assets/kitchen.webp';
import livingImg from '../../assets/hero-living.webp';
import bedroomImg from '../../assets/bedroom-suite.webp';
import './Flythrough.css';

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    id: 'approach',
    label: 'The Approach',
    kicker: 'Karunagappally, Kerala',
    title: 'Step into the home',
    desc: 'Scroll to walk from the street, through the hall, into the kitchen, and up the stair.',
    image: livingImg,
    to: '/collections',
  },
  {
    id: 'hall',
    label: 'The Hall',
    kicker: 'Living & Hall Systems',
    title: 'Travertine walls, hidden wires',
    desc: 'Feature consoles, acoustic teak slats and removable raceways behind every panel.',
    image: livingImg,
    to: '/collections/hall',
  },
  {
    id: 'kitchen',
    label: 'The Kitchen',
    kicker: 'Modular Kitchens',
    title: 'BWP cores, quartz islands',
    desc: 'IS:710 waterproof carcasses, fluted shutters and waterfall counters for coastal cooking.',
    image: kitchenImg,
    to: '/collections/kitchen',
  },
  {
    id: 'stair',
    label: 'The Stair',
    kicker: 'Stairs + Under-Stair Storage',
    title: 'Steps that store',
    desc: 'Cantilevered teak treads over concealed pull-out drawers, cupboards and lit display bays.',
    image: stairImg,
    to: '/collections/stair',
  },
  {
    id: 'bedroom',
    label: 'The Suite',
    kicker: 'Bedroom Systems',
    title: 'Silent fluted wardrobes',
    desc: 'Floor-to-ceiling teak bays on soft-close tracks with cove-lit walnut headboards.',
    image: bedroomImg,
    to: '/collections/bedroom',
  },
];

export default function Flythrough() {
  const rootRef = useRef(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const media = gsap.matchMedia();

    media.add('(min-width: 901px)', () => {
      const planes = gsap.utils.toArray('.fly-plane', root);
      const total = planes.length;

      // Master scroll distance: one viewport of scrolling per stage.
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: () => `+=${window.innerHeight * (total - 1) * 1.15}`,
          scrub: 0.55,
          pin: '.fly-pin',
          anticipatePin: 1,
          onUpdate: (self) => {
            setProgress(self.progress);
            setActive(
              Math.min(total - 1, Math.round(self.progress * (total - 1)))
            );
          },
        },
      });

      // Each plane dollies toward the viewer, then hands over to the next.
      planes.forEach((plane, i) => {
        const img = plane.querySelector('img');
        if (i === 0) {
          gsap.set(plane, { autoAlpha: 1, zIndex: 2 });
        } else {
          gsap.set(plane, { autoAlpha: 0, zIndex: 1 });
        }
        gsap.set(img, { scale: 1.02, filter: 'blur(0px)' });

        if (i === 0) return;

        const pos = i - 1;

        // Previous plane pushes past the camera.
        tl.to(
          planes[i - 1],
          { autoAlpha: 0, duration: 0.55 },
          pos
        ).to(
          planes[i - 1].querySelector('img'),
          { scale: 2.45, filter: 'blur(14px)', duration: 0.75 },
          pos
        );

        // Next plane arrives from depth.
        tl.set(planes[i], { zIndex: 3 }, pos)
          .to(planes[i], { autoAlpha: 1, duration: 0.5 }, pos + 0.18)
          .fromTo(
            planes[i].querySelector('img'),
            { scale: 0.86, filter: 'blur(10px)' },
            { scale: 1.02, filter: 'blur(0px)', duration: 0.9 },
            pos + 0.18
          )
          .set(planes[i - 1], { zIndex: 1 }, pos + 1);
      });

      // Slow constant drift so the frame is never frozen.
      tl.fromTo(
        root.querySelector('.fly-hud-line-fill'),
        { scaleY: 0 },
        { scaleY: 1, duration: total - 1 },
        0
      );
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    const t = setTimeout(refresh, 350);

    return () => {
      clearTimeout(t);
      window.removeEventListener('load', refresh);
      media.revert();
    };
  }, []);

  const stage = STAGES[active];

  return (
    <section className="fly-root" ref={rootRef} aria-label="Scroll walkthrough">
      <div className="fly-pin">
        <div className="fly-planes" aria-hidden="true">
          {STAGES.map((s, i) => (
            <div className="fly-plane" key={s.id} data-stage={i}>
              <img src={s.image} alt="" />
            </div>
          ))}
        </div>

        <div className="fly-scrim" aria-hidden="true" />
        <div className="fly-vignette" aria-hidden="true" />

        <div className="fly-frame" aria-hidden="true">
          <span className="fly-frame-corner tl" />
          <span className="fly-frame-corner tr" />
          <span className="fly-frame-corner bl" />
          <span className="fly-frame-corner br" />
        </div>

        <div className="fly-hud">
          <div className="fly-hud-rail">
            <span
              className="fly-hud-line-fill"
              style={{ transform: `scaleY(${progress})` }}
            />
            {STAGES.map((s, i) => (
              <span
                key={s.id}
                className={`fly-hud-stop ${i === active ? 'is-active' : ''}`}
              >
                <i />
                <em>{s.label}</em>
              </span>
            ))}
          </div>
        </div>

        <div className="fly-copy-wrap">
          <div className="fly-copy" key={stage.id}>
            <p className="fly-kicker">
              <span className="fly-count">
                {String(active + 1).padStart(2, '0')} / {String(STAGES.length).padStart(2, '0')}
              </span>
              {stage.kicker}
            </p>
            <h1 className="fly-title">{stage.title}</h1>
            <p className="fly-desc">{stage.desc}</p>
            <NavLink to={stage.to} className="fly-cta">
              Explore this system <ArrowUpRight size={16} />
            </NavLink>
          </div>
        </div>

        <div className="fly-scroll" aria-hidden="true">
          <span>Scroll to walk through</span>
          <ChevronDown size={16} className="fly-scroll-chev" />
        </div>
      </div>
    </section>
  );
}
