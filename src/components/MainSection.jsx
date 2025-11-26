import React from 'react'
import Service from './Service'
import About from './About'
import Service2 from './Service2'
import About3 from './About3'
import Testimonial from './Testimonial'
import RecentPost from './RecentPost'
import CallToAction from './CallToAction'

function MainSection() {
  return (
    <>
  <>
  {/* Hero Section */}
  <section id="hero" className="hero section dark-background">
    <div
      id="hero-carousel"
      className="carousel slide carousel-fade"
      data-bs-ride="carousel"
      data-bs-interval={5000}
    >
      <div className="carousel-item active">
        <img src="assets/img/hero_1.jpg" alt="" />
        <div className="carousel-container">
          <h2>Farming is the best solution of worlds starvation</h2>
          <p>
            Join our mission to eradicate global hunger through sustainable agricultural practices. Learn, connect, and grow with a community dedicated to feeding the world's future
          </p>
        </div>
      </div>
      {/* End Carousel Item */}
      <div className="carousel-item">
        <img src="assets/img/hero_2.jpg" alt="" />
        <div className="carousel-container">
          <h2>Organic vegetables is good for health</h2>
          <p>
            Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil
            impedit quo minus id quod maxime placeat facere possimus.
          </p>
        </div>
      </div>
      {/* End Carousel Item */}
      <div className="carousel-item">
        <img src="assets/img/hero_3.jpg" alt="" />
        <div className="carousel-container">
          <h2>Providing Fresh Produce Every Single Day</h2>
          <p>
            Beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia
            voluptas sit aspernatur aut odit aut fugit.
          </p>
        </div>
      </div>
      {/* End Carousel Item */}
      <div className="carousel-item">
        <img src="assets/img/hero_4.jpg" alt="" />
        <div className="carousel-container">
          <h2>Farming as a Passione</h2>
          <p>
            Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet,
            consectetur, adipisci velit, sed quia non numquam eius.
          </p>
        </div>
      </div>
      {/* End Carousel Item */}
      <div className="carousel-item">
        <img src="assets/img/hero_5.jpg" alt="" />
        <div className="carousel-container">
          <h2>Good Food For All</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </div>
      {/* End Carousel Item */}
      <a
        className="carousel-control-prev"
        href="#hero-carousel"
        role="button"
        data-bs-slide="prev"
      >
        <span
          className="carousel-control-prev-icon bi bi-chevron-left"
          aria-hidden="true"
        />
      </a>
      <a
        className="carousel-control-next"
        href="#hero-carousel"
        role="button"
        data-bs-slide="next"
      >
        <span
          className="carousel-control-next-icon bi bi-chevron-right"
          aria-hidden="true"
        />
      </a>
      <ol className="carousel-indicators" />
    </div>
  </section>
  {/* /Hero Section */}
  <Service/>
  <About/>
  <Service2/>
  <About3/>
  <Testimonial/>
  <RecentPost/>
  <CallToAction/>
</>


    </>
  )
}

export default MainSection