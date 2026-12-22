import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { colors } from "../../theme/tokens";
import { CITIES, ROUTES } from "./payment-routes";

const C = 250;
const R = 200;
const LATITUDES = [-60, -30, 0, 30, 60];
const MERIDIAN_COUNT = 6;
const SPIN_PER_SEC = 0.18;
const ARC_SPEED = 0.45;

const rad = (deg) => (deg * Math.PI) / 180;

function project(lat, lon, rotation) {
  const l = rad(lon) + rotation;
  const phi = rad(lat);
  return {
    x: C + R * Math.cos(phi) * Math.sin(l),
    y: C - R * Math.sin(phi),
    z: Math.cos(phi) * Math.cos(l),
  };
}

// Wireframe globe that spins and draws payment arcs between cities on the
// visible side. Frames are written straight to the SVG nodes, not through
// React state, and only run while the globe is on screen.
export default function Globe() {
  const svgRef = useRef(null);
  const meridianRefs = useRef([]);
  const cityRefs = useRef([]);
  const pulseRefs = useRef([]);
  const arcRefs = useRef([]);
  const state = useRef({ rotation: 0, arcT: ROUTES.map((_, i) => -i * 0.55) });
  const inView = useInView(svgRef, { amount: 0.1 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const s = state.current;

    const draw = (now, dt) => {
      meridianRefs.current.forEach((m, i) => {
        const a = s.rotation + (i * Math.PI) / MERIDIAN_COUNT;
        m.setAttribute("rx", Math.abs(R * Math.sin(a)).toFixed(1));
      });
      const points = CITIES.map((c) => project(c.lat, c.lon, s.rotation));
      points.forEach((p, i) => {
        const visible = p.z > 0;
        const dot = cityRefs.current[i];
        const pulse = pulseRefs.current[i];
        dot.setAttribute("cx", p.x);
        dot.setAttribute("cy", p.y);
        dot.style.opacity = visible ? 1 : 0;
        const k = reduceMotion ? 0 : ((now / 1000 + i * 0.37) % 2) / 2;
        pulse.setAttribute("cx", p.x);
        pulse.setAttribute("cy", p.y);
        pulse.setAttribute("r", 3.5 + k * 12);
        pulse.style.opacity = visible && !reduceMotion ? (1 - k) * 0.8 : 0;
      });
      ROUTES.forEach(([from, to], i) => {
        const el = arcRefs.current[i];
        s.arcT[i] += dt * ARC_SPEED;
        if (s.arcT[i] > 1.6) s.arcT[i] = -0.4 - Math.random() * 0.6;
        const t = s.arcT[i];
        const a = points[from];
        const b = points[to];
        if (reduceMotion || a.z <= 0.05 || b.z <= 0.05 || t < 0) {
          el.style.opacity = 0;
          return;
        }
        // Lift the arc's control point away from the globe centre so it bows outward.
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        const dx = mx - C;
        const dy = my - C;
        const dl = Math.hypot(dx, dy) || 1;
        const lift = Math.hypot(b.x - a.x, b.y - a.y) * 0.45;
        el.setAttribute("d", `M${a.x} ${a.y} Q${mx + (dx / dl) * lift} ${my + (dy / dl) * lift} ${b.x} ${b.y}`);
        const length = el.getTotalLength();
        const head = Math.min(t, 1);
        const tail = Math.max(0, t - 0.6);
        el.style.strokeDasharray = `${(head - tail) * length} ${length}`;
        el.style.strokeDashoffset = -tail * length;
        el.style.opacity = 1;
      });
    };

    if (reduceMotion || !inView) {
      draw(0, 0);
      return;
    }

    let frame;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      s.rotation += dt * SPIN_PER_SEC;
      draw(now, dt);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion]);

  return (
    <svg className="globe" ref={svgRef} viewBox="0 0 500 500" aria-hidden="true">
      <defs>
        <radialGradient id="globe-glow" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor={colors.coral} stopOpacity=".16" />
          <stop offset=".6" stopColor={colors.coral} stopOpacity=".03" />
          <stop offset="1" stopColor={colors.coral} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="rim" cx={C} cy={C} r={R} />
      <g className="grid">
        {LATITUDES.map((lat) => (
          <ellipse key={lat} cx={C} cy={C - R * Math.sin(rad(lat))} rx={R * Math.cos(rad(lat))} ry={R * Math.cos(rad(lat)) * 0.12} />
        ))}
        {Array.from({ length: MERIDIAN_COUNT }, (_, i) => (
          <ellipse key={i} ref={(el) => (meridianRefs.current[i] = el)} cx={C} cy={C} ry={R} rx="0" />
        ))}
      </g>
      <g>
        {ROUTES.map((route, i) => (
          <path key={route.join("-")} className="arc" ref={(el) => (arcRefs.current[i] = el)} />
        ))}
      </g>
      <g>
        {CITIES.map((city, i) => (
          <g key={city.id}>
            <circle className="city" r="3.5" ref={(el) => (cityRefs.current[i] = el)} />
            <circle className="pulse" r="3.5" ref={(el) => (pulseRefs.current[i] = el)} />
          </g>
        ))}
      </g>
    </svg>
  );
}
