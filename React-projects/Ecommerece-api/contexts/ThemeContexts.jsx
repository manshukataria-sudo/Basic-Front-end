const { createContext, useState } = require("react");

// const [first, setFirst] = useState() // cannot use hook outside the functional component
export const ThemeContext = createContext("this is theme's info"); // its passed value is over written

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(
    JSON.parse(localStorage.getItem("isDarkMode")),
  );
  return (
    <ThemeContext.Provider value={[isDark, setIsDark]}>
      {children}
    </ThemeContext.Provider>
  );
}
