import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__content">
        <h1 id="hero-title">Little Lemon</h1>
        <p className="hero__location">Chicago</p>

        <p className="hero__lead">
          Fresh, vibrant dishes and warm hospitality in the heart of Chicago.
          <br />
          Join us for a meal made with care.
        </p>
        <Link
          className="button button--primary"
          to="/reservations"
          aria-label="On Click"
        >
          Reserve a table
        </Link>
      </div>
      <img
        className="hero__image"
        src="/assests/restauranfood.jpg"
        alt="A table filled with colorful Mediterranean dishes"
      />
    </section>
  );
}

export default Hero;
