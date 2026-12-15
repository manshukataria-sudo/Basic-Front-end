import { useState } from "react";
import SearchBar from "./SearchBar";
import DropDown from "./DropDown";
import ProductContainer from "./ProductContainer";
import { useWindowSize } from "../hooks/useWindowSize";
import { useTheme } from "../hooks/useTheme";

export default function Home() {
  const [input, setInput] = useState("");
  const [dropDown, setDropDown] = useState("");

  const windowSize = useWindowSize();

  const [isDark] = useTheme();

  return (
    <main className={isDark ? "dark" : ""}>
      <div className="search-filter-container">
        <SearchBar setInput={setInput} />
        <DropDown setDropDown={setDropDown} />
      </div>

      <h1
        style={{ textAlign: "center" }}
      >{`${windowSize.width} X ${windowSize.height}`}</h1>

      {input == "hide" ? (
        ""
      ) : (
        <ProductContainer input={input} dropDown={dropDown} />
      )}
    </main>
  );
}
