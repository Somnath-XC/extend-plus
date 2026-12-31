import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { EASE, Icon, Num } from "@/shell/ui";
import type { BannerScene, BannerSceneId } from "../types";

/** Also the length of the tab progress bar, passed to CSS as --scene-ms */
const SCENE_MS = 5500;

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function StatusBar() {
  return (
    <div className="ext-ph-status">
      <span>9:41</span>
      <span><Icon name="signal_cellular_alt" /><Icon name="wifi" /><Icon name="battery_full" /></span>
    </div>
  );
}

const BIDS = [18500, 21000, 24500];

/** Live auction screen; amounts are samples and labelled so. */
function SellScene() {
  return (
    <div className="ext-ph-app">
      <StatusBar />
      <div className="ext-ph-title"><b>Live auction</b><span className="live">LIVE</span></div>
      <div className="ext-ph-item">
        <span className="ext-mini"><i /></span>
        <span><small>Highest bid</small><Num className="price" value={BIDS[2]} from={BIDS[0]} format={rupees} duration={2.8} /></span>
      </div>
      <div className="ext-ph-bids">
        {[...BIDS].reverse().map((bid, i) => (
          <motion.div key={bid} className={i === 0 ? "top" : ""} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + (2 - i) * 0.6, duration: 0.4, ease: EASE }}>
            <Icon name="person" fill /><span>Buyer {3 - i}</span><b>{rupees(bid)}</b>
          </motion.div>
        ))}
      </div>
      <small className="ext-ph-sample">Sample bids</small>
    </div>
  );
}

/** The old phone leaves, the new one arrives with its offers. */
function UpgradeScene() {
  return (
    <div className="ext-ph-app">
      <StatusBar />
      <div className="ext-ph-title"><b>Your upgrade</b></div>
      <div className="ext-ph-stage">
        <motion.span className="ext-mini old" initial={{ x: 0, opacity: 1 }} animate={{ x: -90, opacity: 0 }} transition={{ delay: 0.9, duration: 0.6, ease: "easeIn" }}><i /></motion.span>
        <motion.span className="ext-mini new" initial={{ x: 90, opacity: 0, rotate: 10 }} animate={{ x: 0, opacity: 1, rotate: 0 }} transition={{ delay: 1.4, duration: 0.7, ease: EASE }}><i /></motion.span>
      </div>
      {[["redeem", "Exclusive offers", "On your next device"], ["verified_user", "20% off", "One-year extended warranty"]].map(([icon, title, text], i) => (
        <motion.div key={title} className="ext-ph-offer" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2 + i * 0.5, duration: 0.45, ease: EASE }}>
          <Icon name={icon} fill /><span><b>{title}</b>{text}</span>
        </motion.div>
      ))}
    </div>
  );
}

const SCENES: Record<BannerSceneId, () => JSX.Element> = { sell: SellScene, upgrade: UpgradeScene };

/**
 * Phone that plays the plan benefits in a loop. A tab jumps to its scene and the loop goes on from there;
 * the last button pauses it. It waits while off screen. Reduced motion (MotionConfig in Shell) drops the movement, not the loop.
 */
export function ExtendBannerVisual({ scenes }: { scenes: BannerScene[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const playing = inView && !paused;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % scenes.length), SCENE_MS);
    return () => clearTimeout(t);
  }, [active, playing, scenes.length]);

  const scene = scenes[active];
  const Scene = SCENES[scene.id];

  return (
    <div ref={ref} className="ext-vis" style={{ "--scene-ms": `${SCENE_MS}ms` } as React.CSSProperties}>
      <div className="ext-ph-float" aria-hidden="true">
        <div className="ext-ph">
          <div className="ext-ph-screen">
            <AnimatePresence>
              <motion.div key={scene.id} className="ext-ph-scene" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                <Scene />
              </motion.div>
            </AnimatePresence>
            <span className="ext-ph-camera" />
            <span className="ext-ph-glare" />
          </div>
        </div>
      </div>
      <p className="ext-vis-text">{scene.text}</p>
      <div className={`ext-vis-tabs ${playing ? "playing" : ""}`} role="group" aria-label="Plan benefits">
        {scenes.map((s, i) => (
          <button key={s.id} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            <Icon name={s.icon} /> {s.label}
          </button>
        ))}
        <button type="button" className="ext-vis-pause" aria-label={paused ? "Play animation" : "Pause animation"} onClick={() => setPaused((p) => !p)}>
          <Icon name={paused ? "play_arrow" : "pause"} fill />
        </button>
      </div>
    </div>
  );
}
