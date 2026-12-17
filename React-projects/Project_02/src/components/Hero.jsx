export default function Hero() {
  return (
    <main className="hero-div">
      <div className="hero-text">
        <h1 className="hero-tag-line">
          YOUR FEET <br /> DESERVE <br />
          THE BEST
        </h1>

        <p className="description">
          YOUR FEET DESERVE THE BEST AND WE’RE HERE TO <br /> HELP YOU WITH OUR
          SHOES.YOUR FEET DESERVE <br />
          THE BEST AND WE’RE HERE TO HELP YOU WITH OUR <br />
          SHOES.
        </p>

        <div className="hero-buttons">
          <button>Shop Now</button>
          <button>Category</button>
        </div>

        <p className="pointer">Also Available On</p>

        <div className="e-kart">
          <img src="/images/amazon.png" alt="" />
          <img src="/images/flipkart.png" alt="" />
        </div>
      </div>
      <div className="hero-image">
        <img src="/images/shoe_image.png" alt="" />
      </div>
    </main>
  );
}
