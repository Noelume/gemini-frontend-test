# OpenCode Agent Instructions (`AGENTS.md`)

This repository contains a high-end, Awwwards-style frontend prototype demonstrating extreme visual engineering, scroll-linked parallax, and kinetic interactions.

## 🛠️ Stack & Entrypoints
*   **Framework**: React 18 + Vite 6 + TypeScript.
*   **Styling**: Tailwind CSS v4 (No `tailwind.config.js` needed, entirely inline and CSS variable driven in `src/index.css`).
*   **Animation Engine**: Framer Motion (`useSpring`, `useTransform`, `useScroll`, `AnimatePresence`).
*   **Scroll Hijacking**: Lenis (Synchronized with Framer Motion RAF for 60fps).
*   **Core Entrypoint**: `src/main.tsx` (Wraps `App` with `SmoothScroll` and `ScrollTweakPanel`).
*   **Main Logic**: `src/App.tsx` (Contains all the heavy lifting for scroll and mouse interactions).

## 🚀 Execution & Commands
*   **Dev Server**: `npm run dev`
*   **Build**: `npm run build`
    *   *Note: Due to complex JSX configurations in Vite 6, ensure `tsconfig.json` explicitly has `"jsx": "react-jsx"`. Do not use `tsc && vite build` if TS complains about unused variables in UI-heavy files, standard Vite build usually suffices.*
*   **No backend / testing suite** currently configured. Pure UI/UX playground.

## 🧠 Critical Architectural Rules
1.  **Strict Scroll Syncing**: Lenis MUST be synchronized with the browser's `requestAnimationFrame`. Do not let Framer Motion and Lenis run disjointed ticks. See `src/SmoothScroll.tsx`.
2.  **GPU Acceleration**: Use `transform-gpu` or force 3D transforms (`translateZ`, `scale`) for all moving elements. Avoid animating `top`, `margin`, or `height` unless absolutely necessary to prevent layout thrashing.
3.  **Editorial Typography**: The design relies on "Playfair Display" (Headers) and "Inter" (Sans). Do not introduce random fonts. Maintain high-contrast sizing (e.g., `text-[10rem]` to `text-sm`).
4.  **Component Coupling**: Interaction components (like `ScrollTweakPanel` or `InteractiveSurpriseZone`) are decoupled using local `useRef` and `useScroll` boundaries. Do not lift their scroll listeners to the global context.

## 📂 高级交互与提示词指南 (Interaction Documentation)
我们在 `/docs` 目录中沉淀了构建顶级 Awwwards 级别交互的详细中文指南。未来的 OpenCode/AI 代理在尝试构建复杂 UI 时，**必须优先阅读**这些文档，以便复用精确的物理参数和最佳实践（直接复制使用 Prompt Template）。

*   `docs/interactions-scroll-parallax.md`: **滚动与视差交互** (涵盖 电影级拱门重塑 Cinematic Arch, 宏观遮罩缩放 Macro Zoom, 区块差速视差 Block-Level Parallax)。
*   `docs/interactions-kinetic-canvas.md`: **动力学与空间交互** (涵盖 3D空间首屏 3D Spatial Hero, 动力学图像拖尾 Kinetic Hover Trail, 磁性水波排版 Magnetic Wave Footer)。
*   `docs/interactions-components.md`: **微交互与组件** (涵盖 磁性按钮 Magnetic Button, 遮罩式文字入场 Mask Reveal Typography, 流体随动徽章 Floating Rotary Emblem)。