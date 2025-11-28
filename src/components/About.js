import React from "react";
import "./styles/About.css";

function About() {
  return (
    <div className="page aboutPage">
      <header className="about-hero">
        <p className="about-kicker">Story · Flame · Beirut</p>
        <h1 className="about-title">About Cedar Flame</h1>
        <p className="about-motto">
          <em>“Where every flavor starts with fire.”</em>
        </p>
        <p className="about-intro">
          Cedar Flame is a cozy grill-house inspired by Lebanese evenings and
          wood-fire flavors. Our menu mixes comfort food, seafood, salads and
          family platters so everyone around the table finds something they love.
        </p>
      </header>

      {/* SECTION 1 – KITCHEN */}
      <section className="about-section">
        <div className="about-text">
          <h2>Our kitchen</h2>
          <p>
            We imagine slow-grilled meats, fresh vegetables, hand-tossed pizzas
            and warm desserts coming out of the oven through the night. From
            quick burgers to sharing trays, every dish is built to be simple,
            familiar and satisfying.
          </p>
        </div>

        <div className="about-image-wrap">
          <img
            src="/images/mixed-grill.jpg"
            alt="Cedar Flame mixed grill platter"
            className="about-image"
          />
        </div>
      </section>

      {/* SECTION 2 – EXPERIENCE */}
      <section className="about-section about-section--reverse">
        <div className="about-image-wrap">
          <img
            src="/images/family-deal.jpg"
            alt="Friends sharing Cedar Flame platters"
            className="about-image"
          />
        </div>

        <div className="about-text">
          <h2>The Cedar Flame experience</h2>
          <ul>
            <li>Warm, relaxed dining room inspired by Lebanese grill-houses.</li>
            <li>
              A menu that blends starters, salads, pasta, burgers, seafood,
              grills, kids’ meals and desserts.
            </li>
            <li>Delivery that brings our fire-cooked meals straight to your home.</li>
            <li>
              Complete customization: extra sauce, remove pickles, less salt, or
              any personal touch that makes the dish yours.
            </li>
          </ul>
        </div>
      </section>

      {/* SECTION 3 – STORY */}
      <section className="about-section">
        <div className="about-text">
          <h2>Our story</h2>
          <p>
            Cedar Flame was created for people who love staying out late with
            friends, sharing platters and ending the night with something warm
            and sweet. Whether you dine in or order delivery, our goal is to
            make you feel at home with every meal.
          </p>
        </div>

        <div className="about-image-wrap">
          <img
            src="/images/lava-cake.jpg"
            alt="Warm molten lava cake dessert"
            className="about-image"
          />
        </div>
      </section>

      {/* QUOTE / TESTIMONIAL */}
      <section className="about-quote">
        <blockquote>
          Cedar Flame feels like a late-night visit to your favorite family grill:
          the smell of charcoal, the sound of plates, and that last bite of warm
          dessert you never want to end.
        </blockquote>
        <p className="about-quote-author">— Cedar Flame team</p>
      </section>
    </div>
  );
}

export default About;
