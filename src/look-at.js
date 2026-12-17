// Drives a Rive character rig from the pointer with Data Binding.
// The .riv needs a View Model bound to the artboard with two Number
// properties, lookX and lookY (-100 to 100). See RIG-SPEC-TEMPLATE.md.
import { Rive, Layout, Fit, Alignment } from '@rive-app/webgl2';

const canvas = document.getElementById('character');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Keep values inside the range agreed with the animator.
const clamp = (v) => Math.max(-100, Math.min(100, v));

const r = new Rive({
  src: '/character.riv',
  canvas,
  stateMachines: 'State Machine 1',
  layout: new Layout({ fit: Fit.Contain, alignment: Alignment.Center }),
  autoplay: true,
  autoBind: true, // binds the default View Model instance
  onLoad: () => {
    r.resizeDrawingSurfaceToCanvas(); // sharp on high-DPI screens

    const vmi = r.viewModelInstance;
    const lookX = vmi?.number('lookX');
    const lookY = vmi?.number('lookY');
    if (!lookX || !lookY) {
      console.warn('Rive: lookX / lookY not found in the bound View Model');
      return;
    }

    // People who ask for less motion get the rest pose.
    if (reduceMotion) return;

    // Map the pointer to -100..100 around the center of the canvas.
    window.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      lookX.value = clamp(((e.clientX - cx) / (window.innerWidth / 2)) * 100);
      lookY.value = clamp(((e.clientY - cy) / (window.innerHeight / 2)) * 100);
    }, { passive: true });

    // Look back to the center when the pointer leaves the page.
    document.documentElement.addEventListener('pointerleave', () => {
      lookX.value = 0;
      lookY.value = 0;
    });
  },
});

window.addEventListener('resize', () => r.resizeDrawingSurfaceToCanvas());
