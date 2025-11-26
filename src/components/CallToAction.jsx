import React from 'react'

function CallToAction() {
  return (
   <>
  {/* Call To Action Section */}
  <section
    id="call-to-action"
    className="call-to-action section light-background"
  >
    <div className="content">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <h3>Subscribe To Our Newsletter</h3>
            <p className="opacity-50">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt,
              reprehenderit!
            </p>
          </div>
          <div className="col-lg-6">
            <form
              action="forms/newsletter.php"
              className="form-subscribe php-email-form"
            >
              <div className="form-group d-flex align-items-stretch">
                <input
                  type="email"
                  name="email"
                  className="form-control h-100"
                  placeholder="Enter your e-mail"
                />
                <input
                  type="submit"
                  className="btn btn-secondary px-4"
                  defaultValue="Subcribe"
                />
              </div>
              <div className="loading">Loading</div>
              <div className="error-message" />
              <div className="sent-message">
                Your subscription request has been sent. Thank you!
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* /Call To Action Section */}
</>

  )
}

export default CallToAction