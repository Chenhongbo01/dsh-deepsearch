/**
 * dsh-deepsearch — browser half.
 *
 * The built `client.js` is generated from this file by `scripts/build-client.mjs`;
 * edit this template instead of editing the generated file directly.
 *
 * A fixed image layer is mounted behind the application. The host draws its
 * canvas and sidebar with `--dsw-alias-bg-base` / `--dsw-specific-sidebar-fill`,
 * so making just those two surfaces translucent lets the picture show through
 * while cards, composer, menus and dialogs keep their active theme's opaque
 * colours for readability. The veil follows the host's light/dark attribute.
 */
window.__ModuleLoader__.load({
  id: 'dsh-deepsearch',
  factory() {
    // Replaced by scripts/build-client.mjs with a bundled data: URL.
    const BACKGROUND = '__BACKGROUND_DATA_URI__';
    const ATTR = 'data-dsh-deepsearch';
    const STYLE_ID = 'dsh-deepsearch-css';
    const LAYER_ID = 'dsh-deepsearch-backdrop';

    const CSS = String.raw`
html[data-dsh-deepsearch],
html[data-dsh-deepsearch] body {
  background-color: transparent !important;
}

html[data-dsh-deepsearch] body {
  background-image: none !important;
}

/* The host paints the same canvas colour on the frame, centre column and
   sidebar wrapper. Clearing those extra layers leaves one translucent surface
   per region, so the wallpaper is not washed out by stacked white/dark veils. */
html[data-dsh-deepsearch] .mP3x-q_frame,
html[data-dsh-deepsearch] .mP3x-q_centerCol,
html[data-dsh-deepsearch] .mP3x-q_sidebarCol {
  background: transparent !important;
}

#dsh-deepsearch-backdrop {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background-color: #050a12;
  background-position: center center;
  background-repeat: no-repeat;
  background-size: cover;
}

/* The veil lifts the image toward the current text colour. The light-theme
   rules below use a pale veil; the default rules are the dark-theme veil. */
#dsh-deepsearch-backdrop::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 24% 36%, rgba(255, 255, 255, 0.05), transparent 56%),
    linear-gradient(180deg, rgba(3, 7, 12, 0.16) 0%, rgba(3, 7, 12, 0.24) 45%, rgba(3, 7, 12, 0.44) 100%);
}

/* Light theme: translucent milky canvas + sidebar, image still clearly visible. */
html[data-dsh-deepsearch] body:not([data-ds-dark-theme]) {
  --dsw-alias-bg-base: rgba(250, 252, 255, 0.40) !important;
  --dsw-specific-sidebar-fill: rgba(248, 250, 252, 0.40) !important;
}

html[data-dsh-deepsearch] body:not([data-ds-dark-theme]) #dsh-deepsearch-backdrop::after {
  background:
    radial-gradient(ellipse at 24% 36%, rgba(255, 255, 255, 0.10), transparent 58%),
    linear-gradient(180deg, rgba(247, 250, 253, 0.06) 0%, rgba(247, 250, 253, 0.12) 45%, rgba(247, 250, 253, 0.26) 100%);
}

/* Dark theme: deep translucent slate canvas; the 0.56 base plus the dark veil
   keeps light text legible even over the bright sun area of the picture. */
html[data-dsh-deepsearch] body[data-ds-dark-theme] {
  --dsw-alias-bg-base: rgba(7, 12, 19, 0.52) !important;
  --dsw-specific-sidebar-fill: rgba(5, 10, 17, 0.48) !important;
}

/* A little more separation for the dark theme's sidebar while keeping its glass look. */
html[data-dsh-deepsearch] body[data-ds-dark-theme] .mP3x-q_sidebarCol {
  border-right-color: rgba(190, 220, 255, 0.14);
}

/* The picture itself is a background, never a target. */
html[data-dsh-deepsearch] #dsh-deepsearch-backdrop,
html[data-dsh-deepsearch] #dsh-deepsearch-backdrop::after {
  user-select: none;
  -webkit-user-select: none;
}
`;

    return {
      apply(ctx) {
        ctx.effect(() => {
          const root = document.documentElement;
          const previous = root.getAttribute(ATTR);
          root.setAttribute(ATTR, '');

          const style = document.createElement('style');
          style.id = STYLE_ID;
          style.textContent = CSS;
          document.head.appendChild(style);

          const layer = document.createElement('div');
          layer.id = LAYER_ID;
          layer.setAttribute('aria-hidden', 'true');
          layer.style.backgroundImage = `url("${BACKGROUND}")`;
          document.body.appendChild(layer);

          return () => {
            layer.remove();
            style.remove();
            if (previous === null) root.removeAttribute(ATTR);
            else root.setAttribute(ATTR, previous);
          };
        }, 'deepsearch: background layer');
      },
    };
  },
});
