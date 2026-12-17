export default function Header() {
  return (
    <div className="header">
      <img src="images/brand_logo.png" alt="logo" />
      <nav className="header-nav">
        <a href="#" className="header-link">
          MENU
        </a>
        <a href="#" className="header-link">
          LOCATION
        </a>
        <a href="#" className="header-link">
          ABOUT
        </a>
        <a href="#" className="header-link">
          CONTACT
        </a>
      </nav>

      <button id="login-button">Login</button>
    </div>
  );
}
