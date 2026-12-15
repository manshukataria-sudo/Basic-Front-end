import { Link } from "react-router-dom";

export default function CountryCard({ image, name, brand, rating, price, id, product }) {
  return (
    <>
    <Link
      to={`/${id}`}
      className="country-card"
      state={product}
    >
      <img src={image} alt="" />
      <div className="card-text">
        <h3>{name}</h3>
        <p>
          <b>Brand : </b>
          {brand ? brand : "..."}
        </p>
        <p>
          <b>Rating : </b>
          {rating} ★
        </p>
        <p>
          <b>Price : </b>${price}
        </p>
      </div>
    </Link>
    </>
  );
}
