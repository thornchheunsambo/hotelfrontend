<template>
  <footer id="contact" class="site-footer">
    <div class="site-footer__inner">
      <section class="site-footer__brand">
        <BrandLogo />
        <p>Simple room discovery and booking tools for modern hotel teams, and a calm, comfortable stay for every guest.</p>
        <div class="site-footer__socials">
          <a href="#" aria-label="Facebook">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v6h3v-6h2.5l.5-3H14V9.5c0-.3.2-.5.5-.5Z"/></svg>
          </a>
          <a href="#" aria-label="Instagram">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
          </a>
          <a href="#" aria-label="YouTube">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.5 12 5.5 12 5.5s-6 0-7.9.6A3 3 0 0 0 2 8.2 31 31 0 0 0 1.7 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.6 7.9.6 7.9.6s6 0 7.9-.6a3 3 0 0 0 2.1-2.1c.3-1.2.3-3.8.3-3.8s0-2.6-.3-3.8ZM10 15V9l5 3Z"/></svg>
          </a>
          <a href="#" aria-label="Telegram">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.5 4.3 2.9 11.5c-.9.4-.9 1.6 0 1.9l4.7 1.5 1.8 5.4c.2.6 1 .8 1.5.3l2.6-2.4 4.6 3.4c.6.4 1.4.1 1.6-.6l3-14.4c.2-.9-.7-1.6-1.5-1.3ZM9.8 14.3l8-5-6.6 6.1-.3 3Z"/></svg>
          </a>
        </div>
      </section>

      <section>
        <h4>Explore</h4>
        <ul>
          <li><NuxtLink to="/">Home</NuxtLink></li>
          <li><NuxtLink to="/rooms">Rooms</NuxtLink></li>
          <li><NuxtLink to="/about">About Us</NuxtLink></li>
          <li><NuxtLink to="/contact">Contact Us</NuxtLink></li>
        </ul>
      </section>

      <section>
        <h4>Account</h4>
        <ul>
          <li><NuxtLink to="/profile">Profile</NuxtLink></li>
          <li><NuxtLink to="/transactions">Transactions</NuxtLink></li>
          <li><NuxtLink to="/login">Login</NuxtLink></li>
          <li><NuxtLink to="/signup">Sign up</NuxtLink></li>
        </ul>
      </section>

      <section>
        <h4>Contact</h4>
        <ul>
          <li>hotelbooking@gmail.com</li>
          <li>097 382 728 / 088 737 722</li>
          <li>Phnom Penh, Cambodia</li>
          <li>Front desk open 24 hours</li>
        </ul>
      </section>
    </div>

    <div class="site-footer__bottom">
      <div class="site-footer__bottom-inner">
        <span>© 2026 InnSync hotel booking</span>
        <span>Made with care for great stays</span>
      </div>
    </div>
  </footer>
</template>
