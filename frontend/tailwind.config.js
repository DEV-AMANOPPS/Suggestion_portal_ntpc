/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // NTPC Brand Colors
        ntpc: {
          950: "#001a33",
          900: "#003d66",
          800: "#005a99",
          700: "#0066b3",
          600: "#0073cc",
          500: "#1a85d6",
          400: "#4da6e6",
          300: "#80c0f0",
          200: "#b3d9f9",
          100: "#e6f2ff",
          50: "#f2f8ff",
        },
        gold: {
          600: "#d4a500",
          500: "#ffb81c",
          400: "#ffc93d",
          300: "#ffd960",
          200: "#ffe699",
          100: "#fff3cd",
          50: "#fffbf0",
        },
        slate: {
          50: "#f9fafb",
          100: "#f3f4f6",
          200: "#e5e7eb",
          300: "#d1d5db",
          400: "#9ca3af",
          500: "#6b7280",
          600: "#4b5563",
          700: "#374151",
          800: "#1f2937",
          900: "#111827",
        },
        success: {
          500: "#10b981",
          600: "#059669",
        },
        warning: {
          500: "#f59e0b",
          600: "#d97706",
        },
        danger: {
          500: "#ef4444",
          600: "#dc2626",
        },
      },
      fontFamily: {
        display: ["'Poppins'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      backgroundImage: {
        "gradient-ntpc": "linear-gradient(135deg, #003d66 0%, #0066b3 100%)",
        "gradient-dark": "linear-gradient(135deg, #001a33 0%, #003d66 100%)",
      },
      boxShadow: {
        panel: "0 1px 3px rgba(0, 20, 51, 0.1), 0 4px 6px rgba(0, 20, 51, 0.05)",
        "panel-lg": "0 10px 15px -3px rgba(0, 20, 51, 0.1), 0 4px 6px rgba(0, 20, 51, 0.05)",
        "card": "0 1px 3px rgba(0, 20, 51, 0.08)",
      },
    },
  },
  plugins: [],
};
