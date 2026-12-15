// Turns every [data-glass] element into a liquid-glass panel (dashersw/liquid-glass-js Container).
// data-glass="pill" gives a capsule; anything else is a rounded rectangle.
window.glassControls = { blurRadius: 8 } // read when each panel is created
const GLASS_TINT = 0.65 // white tint over the blur; keeps dark text readable on any backdrop

;(async () => {
  const panels = [...document.querySelectorAll('[data-glass]')]
  if (!panels.length || typeof Container === 'undefined') return

  // Take the page snapshot ourselves: hide the panels but keep their space,
  // so what the glass refracts lines up with what is really behind it.
  Container.pageSnapshot = await html2canvas(document.body, {
    scale: 1,
    useCORS: true,
    backgroundColor: null,
    onclone: doc => doc.querySelectorAll('[data-glass]').forEach(el => (el.style.visibility = 'hidden'))
  })

  for (const el of panels) {
    const glass = new Container({ type: el.dataset.glass || 'rounded', borderRadius: 24, tintOpacity: GLASS_TINT })
    el.prepend(glass.element) // sits behind the panel's own content (see .glass-container in the page CSS)
    el.classList.add('glass-on')
  }

  // shortcut: the snapshot is taken once, so after a big resize the refraction drifts until reload.
  addEventListener('resize', () => Container.instances.forEach(c => c.updateSizeFromDOM()))
})()
