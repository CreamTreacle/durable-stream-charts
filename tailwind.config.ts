import type { Config } from "tailwindcss";
import colors from "tailwindcss/colors";
import formsPlugin from "@tailwindcss/forms";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@tremor/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          ink: "#0F172A",
          ocean: "#0F766E",
          sand: "#F5E7D0",
          mist: "#EEF6F3"
        },
        tremor: {
          brand: {
            faint: colors.teal[50],
            muted: colors.teal[200],
            subtle: colors.teal[400],
            DEFAULT: colors.teal[500],
            emphasis: colors.teal[700],
            inverted: colors.white
          },
          background: {
            muted: colors.slate[50],
            subtle: colors.slate[100],
            DEFAULT: colors.white,
            emphasis: colors.slate[700]
          },
          border: {
            DEFAULT: colors.slate[200]
          },
          ring: {
            DEFAULT: colors.slate[200]
          },
          content: {
            subtle: colors.slate[400],
            DEFAULT: colors.slate[500],
            emphasis: colors.slate[700],
            strong: colors.slate[900],
            inverted: colors.white
          }
        },
        "dark-tremor": {
          brand: {
            faint: "#0B1220",
            muted: colors.teal[950],
            subtle: colors.teal[800],
            DEFAULT: colors.teal[500],
            emphasis: colors.teal[300],
            inverted: colors.teal[950]
          },
          background: {
            muted: "#111827",
            subtle: colors.slate[800],
            DEFAULT: "#020617",
            emphasis: colors.slate[300]
          },
          border: {
            DEFAULT: colors.slate[800]
          },
          ring: {
            DEFAULT: colors.slate[800]
          },
          content: {
            subtle: colors.slate[500],
            DEFAULT: colors.slate[400],
            emphasis: colors.slate[200],
            strong: colors.slate[50],
            inverted: colors.slate[950]
          }
        }
      },
      boxShadow: {
        "tremor-input": "0 1px 2px 0 rgb(15 23 42 / 0.08)",
        "tremor-card": "0 18px 45px -24px rgb(15 23 42 / 0.28)",
        "tremor-dropdown": "0 20px 35px -18px rgb(15 23 42 / 0.28)",
        "dark-tremor-input": "0 1px 2px 0 rgb(0 0 0 / 0.08)",
        "dark-tremor-card": "0 18px 45px -24px rgb(0 0 0 / 0.5)",
        "dark-tremor-dropdown": "0 20px 35px -18px rgb(0 0 0 / 0.5)"
      },
      borderRadius: {
        "tremor-small": "0.5rem",
        "tremor-default": "0.875rem",
        "tremor-full": "9999px"
      },
      fontFamily: {
        sans: ["IBM Plex Sans", "Avenir Next", "Segoe UI", "sans-serif"],
        display: ["Space Grotesk", "Avenir Next Condensed", "Trebuchet MS", "sans-serif"]
      },
      fontSize: {
        "tremor-label": ["0.75rem", { lineHeight: "1rem" }],
        "tremor-default": ["0.875rem", { lineHeight: "1.25rem" }],
        "tremor-title": ["1.125rem", { lineHeight: "1.75rem" }],
        "tremor-metric": ["1.875rem", { lineHeight: "2.25rem" }]
      }
    }
  },
  safelist: [
    {
      pattern:
        /^(bg-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950))$/,
      variants: ["hover", "data-[selected]"]
    },
    {
      pattern:
        /^(text-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950))$/,
      variants: ["hover", "data-[selected]"]
    },
    {
      pattern:
        /^(border-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950))$/,
      variants: ["hover", "data-[selected]"]
    },
    {
      pattern:
        /^(ring-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950))$/
    },
    {
      pattern:
        /^(stroke-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950))$/
    },
    {
      pattern:
        /^(fill-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950))$/
    }
  ],
  plugins: [formsPlugin]
};

export default config;
