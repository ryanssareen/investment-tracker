/** Self-contained Tailwind config for the Claude Design bundle.
 *  Mirrors theme.extend.colors from the repo's tailwind.config.ts.
 *
 *  Claude Design renders finished designs from the STATIC bundle CSS — there is
 *  no Tailwind compile step at design time. So beyond the classes the UI
 *  components use (picked up by `content`), we safelist the design system's
 *  brand-token vocabulary plus the common layout/typography utilities the
 *  design agent reaches for, so designs built with this DS render on-brand.
 */
const space = '(0|0\\.5|1|1\\.5|2|2\\.5|3|3\\.5|4|5|6|7|8|10|12|14|16|20|24|32)'
module.exports = {
  content: [
    './src/components/ui/**/*.{js,ts,jsx,tsx}',
    './.design-sync/previews/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#ecfdf5', 100: '#d1fae5', 200: '#a7f3d0', 300: '#6ee7b7',
          400: '#34d399', 500: '#10b981', 600: '#059669', 700: '#047857',
          800: '#065f46', 900: '#064e3b', 950: '#022c22',
        },
        background: {
          DEFAULT: '#0f172a', secondary: '#1e293b', tertiary: '#334155',
        },
        positive: '#10b981',
        negative: '#ef4444',
      },
    },
  },
  safelist: [
    // Brand + app surfaces + semantic colors (the distinctive DS vocabulary).
    { pattern: /^(bg|text|border|ring|from|to)-primary-(50|100|200|300|400|500|600|700|800|900|950)$/, variants: ['hover', 'focus', 'active', 'disabled'] },
    { pattern: /^(bg|text|border)-background(-secondary|-tertiary)?$/, variants: ['hover'] },
    { pattern: /^(bg|text|border)-(positive|negative)$/ },
    { pattern: /^(bg|text|border)-(slate|gray|red|green|emerald|amber|blue)-(50|100|200|300|400|500|600|700|800|900)$/, variants: ['hover', 'focus'] },
    // Spacing (padding / margin / gap / space-between).
    { pattern: new RegExp(`^-?(p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml|gap|gap-x|gap-y|space-x|space-y)-${space}$`) },
    // Sizing.
    { pattern: /^(w|h|min-w|min-h|max-w)-(0|1|2|3|4|5|6|8|10|12|16|20|24|32|40|48|56|64|72|80|96|px|full|screen|fit|auto|xs|sm|md|lg|xl|2xl|3xl|4xl)$/ },
    // Layout / flex / grid.
    { pattern: /^(flex|grid|hidden|block|inline-flex|inline-block|relative|absolute|fixed|sticky)$/ },
    { pattern: /^(flex-(row|col|wrap|nowrap|1|auto|none|initial)|items-(start|center|end|stretch|baseline)|justify-(start|center|end|between|around|evenly)|self-(start|center|end|stretch)|grid-cols-(1|2|3|4|5|6|12)|col-span-(1|2|3|4|5|6|full))$/ },
    // Typography.
    { pattern: /^(text-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl)|font-(normal|medium|semibold|bold)|text-(left|center|right)|leading-(none|tight|snug|normal|relaxed)|tracking-(tighter|tight|normal|wide)|truncate|uppercase|lowercase|capitalize|whitespace-nowrap)$/ },
    // Borders / radius / shadow / opacity / misc.
    { pattern: /^(rounded(-(sm|md|lg|xl|2xl|3xl|full))?|border(-(0|2|4|8))?|border-(t|r|b|l)|shadow(-(sm|md|lg|xl|2xl|none))?|opacity-(0|25|50|75|100)|overflow-(hidden|auto|scroll)|transition(-(colors|all|opacity|transform))?)$/ },
  ],
  plugins: [],
}
