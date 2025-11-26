import React from 'react'

function Testimonial() {
  return (
    <>
  {/* Testimonials Section */}
  <section className="testimonials-12 testimonials section" id="testimonials">
    {/* Section Title */}
    <div className="container section-title" data-aos="fade-up">
      <h2>TESTIMONIALS</h2>
      <p>Necessitatibus eius consequatur</p>
    </div>
    {/* End Section Title */}
    <div className="testimonial-wrap">
      <div className="container">
        <div className="row">
          <div className="col-md-6 mb-4 mb-md-4">
            <div className="testimonial">
              <img
                src="assets/img/testimonials/testimonials-1.jpg"
                alt="Testimonial author"
              />
              <blockquote>
                <p>
                  “Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                  Provident deleniti iusto molestias, dolore vel fugiat ab
                  placeat ea?”
                </p>
              </blockquote>
              <p className="client-name">James Smith</p>
            </div>
          </div>
          <div className="col-md-6 mb-4 mb-md-4">
            <div className="testimonial">
              <img
                src="assets/img/testimonials/testimonials-2.jpg"
                alt="Testimonial author"
              />
              <blockquote>
                <p>
                  “Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                  Provident deleniti iusto molestias, dolore vel fugiat ab
                  placeat ea?”
                </p>
              </blockquote>
              <p className="client-name">Kate Smith</p>
            </div>
          </div>
          <div className="col-md-6 mb-4 mb-md-4">
            <div className="testimonial">
              <img
                src="assets/img/testimonials/testimonials-3.jpg"
                alt="Testimonial author"
              />
              <blockquote>
                <p>
                  “Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                  Provident deleniti iusto molestias, dolore vel fugiat ab
                  placeat ea?”
                </p>
              </blockquote>
              <p className="client-name">Claire Anderson</p>
            </div>
          </div>
          <div className="col-md-6 mb-4 mb-md-4">
            <div className="testimonial">
              <img
                src="assets/img/testimonials/testimonials-4.jpg"
                alt="Testimonial author"
              />
              <blockquote>
                <p>
                  “Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                  Provident deleniti iusto molestias, dolore vel fugiat ab
                  placeat ea?”
                </p>
              </blockquote>
              <p className="client-name">Dan Smith</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* /Testimonials Section */}
</>

  )
}

export default Testimonial