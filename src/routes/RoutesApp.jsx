import { BrowserRouter as Router, Link, Route, Routes } from "react-router-dom";
import Button from "../components/Button";
import Home from "../pages/Home";
import Profile from "../pages/Profile";
import MyJob from "../pages/MyJob";
import { useTheme } from "../themes/ThemeContext";

function RoutesApp() {
  const { theme } = useTheme();

  return (
    <Router>
      <section className={`app-shell ${theme}`}>
        <header className="hero">
          <div className="hero-copy">
            <p className="eyebrow">useContext</p>
            <h1>Gestión global del tema</h1>
            <p>
              Una práctica sencilla con React Router y Context para cambiar el
              aspecto visual de toda la aplicación con un solo botón.
            </p>
          </div>

          <Button />
        </header>

        <nav className="main-nav">
          <Link to="/">Home</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/myjob">My Job</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/myjob" element={<MyJob />} />
        </Routes>
      </section>
    </Router>
  );
}

export default RoutesApp;
