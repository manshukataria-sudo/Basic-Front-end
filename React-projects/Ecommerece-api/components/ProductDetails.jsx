import { useEffect, useState } from "react";

import style from "./ProductDetails.module.css";
import { Link, useLocation, useParams } from "react-router-dom";
import ProductDetailShimmer from "./ProductDetailShimmer";
import { useWindowSize } from "../hooks/useWindowSize";
import { useTheme } from "../hooks/useTheme";

export default function ProductDetails() {
  const [product, setProduct] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const [isDark] = useTheme();

  const windowSize = useWindowSize();
  // const productId = new URLSearchParams(location.search).get("id");

  const { state } = useLocation(); // hook provided by react router dom, to pass data between pages
  const params = useParams(); // hook provided by react router dom, for dynamic routing

  useEffect(() => {
    if (state == null) {
      fetch(`https://dummyjson.com/products/${params.productId}`)
        .then((res) => res.json())
        .then((res) => {
          res.similarProducts = [1, 2, 3, 4, 5, 6];
          setProduct(res);
        })
        .catch(() => {
          setNotFound(true);
        });
    } else {
      state.similarProducts = [1, 2, 3, 4, 5, 6];
      setProduct(state);
    }
  }, [params.productId]);

  if (notFound == true) {
    return <h1>Product With Id not found</h1>;
  }

  return product ? (
    <>
      <main className={isDark ? "dark" : ""}>
        <h1
          style={{ textAlign: "center" }}
        >{`${windowSize.width} X ${windowSize.height}`}</h1>
        <div className={style["country-detail-container"]}>
          <button
            className={style["back-button"]}
            onClick={() => {
              history.back();
            }}
          >
            <i className={style["a-solid fa-angle-left"]}></i>Back
          </button>
          <div className={style["country-detail"]}>
            <img src={product.images[0]} alt="" />
            <div className={style["detail-text-container"]}>
              <h2>{product.title}</h2>
              <div className={style["detail-text"]}>
                <p>
                  <b>Brand : {product.brand}</b>
                  <span className={style["native-name"]}></span>
                </p>
                <p>
                  <b>Category : </b>
                  <span className={style["population"]}>
                    {product.category}
                  </span>
                </p>
                <p>
                  <b>Availabilty : </b>
                  <span className={style["region"]}>
                    {product.availabilityStatus}
                  </span>
                </p>
                <p>
                  <b>Rating : </b>
                  <span className={style["sub-region"]}>
                    {product.rating} ★
                  </span>
                </p>
                <p>
                  <b>Warranty : </b>
                  <span className={style["capital"]}>
                    {product.warrantyInformation}
                  </span>
                </p>
                <p>
                  <b>Price : </b>
                  <span className={style["top-level-domain"]}>
                    ${product.price}
                  </span>
                </p>
                <p>
                  <b>Discount : </b>

                  <span className={style["currencies"]}>
                    {product.discountPercentage}%
                  </span>
                </p>

                <p className={style["border-countries"]}>
                  <b>Delivery : </b> {product.shippingInformation}
                </p>
              </div>
              <div>
                <p>
                  <b>Description : </b>
                  <span className={style["languages"]}>
                    {product.description}
                  </span>
                </p>
                <p className={style["border-countries"]}>
                  <b>Similar Products : </b>
                  {product.similarProducts.map((id) => (
                    <Link
                      to={`/${id}`}
                      key={id}
                      className={style["border-country"]}
                    >
                      {id}
                    </Link>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  ) : (
    ""
  );
}
