import React from 'react';
import portrait from '../../assets/suhaib-khan.webp';

const FACTS = [
  ['Now', 'AI Frontend Developer at Fletchers Solicitors'],
  ['Before', 'Associate Software Developer at Collins Aerospace'],
  ['Studied', 'MSc Advanced Computer Science, University of Liverpool'],
  ['Works with', 'React, TypeScript, Redux Toolkit and Node.js'],
];

const newTab = { target: '_blank', rel: 'noopener noreferrer' };

const AboutUs = () => (
  <main>
    <div className="about-hero">
      <div className="shell about-grid">
        <div className="about-copy">
          <h1 className="page-title">About Us</h1>
          <p className="about-lead">
            FoodApp is built by one person. I'm Suhaib Khan, a Senior Frontend
            Developer with 4+ years of shipping production web apps.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="https://suhaibk9.in/" {...newTab} className="btn-turmeric">
              Visit my website
            </a>
            <div className="flex gap-6">
              <a
                href="https://github.com/suhaibk9"
                {...newTab}
                className="about-link"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/suhaibk9/"
                {...newTab}
                className="about-link"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
        <img
          src={portrait}
          alt="Illustrated portrait of Suhaib Khan"
          className="about-portrait"
        />
      </div>
    </div>

    <div className="page-container about-details">
      <section>
        <h2 className="message-title">About me</h2>
        <dl className="mt-5">
          {FACTS.map(([label, value]) => (
            <div key={label} className="about-fact">
              <dt className="font-bold">{label}</dt>
              <dd className="text-soft">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2 className="message-title">About this app</h2>
        <p className="message-text">
          FoodApp is a demo food ordering app made with React, Redux and Stripe.
          Restaurants and menus come from Swiggy listings in Bangalore.
        </p>
        <p className="message-text">
          Payments run in Stripe test mode, so no real money moves and no food
          turns up.
        </p>
      </section>
    </div>
  </main>
);

export default AboutUs;
