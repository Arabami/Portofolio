import React from 'react';
import './About.css';
import profile from '../assets/makima.jpg';

function About() {
  return (
    <section id="about" className="about">
      <div className="about-content">
        <img src={profile} alt="Profile" className="profile-img" />
        <div>
          <h2>About Me</h2>
          <p>
            I’m a passionate frontend developer learning React. I create clean,
            responsive, and modern web applications. Always eager to learn new
            technologies and improve my skills.
          </p>
          <a href="#contact" className="btn">Hire Me</a>
        </div>
      </div>
    </section>
  );
}

export default About;
