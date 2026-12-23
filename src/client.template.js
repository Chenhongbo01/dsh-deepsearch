/**
 * dsh-deepsearch — browser half.
 *
 * The built `client.js` is generated from this file by `scripts/build-client.mjs`;
 * edit this template instead of editing the generated file directly.
 *
 * Two things are registered from this module:
 *   1. a fixed image layer behind the Web GUI, with translucent canvas/sidebar
 *      surfaces and a theme-aware veil;
 *   2. a settings section with a slider for the background intensity.
 *
 * The intensity is stored as a single 0..1 number and turned into the surface
 * and sidebar alpha values at runtime, so the same slider works in both light
 * and dark themes. It is saved in localStorage and applies immediately.
 */
window.__ModuleLoader__.load({
  id: 'dsh-deepsearch',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const module = { exports: {} }

    // Replaced by scripts/build-client.mjs with a bundled data: URL.
    const BACKGROUND = '__BACKGROUND_DATA_URI__';
    const ATTR = 'data-dsh-deepsearch';
    const STYLE_ID = 'dsh-deepsearch-css';
    const LAYER_ID = 'dsh-deepsearch-backdrop';
    const STORAGE_KEY = 'dsh-deepsearch.strength';
    const DEFAULT_STRENGTH = 0.5;
    const STRENGTH_PROPERTIES = [
      '--dsh-deepsearch-light-bg',
      '--dsh-deepsearch-light-sidebar',
      '--dsh-deepsearch-dark-bg',
      '--dsh-deepsearch-dark-sidebar',
    ];

    const isChinese = /^zh/i.test(
      (typeof navigator !== 'undefined' && navigator.language) || '',
    );
    const TEXT = isChinese
      ? {
          section: '星际背景',
          title: 'dsh-deepsearch · 背景浓淡',
          description: '调整《星际穿越》壁纸在界面里的可见度。',
          label: '背景浓度',
          hint: '向左更柔和、更淡；向右壁纸更清晰、更浓。更改会立即生效并保存在本机。',
          presets: [
            { label: '柔和', value: 0.3 },
            { label: '标准', value: 0.5 },
            { label: '清晰', value: 0.72 },
          ],
        }
      : {
          section: 'Interstellar background',
          title: 'dsh-deepsearch · Background intensity',
          description: 'Adjust how strongly the Interstellar wallpaper shows through the interface.',
          label: 'Intensity',
          hint: 'Move left for a softer, more muted wash; move right for a clearer picture. Changes apply immediately and are saved on this device.',
          presets: [
            { label: 'Soft', value: 0.3 },
            { label: 'Default', value: 0.5 },
            { label: 'Clear', value: 0.72 },
          ],
        };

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

/* Light theme: translucent milky canvas + sidebar. The alpha values are
   written by applyStrength() on <html>; the fallbacks are the 50% default. */
html[data-dsh-deepsearch] body:not([data-ds-dark-theme]) {
  --dsw-alias-bg-base: var(--dsh-deepsearch-light-bg, rgba(250, 252, 255, 0.40)) !important;
  --dsw-specific-sidebar-fill: var(--dsh-deepsearch-light-sidebar, rgba(248, 250, 252, 0.40)) !important;
}

html[data-dsh-deepsearch] body:not([data-ds-dark-theme]) #dsh-deepsearch-backdrop::after {
  background:
    radial-gradient(ellipse at 24% 36%, rgba(255, 255, 255, 0.10), transparent 58%),
    linear-gradient(180deg, rgba(247, 250, 253, 0.06) 0%, rgba(247, 250, 253, 0.12) 45%, rgba(247, 250, 253, 0.26) 100%);
}

/* Dark theme: deep translucent slate canvas; the base plus the dark veil
   keeps light text legible even over the bright sun area of the picture. */
html[data-dsh-deepsearch] body[data-ds-dark-theme] {
  --dsw-alias-bg-base: var(--dsh-deepsearch-dark-bg, rgba(7, 12, 19, 0.52)) !important;
  --dsw-specific-sidebar-fill: var(--dsh-deepsearch-dark-sidebar, rgba(5, 10, 17, 0.48)) !important;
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

/* Settings section card. Surface tokens keep the card readable on both themes. */
.dsh-deepsearch-settings {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  max-width: 720px;
  box-sizing: border-box;
}

.dsh-deepsearch-settings__card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px 18px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-1);
}

.dsh-deepsearch-settings__title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
}

.dsh-deepsearch-settings__description,
.dsh-deepsearch-settings__hint {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.6;
}

.dsh-deepsearch-settings__row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 4px;
}

.dsh-deepsearch-settings__label {
  flex: none;
  min-width: 76px;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
}

.dsh-deepsearch-settings__range {
  flex: 1 1 auto;
  min-width: 120px;
  margin: 0;
  accent-color: var(--dsw-alias-state-business-primary, #4f9dd9);
  cursor: pointer;
}

.dsh-deepsearch-settings__value {
  flex: none;
  min-width: 40px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.dsh-deepsearch-settings__presets {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.dsh-deepsearch-settings__preset {
  padding: 3px 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}

.dsh-deepsearch-settings__preset:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}

.dsh-deepsearch-settings__preset[data-active='1'] {
  border-color: var(--dsw-alias-state-business-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 16%, transparent);
  color: var(--dsw-alias-label-primary);
}
`;

    function clampStrength(value) {
      const number = Number(value);
      if (!Number.isFinite(number)) return DEFAULT_STRENGTH;
      return Math.max(0, Math.min(1, number));
    }

    function readStrength() {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored === null) return DEFAULT_STRENGTH;
        return clampStrength(stored);
      } catch {
        return DEFAULT_STRENGTH;
      }
    }

    function persistStrength(value) {
      try {
        window.localStorage.setItem(STORAGE_KEY, String(value));
      } catch {
        // Storage can be unavailable in locked-down contexts; the change still
        // applies for the current session.
      }
    }

    /**
     * Map the 0..1 slider to the alpha of the single canvas/sidebar surface.
     * Lower alpha = clearer picture; higher alpha = softer, more muted wash.
     * The default 0.5 reproduces the original look (0.40 light / 0.52 dark).
     */
    function applyStrength(value) {
      const strength = clampStrength(value);
      const root = document.documentElement;
      const light = (0.62 - 0.44 * strength).toFixed(3);
      const dark = (0.74 - 0.44 * strength).toFixed(3);
      const darkSidebar = (0.70 - 0.44 * strength).toFixed(3);
      root.style.setProperty('--dsh-deepsearch-light-bg', `rgba(250, 252, 255, ${light})`);
      root.style.setProperty('--dsh-deepsearch-light-sidebar', `rgba(248, 250, 252, ${light})`);
      root.style.setProperty('--dsh-deepsearch-dark-bg', `rgba(7, 12, 19, ${dark})`);
      root.style.setProperty('--dsh-deepsearch-dark-sidebar', `rgba(5, 10, 17, ${darkSidebar})`);
    }

    function clearStrength() {
      const root = document.documentElement;
      for (const property of STRENGTH_PROPERTIES) root.style.removeProperty(property);
    }

    function SettingsPage() {
      const state = React.useState(readStrength);
      const strength = state[0];
      const setStrength = state[1];

      function update(next) {
        const value = clampStrength(next);
        setStrength(value);
        persistStrength(value);
        applyStrength(value);
      }

      const percent = Math.round(strength * 100);

      return h(
        'div',
        { className: 'dsh-deepsearch-settings' },
        h(
          'div',
          { className: 'dsh-deepsearch-settings__card' },
          h('h3', { className: 'dsh-deepsearch-settings__title' }, TEXT.title),
          h('p', { className: 'dsh-deepsearch-settings__description' }, TEXT.description),
          h(
            'div',
            { className: 'dsh-deepsearch-settings__row' },
            h(
              'label',
              {
                className: 'dsh-deepsearch-settings__label',
                htmlFor: 'dsh-deepsearch-strength',
              },
              TEXT.label,
            ),
            h('input', {
              id: 'dsh-deepsearch-strength',
              className: 'dsh-deepsearch-settings__range',
              type: 'range',
              min: 0,
              max: 100,
              step: 1,
              value: percent,
              'aria-label': TEXT.label,
              onChange(event) {
                update(Number(event.target.value) / 100);
              },
            }),
            h('span', { className: 'dsh-deepsearch-settings__value' }, `${percent}%`),
          ),
          h(
            'div',
            { className: 'dsh-deepsearch-settings__presets' },
            ...TEXT.presets.map((preset) =>
              h(
                'button',
                {
                  key: preset.value,
                  type: 'button',
                  className: 'dsh-deepsearch-settings__preset',
                  'data-active': Math.abs(strength - preset.value) < 0.02 ? '1' : '0',
                  onClick() {
                    update(preset.value);
                  },
                },
                preset.label,
              ),
            ),
          ),
          h('p', { className: 'dsh-deepsearch-settings__hint' }, TEXT.hint),
        ),
      );
    }

    function apply(ctx) {
      ctx.effect(() => {
        const root = document.documentElement;
        const previous = root.getAttribute(ATTR);
        root.setAttribute(ATTR, '');
        applyStrength(readStrength());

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
          clearStrength();
          if (previous === null) root.removeAttribute(ATTR);
          else root.setAttribute(ATTR, previous);
        };
      }, 'deepsearch: background layer');

      ctx.slots.inject('settings.section', () => {
        try {
          return ctx.slots.register(
            {
              name: 'settings.section',
              id: 'deepsearch',
              order: 24,
              label() {
                return TEXT.section;
              },
            },
            SettingsPage,
          );
        } catch (error) {
          console.warn('[dsh-deepsearch] could not register settings section', error);
          return undefined;
        }
      });
    }

    module.exports.apply = apply;
    module.exports.inject = ['slots'];
    return module.exports;
  },
});
