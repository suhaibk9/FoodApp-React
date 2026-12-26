import React from 'react';

const Contact = () => {
  return (
    <main className="page-container">
      <div className="content-card">
      <h1 className="page-title">Contact Us</h1>
      <p className="notice mt-4">
        FoodApp is a demo, so the details on this page are placeholders.
      </p>

      <div className="contact-section">
        <p className="contact-text">
          We'd love to hear from you! Whether you have a question about our menu,
          need assistance with an order, or just want to provide feedback, feel
          free to reach out to us.
        </p>
      </div>

      <div className="contact-section">
        <h2 className="contact-subtitle">Get in Touch</h2>
        <p className="contact-text mb-3">
          You can contact us through any of the following methods:
        </p>
        <ul className="contact-list">
          <li className="contact-list-item">
            <strong>Email:</strong>{' '}
            <a href="mailto:support@foodapp.com" className="contact-link">
              support@foodapp.com
            </a>
          </li>
          <li className="contact-list-item">
            <strong>Phone:</strong>{' '}
            <a href="tel:+1234567890" className="contact-link">
              +1 (234) 567-890
            </a>
          </li>
          <li className="contact-list-item">
            <strong>Address:</strong> 123 Food Street, Culinary City, FL 56789
          </li>
        </ul>
      </div>

      <div className="contact-section">
        <h2 className="contact-subtitle">Business Hours</h2>
        <p className="contact-text">
          We are open from Monday to Saturday, 9 AM to 9 PM. We are closed on
          Sundays.
        </p>
      </div>

      <div className="contact-section">
        <h2 className="contact-subtitle">Follow Us</h2>
        <p className="contact-text mb-3">
          Stay connected with us through our social media channels:
        </p>
        <ul className="contact-list">
          <li className="contact-list-item">
            <a href="https://facebook.com/foodapp" className="contact-link">
              Facebook
            </a>
          </li>
          <li className="contact-list-item">
            <a href="https://twitter.com/foodapp" className="contact-link">
              Twitter
            </a>
          </li>
          <li className="contact-list-item">
            <a href="https://instagram.com/foodapp" className="contact-link">
              Instagram
            </a>
          </li>
        </ul>
      </div>

      <div className="contact-section">
        <p className="contact-text">We look forward to hearing from you!</p>
        <p className="contact-text mt-3">
          <strong>The FoodApp Team</strong>
        </p>
      </div>
      </div>
    </main>
  );
};

export default Contact;
