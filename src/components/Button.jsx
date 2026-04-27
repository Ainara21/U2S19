import { useTheme } from "../themes/ThemeContext";

function Button() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button type="button" className="theme-button" onClick={toggleTheme}>
      Cambiar a modo {theme === "light" ? "oscuro" : "claro"}
    </button>
  );
}

export default Button;
