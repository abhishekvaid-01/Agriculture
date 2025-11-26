import React from 'react'

function About() {
  return (
 <>
  {/* About Section */}
  <section id="about" className="about section">
    <div className="content">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <img
              src="assets/img/img_long_5.jpg"
              alt="Image "
              className="img-fluid img-overlap"
              data-aos="zoom-out"
            />
          </div>
          <div
            className="col-lg-5 ml-auto"
            data-aos="fade-up"
            data-aos-delay={100}
          >
            <h3 className="content-subtitle text-white opacity-50">
              Why Choose Us
            </h3>
            <h2 className="content-title mb-4">
              More than <strong>50 year experience</strong> in agriculture
              industry
            </h2>
            <p className="opacity-50">
              We bridge the gap between traditional farming wisdom and modern agricultural technology to ensure food security and sustainable growth for everyone.
            </p>
            <div className="row my-5">
              <div className="col-lg-12 d-flex align-items-start mb-4">
                <i className="bi bi-cloud-rain me-4 display-6" />
                <div>
                  <h4 className="m-0 h5 text-white">Plants needs rain</h4>
                  <p className="text-white opacity-50">
                    "Discover efficient irrigation techniques for maximum water conservation."
                  </p>
                </div>
              </div>
              <div className="col-lg-12 d-flex align-items-start mb-4">
                <i className="bi bi-heart me-4 display-6" />
                <div>
                  <h4 className="m-0 h5 text-white">Love organic foods</h4>
                  <p className="text-white opacity-50">
                    "Promoting chemical-free farming for healthier soil and better nutrition.
                  </p>
                </div>
              </div>
              <div className="col-lg-12 d-flex align-items-start">
                <i className="bi bi-shop me-4 display-6" />
                <div>
                  <h4 className="m-0 h5 text-white">Sell vegies</h4>
                  <p className="text-white opacity-50">
                    "Connect directly with local markets to ensure fair prices for your produce."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* /About Section */}
</>


  )
}

export default About