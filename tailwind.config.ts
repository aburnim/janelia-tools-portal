import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        janelia: {
          teal: '#058D96',
          green: '#00A450',
          'light-green': '#52B448',
          lime: '#8AC341',
        },
      },
      backgroundImage: {
        'janelia-gradient': 'linear-gradient(to right, #058D96, #8AC341)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
export default config;
