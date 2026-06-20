import React from "react";
function Home() {
  return (
    <div >
      <h1>Welcome to ePharmacy</h1>
      <p>Get all your medications delivered to your doorstep.</p>
       <div className="home-page">
       <header className="hero-section">
      <p>Your health is our priority. Get your medications delivered to your doorstep, quickly         and safely.</p>
            
          </header>
    
          <section className="services">
            <h2>Our Services</h2>
            <div className="service-cards">
              <div className="service-card">
                <h3>Fast & Reliable Delivery</h3>
                <p>We offer fast, reliable, and free home delivery for all your prescription medications.</p>
              </div>
              <div className="service-card">
                <h3>Prescription Medications</h3>
                <p>Get access to a wide range of prescription medications, available with a valid prescription.</p>
              </div>
              <div className="service-card">
                <h3>Over-the-Counter Products</h3>
                <p>Shop from a variety of over-the-counter health products, from pain relief to vitamins and supplements.</p>
              </div>
            </div>
          </section>
    
          <section className="why-choose-us">
            <h2>Why Choose Us?</h2>
            <div className="benefits">
              <ul>
                <li><strong>Trusted by Thousands:</strong> We are a trusted online pharmacy with years of experience serving customers.</li>
                <li><strong>Wide Selection of Products:</strong> From prescription medications to health supplements, we’ve got everything you need.</li>
                <li><strong>24/7 Customer Support:</strong> Our customer support team is always here to help you with your questions and concerns.</li>
                <li><strong>Secure and Private:</strong> Your privacy is our priority. All transactions are secured with top-notch encryption.</li>
              </ul>
            </div>
          </section>
    
          <section className="testimonial">
            <h2>What Our Customers Say</h2>
            <div className="testimonial-card">
              <p>"ePharmacy made it so easy for me to get my medications delivered. The process was smooth, and the delivery was quick!"</p>
              <p>- Jane D.</p>
            </div>
            <div className="testimonial-card">
              <p>"I love how easy it is to shop for over-the-counter medications. The site is easy to navigate, and prices are great!"</p>
              <p>- Mark S.</p>
            </div>
          </section>
    </div>
      
    </div>
    
  );
}
export default Home;


