import React from "react";

function Contact() {
  return (
    <div className="container py-5 my-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
            <div className="row g-0">
              <div className="col-lg-5 bg-primary text-white p-5 d-flex flex-column justify-content-center">
                <h2 className="display-5 fw-bold mb-4">Get In Touch</h2>
                <p className="lead mb-5">Have questions about our APIs? Our technical support team is here to help you 24/7.</p>

                <div className="d-flex align-items-center mb-4">
                  <div className="fs-3 me-3">📍</div>
                  <div>
                    <h6 className="mb-0 fw-bold">Visit Us</h6>
                    <p className="small mb-0 opacity-75">123 API Center, Silicon Valley, CA</p>
                  </div>
                </div>

                <div className="d-flex align-items-center mb-4">
                  <div className="fs-3 me-3">📧</div>
                  <div>
                    <h6 className="mb-0 fw-bold">Email Us</h6>
                    <p className="small mb-0 opacity-75">support@apihub.com</p>
                  </div>
                </div>

                <div className="d-flex align-items-center">
                  <div className="fs-3 me-3">📱</div>
                  <div>
                    <h6 className="mb-0 fw-bold">Call Us</h6>
                    <p className="small mb-0 opacity-75">+1 (555) 000-1234</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-7 p-5 bg-white">
                <h3 className="fw-bold mb-4 text-dark">Send us a Message</h3>
                <form>
                  <div className="row g-3">
                    <div className="col-md-6 text-dark font-bold">
                      <label className="form-label font-bold">First Name</label>
                      <input type="text" className="form-control bg-light border-0 p-3 rounded-3" placeholder="John" />
                    </div>
                    <div className="col-md-6 text-dark font-bold">
                      <label className="form-label font-bold">Last Name</label>
                      <input type="text" className="form-control bg-light border-0 p-3 rounded-3" placeholder="Doe" />
                    </div>
                    <div className="col-12 text-dark font-bold">
                      <label className="form-label font-bold">Email Address</label>
                      <input type="email" className="form-control bg-light border-0 p-3 rounded-3" placeholder="john@example.com" />
                    </div>
                    <div className="col-12 text-dark font-bold">
                      <label className="form-label font-bold">Subject</label>
                      <select className="form-select bg-light border-0 p-3 rounded-3">
                        <option>General Inquiry</option>
                        <option>Technical Support</option>
                        <option>API Partnership</option>
                        <option>Feedback</option>
                      </select>
                    </div>
                    <div className="col-12 text-dark font-bold">
                      <label className="form-label font-bold">Message</label>
                      <textarea className="form-control bg-light border-0 p-3 rounded-3" rows="4" placeholder="How can we help you?"></textarea>
                    </div>
                    <div className="col-12 mt-4">
                      <button type="submit" className="btn btn-primary w-100 p-3 fw-bold rounded-3 shadow-sm">Send Message</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
