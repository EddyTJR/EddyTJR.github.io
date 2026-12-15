import { createRoot } from 'react-dom/client'
import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react'

// Tune these. Lower uSpeed = slower; lower uStrength = flatter, calmer waves.
const SETTINGS = {
  uSpeed: 0.08,
  uStrength: 1.4,
  uDensity: 1.1,
  uFrequency: 3,
  grainBlending: 0.08,
}

// Respect people who've asked their OS for less motion.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

createRoot(document.getElementById('hero-gradient')).render(
  <ShaderGradientCanvas style={{ position: 'absolute', inset: 0 }} pixelDensity={1} fov={45}>
    <ShaderGradient
      type="plane"
      animate={calm ? 'off' : 'on'}
      {...SETTINGS}
      color1="#FAF7F2"
      color2="#D97757"
      color3="#FAF7F2"
      grain="on"
      brightness={1.2}
      lightType="3d"
      cDistance={3.6}
      cPolarAngle={90}
      cAzimuthAngle={180}
      positionX={-1.4}
      positionY={0}
      rotationY={10}
      rotationZ={50}
      reflection={0}
    />
  </ShaderGradientCanvas>
)
