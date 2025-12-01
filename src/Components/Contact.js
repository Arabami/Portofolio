import React from 'react';
import './Contact.css';

function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>
      <p>Email: akbar@example.com</p>
      <p>Phone: +62 812 3456 7890</p>
      <div className="social-links">
        <a href="#">GitHub</a>
        <a href="#">LinkedIn</a>
      </div>
    </section>
  );
}

export default Contact;
