import style from "./HomeShimmer.module.css";

export default function HomeShimmer() {
  // new Array(10).fill(1).map(()=>{console.log(1)})

  return (
    <div className="countries-container">
      {Array.from({ length: 10 }).map((ele, i) => (
        <div className={style["country-card"]} key={i}></div>
      ))}
    </div>
  );
}
