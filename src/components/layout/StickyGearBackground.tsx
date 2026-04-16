import { motion } from "framer-motion";

export function StickyGearBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <motion.img
        src="/assets/images/sticky-bg.png"
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center opacity-25 saturate-110"
        initial={{ scale: 1.03, y: 0 }}
        animate={{ scale: [1.03, 1.05, 1.03], y: [0, -10, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.04),transparent_42%),radial-gradient(circle_at_center,transparent_45%,hsl(var(--background)/0.82)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/35 via-background/10 to-background/75" />
    </div>
  );
}

// moiré pattern or interference pattern

// good for dark mode
// export function StickyGearBackground() {
//   return (
//     <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
//       {/* Underlying soft green ambient glow */}
//       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-[radial-gradient(circle,#22c55e10,transparent_60%)] blur-3xl" />

//       <div className="absolute inset-0 animate-sonar">
//         {/* Matrix green rings */}
//         {/* <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_100%_50%,transparent_0,transparent_40px,#22c55e10_40px,#22c55e25_41px)]" />
//         <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_50%_100%,transparent_0,transparent_40px,#22c55e10_40px,#22c55e25_41px)]" />
//         <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_50%_50%,transparent_0,transparent_40px,#22c55e10_40px,#22c55e25_41px)]" />
//         <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_0%_50%,transparent_0,transparent_40px,#22c55e10_40px,#22c55e25_41px)]" /> */}
//         {/* Lower visibility */}
//         <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_100%_50%,transparent_0,transparent_40px,#22c55e05_40px,#22c55e15_41px)]" />
//         <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_50%_100%,transparent_0,transparent_40px,#22c55e05_40px,#22c55e15_41px)]" />
//         <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_50%_50%,transparent_0,transparent_40px,#22c55e05_40px,#22c55e15_41px)]" />
//         <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_0%_50%,transparent_0,transparent_40px,#22c55e05_40px,#22c55e15_41px)]" />
//       </div>
//     </div>
//   );
// }

// working -------------------------------------------------------------------------------------------------------------------------------------

// import { useTheme } from "@/components/ThemeProvider";

// // Responsive version dynamically adjusting styles based on theme
// export function StickyGearBackground() {
//   const { theme } = useTheme(); // Simplified, replace with your theme detection mechanism
//   const isDarkMode = theme === "dark";

//   // Define optimized gradient colors/opacities for light and dark modes
//   // Keep the performance bottleneck-free pattern by using consistent spacing (41px)
//   const glowColor = isDarkMode ? "#22c55e10" : "#16653430";
//   const lineColor1 = isDarkMode ? "#22c55e05" : "#1665341A";
//   const lineColor2 = isDarkMode ? "#22c55e15" : "#16653433";

//   return (
//     <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-background dark:bg-dark-background">
//       {" "}
//       {/* responsive background context */}
//       <div
//         className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] blur-3xl"
//         style={{
//           backgroundImage: `radial-gradient(circle, ${glowColor}, transparent 60%)`,
//         }}
//       />
//       <div className="absolute inset-0 animate-sonar">
//         <div
//           className="absolute inset-0"
//           style={{
//             backgroundImage: `repeating-radial-gradient(circle at 100% 50%, transparent 0, transparent 40px, ${lineColor1} 40px, ${lineColor2} 41px)`,
//           }}
//         />
//         <div
//           className="absolute inset-0"
//           style={{
//             backgroundImage: `repeating-radial-gradient(circle at 50% 100%, transparent 0, transparent 40px, ${lineColor1} 40px, ${lineColor2} 41px)`,
//           }}
//         />
//         <div
//           className="absolute inset-0"
//           style={{
//             backgroundImage: `repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 40px, ${lineColor1} 40px, ${lineColor2} 41px)`,
//           }}
//         />
//         <div
//           className="absolute inset-0"
//           style={{
//             backgroundImage: `repeating-radial-gradient(circle at 0% 50%, transparent 0, transparent 40px, ${lineColor1} 40px, ${lineColor2} 41px)`,
//           }}
//         />
//       </div>
//     </div>
//   );
// }

// -------------------------------------------------------------------------------------------------------------------------------------

// Bob Ross
// export function StickyGearBackground() {
//   return (
//     <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
//       {/* Underlying soft green ambient glow */}
//       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-[radial-gradient(circle,#22c55e10,transparent_60%)] blur-3xl" />

//       <div className="absolute inset-0 animate-sonar">
//         {/* Matrix green rings */}
//         <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_100%_50%,transparent_0,transparent_40px,#22c55e10_40px,#22c55e25_401px)]" />
//         <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_50%_100%,transparent_0,transparent_40px,#22c55e10_40px,#22c55e25_401px)]" />
//         <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_50%_50%,transparent_0,transparent_40px,#22c55e10_40px,#22c55e25_401px)]" />
//         <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_0%_50%,transparent_0,transparent_40px,#22c55e10_40px,#22c55e25_401px)]" />
//       </div>
//     </div>
//   );
// }

// export function StickyGearBackground() {
//   return (
//     <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-background">
//       {/* OPTIMIZATION 1: Fake the blur.
//         Instead of 'blur-3xl' (expensive), we use a softer native radial gradient.
//         The visual result is identical, but it costs 90% less to render.
//       */}
//       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-[radial-gradient(circle,#22c55e15_0%,transparent_70%)]" />

//       {/* OPTIMIZATION 2: Force GPU Acceleration.
//         'will-change-transform' tells the browser to pre-package this div into a texture
//         on the GPU, meaning the pulse animation won't trigger expensive re-paints.
//       */}
//       <div className="absolute inset-0 animate-sonar will-change-transform">
//         {/* OPTIMIZATION 3: Flatten the DOM.
//           Instead of 4 separate DOM nodes, we stack the 4 background images on a SINGLE div.
//           This reduces memory overhead and allows the browser's paint engine to composite
//           the layers in one pass.
//         */}
//         <div
//           className="absolute inset-0"
//           style={{
//             backgroundImage: `
//               repeating-radial-gradient(circle at 100% 50%, transparent 0, transparent 40px, #22c55e10 40px, #22c55e25 401px),
//               repeating-radial-gradient(circle at 50% 100%, transparent 0, transparent 40px, #22c55e10 40px, #22c55e25 401px),
//               repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 40px, #22c55e10 40px, #22c55e25 401px),
//               repeating-radial-gradient(circle at 0% 50%, transparent 0, transparent 40px, #22c55e10 40px, #22c55e25 401px)
//             `,
//           }}
//         />
//       </div>
//     </div>
//   );
// }

// export function StickyGearBackground() {
//   return (
//     /* 1. 'absolute' anchors it to the entire document height, not the viewport.
//       2. 'overflow-hidden' acts as the clipping mask to eat the extra 5% scale.
//       3. 'pointer-events-none' ensures no scroll blocking.
//     */
//     <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
//       {/* 4. The pulsing animation lives inside the hidden overflow wrapper */}
//       <div className="absolute inset-0 animate-sonar">
//         <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_100%_50%,transparent_0,transparent_40px,hsl(var(--foreground)/0.03)_40px,hsl(var(--foreground)/0.03)_41px)]" />
//         <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_50%_100%,transparent_0,transparent_40px,hsl(var(--foreground)/0.03)_40px,hsl(var(--foreground)/0.03)_41px)]" />
//         <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_50%_50%,transparent_0,transparent_40px,hsl(var(--foreground)/0.03)_40px,hsl(var(--foreground)/0.03)_41px)]" />
//         <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_0%_50%,transparent_0,transparent_40px,hsl(var(--foreground)/0.03)_40px,hsl(var(--foreground)/0.03)_41px)]" />
//       </div>
//     </div>
//   );
// }

// import { motion, useScroll, useTransform } from "framer-motion";
// import { Settings, Cog } from "lucide-react";
// import { useMemo } from "react";

// // --- PATTERN 1 CONFIGURATION ---
// type GearPattern1 = {
//   top?: string;
//   left?: string;
//   right?: string;
//   bottom?: string;
//   size: string;
//   baseRotation: number;
//   spinRange: number;
//   baseOpacity: number;
//   opacityRange: number;
//   driftX: number;
//   driftY: number;
//   duration: string;
//   delay: string;
// };

// const PATTERN_1_GEARS: GearPattern1[] = [
//   {
//     top: "8%",
//     left: "6%",
//     size: "clamp(18px, 2vw, 28px)",
//     baseRotation: 12,
//     spinRange: 120,
//     baseOpacity: 0.05,
//     opacityRange: 0.12,
//     driftX: 10,
//     driftY: 8,
//     duration: "18s",
//     delay: "-4s",
//   },
//   {
//     top: "18%",
//     left: "28%",
//     size: "clamp(14px, 1.6vw, 22px)",
//     baseRotation: 140,
//     spinRange: 90,
//     baseOpacity: 0.05,
//     opacityRange: 0.12,
//     driftX: -8,
//     driftY: 10,
//     duration: "22s",
//     delay: "-8s",
//   },
//   {
//     top: "5%",
//     right: "12%",
//     size: "clamp(20px, 2.2vw, 30px)",
//     baseRotation: 40,
//     spinRange: 150,
//     baseOpacity: 0.05,
//     opacityRange: 0.12,
//     driftX: 12,
//     driftY: 6,
//     duration: "20s",
//     delay: "-6s",
//   },
//   {
//     top: "40%",
//     left: "12%",
//     size: "clamp(26px, 3vw, 40px)",
//     baseRotation: 20,
//     spinRange: 180,
//     baseOpacity: 0.05,
//     opacityRange: 0.12,
//     driftX: 14,
//     driftY: -8,
//     duration: "24s",
//     delay: "-10s",
//   },
//   {
//     top: "52%",
//     right: "18%",
//     size: "clamp(16px, 1.8vw, 24px)",
//     baseRotation: 210,
//     spinRange: 120,
//     baseOpacity: 0.05,
//     opacityRange: 0.12,
//     driftX: -8,
//     driftY: -10,
//     duration: "19s",
//     delay: "-5s",
//   },
//   {
//     top: "70%",
//     left: "20%",
//     size: "clamp(18px, 2vw, 26px)",
//     baseRotation: 300,
//     spinRange: 100,
//     baseOpacity: 0.05,
//     opacityRange: 0.12,
//     driftX: 8,
//     driftY: -12,
//     duration: "21s",
//     delay: "-7s",
//   },
//   {
//     top: "78%",
//     right: "8%",
//     size: "clamp(24px, 2.6vw, 34px)",
//     baseRotation: 95,
//     spinRange: 170,
//     baseOpacity: 0.05,
//     opacityRange: 0.12,
//     driftX: -12,
//     driftY: 10,
//     duration: "26s",
//     delay: "-12s",
//   },
//   {
//     bottom: "16%",
//     left: "40%",
//     size: "clamp(14px, 1.6vw, 20px)",
//     baseRotation: 260,
//     spinRange: 130,
//     baseOpacity: 0.05,
//     opacityRange: 0.12,
//     driftX: 6,
//     driftY: -8,
//     duration: "17s",
//     delay: "-3s",
//   },
//   {
//     top: "28%",
//     left: "58%",
//     size: "clamp(32px, 3.4vw, 46px)",
//     baseRotation: 70,
//     spinRange: 200,
//     baseOpacity: 0.05,
//     opacityRange: 0.12,
//     driftX: 12,
//     driftY: 12,
//     duration: "28s",
//     delay: "-14s",
//   },
//   {
//     bottom: "8%",
//     right: "34%",
//     size: "clamp(20px, 2.2vw, 30px)",
//     baseRotation: 160,
//     spinRange: 140,
//     baseOpacity: 0.05,
//     opacityRange: 0.12,
//     driftX: -10,
//     driftY: 8,
//     duration: "23s",
//     delay: "-9s",
//   },
// ];

// export function StickyGearBackground() {
//   // Single scroll listener powering the entire background
//   const { scrollYProgress } = useScroll();

//   // --- PATTERN 2 TRANSFORMS ---
//   const p2Opacity = useTransform(scrollYProgress, [0, 1], [0.03, 0.15]);
//   const p2RotateClockwise = useTransform(scrollYProgress, [0, 1], [0, 360]);
//   const p2RotateCounter = useTransform(scrollYProgress, [0, 1], [0, -360]);

//   const pattern2Gears = useMemo(
//     () => [
//       { id: 1, size: 180, top: "5%", left: "-5%", direction: 1 },
//       { id: 2, size: 120, top: "25%", left: "85%", direction: -1 },
//       { id: 3, size: 250, top: "50%", left: "-10%", direction: 1 },
//       { id: 4, size: 150, top: "75%", left: "80%", direction: -1 },
//       { id: 5, size: 90, top: "15%", left: "40%", direction: 1 },
//       { id: 6, size: 300, top: "85%", left: "20%", direction: -1 },
//     ],
//     [],
//   );

//   return (
//     <motion.div
//       aria-hidden="true"
//       className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
//       // Passes the Framer Motion scroll value to a CSS variable for Pattern 1 to consume natively
//       style={
//         { "--gear-scroll-progress": scrollYProgress } as React.CSSProperties
//       }
//     >
//       {/* Retained from Pattern 1: Grid and Vignette Overlays */}
//       <div className="gear-bg-vignette absolute inset-0" />
//       <div className="gear-bg-grid absolute inset-0" />

//       {/* --- RENDER PATTERN 1 GEARS --- */}
//       {PATTERN_1_GEARS.map((gear, index) => (
//         <motion.div
//           key={`p1-${index}`}
//           className="absolute text-foreground"
//           style={{
//             top: gear.top,
//             left: gear.left,
//             right: gear.right,
//             bottom: gear.bottom,
//             width: gear.size,
//             height: gear.size,
//           }}
//           // Framer Motion handles the continuous ambient drift
//           animate={{
//             x: [0, gear.driftX, 0],
//             y: [0, gear.driftY, 0],
//           }}
//           transition={{
//             duration: parseFloat(gear.duration),
//             repeat: Infinity,
//             ease: "easeInOut",
//             delay: parseFloat(gear.delay),
//           }}
//         >
//           {/* Inner div uses pure CSS math tied to the Framer Motion variable for scroll rotation */}
//           <div
//             className="w-full h-full"
//             style={{
//               transform: `rotate(calc(${gear.baseRotation}deg + (var(--gear-scroll-progress) * ${gear.spinRange}deg)))`,
//               opacity: `calc(${gear.baseOpacity} + (var(--gear-scroll-progress) * ${gear.opacityRange}))`,
//             }}
//           >
//             <Cog className="h-full w-full" strokeWidth={1.25} />
//           </div>
//         </motion.div>
//       ))}

//       {/* --- RENDER PATTERN 2 GEARS --- */}
//       {pattern2Gears.map((gear) => (
//         <motion.div
//           key={`p2-${gear.id}`}
//           className="absolute text-primary/40 dark:text-white/20"
//           style={{
//             top: gear.top,
//             left: gear.left,
//             opacity: p2Opacity,
//             rotate: gear.direction === 1 ? p2RotateClockwise : p2RotateCounter,
//           }}
//         >
//           <Settings size={gear.size} strokeWidth={1} />
//         </motion.div>
//       ))}
//     </motion.div>
//   );
// }
