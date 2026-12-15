import style from "./ProductDetails.module.css";
import "./ProductDetail.shimmer.css";

export default function ProductDetailShimmer() {
  return (
    <div
      className={[style["country-detail-container"]].join(" ")}
    >

        <div className="product-image x"></div>
        <div className={style["country-detail"]}>
            <h1></h1>
            <p></p>
            <p></p>
            <p></p>
            <p></p>
            <p></p>
            <p></p>
        </div>
      ProductDetailShimmer
    </div>
  );
}
