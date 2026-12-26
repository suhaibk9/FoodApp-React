import React from 'react';
import useFetch from '../utils/useFetch';

const PROFILE_URL = 'https://api.github.com/users/suhaibk9';
const parseProfile = (profile) => profile;

const AboutUs = () => {
  const { data: profile } = useFetch(PROFILE_URL, parseProfile);
  const facts = profile
    ? [
        ['Location', profile.location],
        ['Company', profile.company],
        ['Public repositories', profile.public_repos],
      ].filter(([, value]) => value)
    : [];

  return (
    <main className="page-container">
      <div className="content-card">
        <h1 className="page-title">About Us</h1>
        <p className="message-text">
          FoodApp is a demo food ordering app built by Suhaib Khan with React,
          Redux and Stripe. Restaurants and menus come from Swiggy listings in
          Bangalore, and payments run in Stripe test mode.
        </p>

        {/* The page is complete without this card, so a GitHub error hides it. */}
        {profile && (
          <div className="mt-6 flex flex-col gap-5 border-t border-stone-200 pt-6 sm:flex-row">
            <img
              src={profile.avatar_url}
              alt=""
              className="h-24 w-24 rounded-full"
            />
            <div>
              <h2 className="text-xl font-bold">{profile.name}</h2>
              {profile.bio && <p className="message-text">{profile.bio}</p>}
              <dl className="mt-3 space-y-1">
                {facts.map(([label, value]) => (
                  <div key={label} className="flex gap-2">
                    <dt className="font-semibold">{label}:</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="https://github.com/suhaibk9"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/suhaibk9/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </main>
  );
};

export default AboutUs;
