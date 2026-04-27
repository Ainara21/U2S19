import RoutesApp from "./routes/RoutesApp";
import { ThemeProvider } from "./themes/ThemeContext";
import "./App.css";

function App() {
  return (
    <ThemeProvider>
      <RoutesApp />
    </ThemeProvider>
  );
}

export default App;
