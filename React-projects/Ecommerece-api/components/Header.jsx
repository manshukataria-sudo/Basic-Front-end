import { Link } from "react-router-dom";
import { useTheme } from "../hooks/useTheme";

export default function Header() {
  const [isDark, setIsDark] = useTheme();

  /**
   * Not a better way, as we are manipulating the DOM
   */
  // if(isDark){
  //   document.body.classList.add("dark")
  // } else {
  //   document.body.classList.remove("dark")
  // }

  return (
    <header className={`header-container ${isDark ? "dark" : ""}`}>
      <div className="header-content">
        <h2 className="title">
          <Link to="/">
            <i className="fa-regular fa-house" />
          </Link>
          &nbsp;&nbsp;What in the world?
        </h2>
        <p
          className="theme-switcher"
          onClick={() => {
            setIsDark(!isDark);
            localStorage.setItem("isDarkMode", !isDark);
          }}
        >
          <i className={`fa-solid fa-${isDark ? "sun" : "moon"}`} />
          &nbsp;{`${isDark ? "Light" : "Dark"}`} mode
        </p>
      </div>
    </header>
  );
}
