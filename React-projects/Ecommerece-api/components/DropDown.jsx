export default function DropDown({ setDropDown }) {
  return (
    <select
      className="filter-by-region"
      onChange={(e) => {
        setDropDown(e.target.value);
      }}
    >
      <option value="" hidden>
        Filter by Category
      </option>
      <option value="">All Products</option>
      <option value="beauty">Beauty</option>
      <option value="fragrances">Fragrances</option>
      <option value="tops">Tops</option>
      <option value="furniture">Furniture</option>
      <option value="groceries">Groceries</option>
      <option value="vehicle">Vehicle</option>
      <option value="home-decoration">Home-decoration</option>
      <option value="kitchen-accessories">Kitchen-accessories</option>
      <option value="smartphones">Smartphones</option>
      <option value="laptops">Laptops</option>
      <option value="skin-care">Skin-care</option>
      <option value="sports-accessories">Sports-accessories</option>
      <option value="sunglasses">Sunglasses</option>
      <option value="tablets">Tablets</option>
      <option value="womens-watches">Womens-watches</option>
      <option value="womens-shoes">Womens-shoes</option>
      <option value="womens-jewellery">Womens-jewellery</option>
      <option value="womens-dresses">Womens-dresses</option>
      <option value="womens-bags">Womens-bags</option>
    </select>
  );
}
