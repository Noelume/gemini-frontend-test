import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import SmoothScroll from './SmoothScroll'
import ScrollTweakPanel from './ScrollTweakPanel'
import './index.css'

function Root() {
  const [scrollConfig, setScrollConfig] = useState<{
    duration: number;
    wheelMultiplier: number;
    easingType: 'expo' | 'linear' | 'sine';
  }>({
    duration: 1.2,
    wheelMultiplier: 1,
    easingType: 'expo'
  });

  return (
    <React.StrictMode>
      <SmoothScroll options={scrollConfig}>
        <App />
      </SmoothScroll>
      <ScrollTweakPanel config={scrollConfig} setConfig={setScrollConfig} />
    </React.StrictMode>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(<Root />)
