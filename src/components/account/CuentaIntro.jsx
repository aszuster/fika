"use client";

import { useState } from "react";
import { motion } from "motion/react";
import useScreen from "@/hooks/useScreen";

const EASE = [0.76, 0, 0.24, 1];
const LINE_OFFSET = 80;
const SIDE_COL = 138;

const CROSS_FADE_IN = 0.4; 
const FLICKER_STATES = [1, 0, 1, 0, 1]; 
const FLICKER_STEP = 0.1; 
const FLICKER_JUMP = 0.0001; 
const FLICKER_DURATION = CROSS_FADE_IN + FLICKER_STATES.length * FLICKER_STEP;
const CROSS_FLICKER = {
  opacity: [0, ...FLICKER_STATES.flatMap((value) => [value, value])],
};
const CROSS_FLICKER_TRANSITION = {
  duration: FLICKER_DURATION,
  delay: 0.8,
  times: [
    0,
    ...FLICKER_STATES.flatMap((_, i) => {
      const start = CROSS_FADE_IN + i * FLICKER_STEP;
      return [i === 0 ? start : start + FLICKER_JUMP, start + FLICKER_STEP];
    }),
  ].map((seconds) => seconds / FLICKER_DURATION),
  ease: "linear",
};
const CROSS_SIZE = 130; 
const CROSS_BAR = 20; 
const THICK_BAR = 15; 
const SPLIT_DELAY = 0.3;
const SPLIT_TRANSITION = { duration: 0.9, ease: EASE, delay: SPLIT_DELAY };

const ThickBar = ({ direction, isSplit }) => {
  const [barWidth] = useState(() => window.innerWidth - SIDE_COL * 2);

  return (
    <motion.div
      initial={false}
      animate={{ y: isSplit ? `${direction * 25}%` : "0%" }}
      transition={SPLIT_TRANSITION}
      className="absolute inset-0"
    >
      <motion.div
        initial={false}
        animate={
          isSplit
            ? { y: (direction * LINE_OFFSET) / 2, scaleX: 1, scaleY: 1 }
            : {
                y: 0,
                scaleX: CROSS_SIZE / barWidth,
                scaleY: CROSS_BAR / THICK_BAR,
              }
        }
        transition={SPLIT_TRANSITION}
        style={{ left: SIDE_COL, right: SIDE_COL, marginTop: -THICK_BAR / 2 }}
        className="absolute top-1/2 h-3.75 bg-primary-00"
      />
    </motion.div>
  );
};

const SplitGrid = ({ className, show }) => {
  const draw = (axis, delay) => ({
    initial: { [axis]: 0 },
    animate: { [axis]: show ? 1 : 0 },
    transition: { duration: 0.8, ease: EASE, delay: show ? delay : 0 },
  });

  return (
    <div className={`absolute inset-x-0 ${className}`}>
      <motion.div
        {...draw("scaleX", 0.3)}
        className="absolute inset-x-0 top-1/2 h-px bg-primary-01"
      />
      <motion.div
        {...draw("scaleY", 0.45)}
        style={{ left: SIDE_COL }}
        className="absolute inset-y-0 w-px bg-primary-01"
      />
      <motion.div
        {...draw("scaleY", 0.45)}
        style={{ right: SIDE_COL }}
        className="absolute inset-y-0 w-px bg-primary-01"
      />
      {show && (
        <div className="absolute inset-y-0 left-1/2 w-px -ml-px bg-primary-01" />
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Tablet y desktop
// ---------------------------------------------------------------------------

const DESKTOP_LINE_OFFSET = 65;
const EXIT_TRANSITION = { duration: 1.2, ease: EASE };

const DesktopScene = ({ isSplit, name, sideCenter, border }) => {
  const draw = (axis, delay) => ({
    initial: { [axis]: 0 },
    animate: { [axis]: isSplit ? 1 : 0 },
    transition: { duration: 0.8, ease: EASE, delay: isSplit ? delay : 0 },
  });

  return (
    <div className="absolute inset-x-0 top-12.5 bottom-0">
      {[-1, 1].map((direction) => (
        <motion.div
          key={`h-${direction}`}
          initial={{ scaleX: 0, y: 0 }}
          animate={{
            scaleX: 1,
            y: isSplit ? direction * DESKTOP_LINE_OFFSET : 0,
          }}
          transition={{
            scaleX: { duration: 0.8, ease: EASE },
            y: { duration: 0.9, ease: EASE, delay: isSplit ? SPLIT_DELAY : 0 },
          }}
          className="absolute inset-x-0 top-1/2 h-px bg-primary-01"
        />
      ))}

      {[border, 100 - border].map((target) => (
        <motion.div
          key={`v-${target}`}
          initial={{ scaleY: 0, left: "50%" }}
          animate={{ scaleY: 1, left: isSplit ? `${target}%` : "50%" }}
          transition={{
            scaleY: { duration: 0.8, ease: EASE },
            left: { duration: 0.9, ease: EASE, delay: isSplit ? SPLIT_DELAY : 0 },
          }}
          className="absolute inset-y-0 w-px -ml-px bg-primary-01"
        />
      ))}

      {[sideCenter, 100 - sideCenter].flatMap((center) =>
        [-DESKTOP_LINE_OFFSET, 0, DESKTOP_LINE_OFFSET].map((offset) => (
          <motion.div
            key={`s-${center}-${offset}`}
            {...draw("scaleY", 0.45)}
            style={{ left: `calc(${center}% + ${offset}px)` }}
            className="absolute inset-y-0 w-px bg-primary-01"
          />
        )),
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={CROSS_FLICKER}
        transition={CROSS_FLICKER_TRANSITION}
        className="absolute inset-0"
      >
        <motion.div
          initial={false}
          animate={isSplit ? { scaleX: 0, opacity: 0 } : { scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeIn" }}
          className="absolute top-1/2 left-1/2 h-5 w-32.5 -translate-1/2 bg-primary-00"
        />
        {[sideCenter, 100 - sideCenter].map((target) => (
          <motion.div
            key={`t-${target}`}
            initial={false}
            animate={{ left: isSplit ? `${target}%` : "50%" }}
            transition={SPLIT_TRANSITION}
            className="absolute top-1/2 h-32.5 w-5 -translate-1/2 bg-primary-00"
          />
        ))}
      </motion.div>

      <div className="absolute top-1/2 left-1/2 -translate-1/2 w-1/2 xl:w-1/3 px-5 overflow-hidden">
        <motion.p
          initial={{ y: "110%", opacity: 0 }}
          animate={isSplit ? { y: 0, opacity: 1 } : { y: "110%", opacity: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: isSplit ? 0.6 : 0 }}
          className="hl-lg text-center uppercase"
        >
          Hola{name ? ` ${name}` : ""}
        </motion.p>
      </div>
    </div>
  );
};

const halves = [
  {
    key: "left",
    variants: {
      enter: { clipPath: "inset(0% 50% 0% 0%)" },
      exit: { clipPath: "inset(0% 100% 0% 0%)", transition: EXIT_TRANSITION },
    },
  },
  {
    key: "right",
    variants: {
      enter: { clipPath: "inset(0% 0% 0% 50%)" },
      exit: { clipPath: "inset(0% 0% 0% 100%)", transition: EXIT_TRANSITION },
    },
  },
];

const CuentaIntroDesktop = ({ phase, name }) => {
  const { isDesktop } = useScreen();
  const isSplit = phase >= 2;
  const sceneProps = {
    isSplit,
    name,
    sideCenter: isDesktop ? 100 / 6 : 12.5,
    border: isDesktop ? 100 / 3 : 25,
  };

  return (
    <motion.div
      aria-hidden="true"
      initial="enter"
      animate="enter"
      exit="exit"
      variants={{ enter: { opacity: 1 }, exit: { opacity: 1, transition: EXIT_TRANSITION } }}
      className="absolute inset-x-0 -top-12.5 bottom-0 z-41"
    >
      {halves.map(({ key, variants }) => (
        <motion.div
          key={key}
          variants={variants}
          className="absolute inset-0 bg-primary-03 overflow-hidden"
        >
          <DesktopScene {...sceneProps} />
        </motion.div>
      ))}
    </motion.div>
  );
};

// Mobile
const CuentaIntro = (props) => {
  const { isMobile } = useScreen();
  return isMobile ? <CuentaIntroMobile {...props} /> : <CuentaIntroDesktop {...props} />;
};

const CuentaIntroMobile = ({ phase, name }) => {
  const isSplit = phase >= 2;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ duration: 1.2, ease: EASE }}
      className="absolute inset-x-0 -top-12.5 bottom-0 z-40 bg-primary-03 overflow-hidden"
    >
      <motion.div
        initial={{ scaleY: 0 }}
        animate={isSplit ? { scaleY: 1, opacity: 0 } : { scaleY: 1, opacity: 1 }}
        transition={
          isSplit
            ? { duration: 0.4, ease: "easeOut" }
            : { duration: 0.8, ease: EASE }
        }
        className="absolute inset-y-0 left-1/2 w-px -ml-px bg-primary-01"
      />

      {[-1, 1].map((direction) => (
        <motion.div
          key={direction}
          initial={{ scaleX: 0, y: -1 }}
          animate={{
            scaleX: 1,
            y: isSplit ? (direction < 0 ? -LINE_OFFSET : LINE_OFFSET - 1) : -1,
          }}
          transition={{
            scaleX: { duration: 0.8, ease: EASE },
            y: { duration: 0.9, ease: EASE, delay: isSplit ? SPLIT_DELAY : 0 },
          }}
          className="absolute inset-x-0 top-1/2 h-px bg-primary-01"
        />
      ))}

      <SplitGrid show={isSplit} className="top-0 h-[calc(50%-5rem)]" />
      <SplitGrid show={isSplit} className="bottom-0 h-[calc(50%-5rem)]" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={CROSS_FLICKER}
        transition={CROSS_FLICKER_TRANSITION}
        className="absolute inset-0"
      >
        <motion.div
          initial={false}
          animate={isSplit ? { scaleY: 0, opacity: 0 } : { scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeIn" }}
          className="absolute top-1/2 left-1/2 h-32.5 w-5 -translate-1/2 bg-primary-00"
        />
        {[-1, 1].map((direction) => (
          <ThickBar key={direction} direction={direction} isSplit={isSplit} />
        ))}
      </motion.div>

      <div className="absolute top-1/2 left-1/2 -translate-1/2 w-full px-5 overflow-hidden">
        <motion.p
          initial={{ y: "110%", opacity: 0 }}
          animate={isSplit ? { y: 0, opacity: 1 } : { y: "110%", opacity: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: isSplit ? 0.6 : 0 }}
          className="hl-lg text-center uppercase"
        >
          Hola{name ? ` ${name}` : ""}
        </motion.p>
      </div>
    </motion.div>
  );
};

export default CuentaIntro;
