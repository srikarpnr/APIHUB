import React from "react";

function About() {
  return (
    <div className="container py-5 my-5">
      <div className="row align-items-center mb-5">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h1 className="display-3 fw-bold mb-4">About <span className="text-primary">API HUB</span></h1>
          <p className="lead text-muted mb-4">
            API HUB is your premier destination for exploring and integrating powerful web APIs.
            Our platform simplifies the process of discovering data-driven solutions for developers,
            students, and tech enthusiasts.
          </p>
          <div className="d-flex gap-3">
            <div className="text-center">
              <h3 className="fw-bold mb-0">10k+</h3>
              <p className="small text-muted">Active Users</p>
            </div>
            <div className="vr mx-3"></div>
            <div className="text-center">
              <h3 className="fw-bold mb-0">50+</h3>
              <p className="small text-muted">API Integrations</p>
            </div>
            <div className="vr mx-3"></div>
            <div className="text-center">
              <h3 className="fw-bold mb-0">99.9%</h3>
              <p className="small text-muted">Uptime</p>
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="bg-light p-2 rounded-4 shadow-sm">
            <img
              src="https://static.vecteezy.com/system/resources/previews/022/371/794/non_2x/application-programming-interface-api-software-development-tool-information-technology-modern-technology-internet-and-networking-concept-on-dark-blue-background-vector.jpg"
              className="img-fluid rounded-4"
              alt="Technology Hub"
            />
          </div>
        </div>
      </div>

      <div className="row g-4 mt-5">
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm p-4 text-center">
            <div className="h1 text-primary mb-3">🎯</div>
            <h4 className="fw-bold">Our Mission</h4>
            <p className="text-muted">To democratize access to high-quality data and tools, making it easy for anyone to build intelligent applications.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm p-4 text-center">
            <div className="h1 text-primary mb-3">🚀</div>
            <h4 className="fw-bold">Our Vision</h4>
            <p className="text-muted">Becoming the global standard for API discovery and testing, bridging the gap between data providers and creators.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm p-4 text-center">
            <div className="h1 text-primary mb-3">🛡️</div>
            <h4 className="fw-bold">Security First</h4>
            <p className="text-muted">We prioritize data security and reliability, ensuring that every API featured on our platform meets strict standards.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
