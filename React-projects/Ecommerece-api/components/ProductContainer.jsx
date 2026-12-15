// import allData from "../allData";
import { useEffect, useState } from "react";
import CountryCard from "./ProductCard";
import HomeShimmer from "./HomeShimmer";
import { useFilter } from "../hooks/useFIlter";

export default function ProductContainer({ input, dropDown }) {
  const [allData, setAllData] = useState([]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=0")
      .then((res) => res.json())
      .then((data) => {
        setAllData(data.products);
      });
    /* 
    const timer = setInterval(() => {
      console.log("Timer running");
    }, 1000);

    return () => {
      clearInterval(timer);
    }; */
  }, []);

  return allData.length > 0 ? (
    <div className="countries-container">
      {useFilter(allData, input, dropDown).map((ele) => (
        <CountryCard
          image={ele.images[0]}
          name={ele.title}
          rating={ele.rating}
          brand={ele.brand}
          price={ele.price}
          key={ele.id}
          id={ele.id}
          product={ele}
        />
      ))}
    </div>
  ) : (
    <HomeShimmer />
  );
}
