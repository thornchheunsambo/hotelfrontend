<template>
  <div class="home-page">
    <AppNavbar />

    <main>
      <header class="page-head">
        <p class="section-kicker">Contact us</p>
        <h1>We are here to help, anytime</h1>
        <p>
          Have a question about your stay or want to plan ahead? Reach out and our front
          desk team will get back to you as soon as possible.
        </p>
      </header>

      <section class="contact" aria-labelledby="contact-heading">
        <div class="contact__info">
          <h2 id="contact-heading">Talk to the front desk</h2>
          <p>
            Our team is available around the clock. Call us, send an email, or drop by,
            and we would love to help you plan a comfortable stay.
          </p>

          <ul class="contact__list">
            <li>
              <span class="contact__icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              </span>
              <span>
                <span class="contact__label">Address</span>
                <span class="contact__value">Phnom Penh, Cambodia</span>
              </span>
            </li>
            <li>
              <span class="contact__icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 1.9.6 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.8.6a2 2 0 0 1 1.7 2Z"/></svg>
              </span>
              <span>
                <span class="contact__label">Phone</span>
                <span class="contact__value">097 382 728 / 088 737 722</span>
              </span>
            </li>
            <li>
              <span class="contact__icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>
              </span>
              <span>
                <span class="contact__label">Email</span>
                <span class="contact__value">hotelbooking@gmail.com</span>
              </span>
            </li>
            <li>
              <span class="contact__icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
              </span>
              <span>
                <span class="contact__label">Front desk</span>
                <span class="contact__value">Open 24 hours, every day</span>
              </span>
            </li>
          </ul>
        </div>

        <form class="contact-form" @submit.prevent="submitted = true">
          <h3>Send us a message</h3>
          <p>We usually reply within a few hours.</p>

          <div class="field-grid">
            <div class="field">
              <label for="c-name">Name</label>
              <input id="c-name" type="text" placeholder="Your name" autocomplete="name" />
            </div>
            <div class="field">
              <label for="c-email">Email</label>
              <input id="c-email" type="email" placeholder="you@email.com" autocomplete="email" />
            </div>
          </div>

          <div class="field">
            <label for="c-subject">Subject</label>
            <input id="c-subject" type="text" placeholder="How can we help?" />
          </div>

          <div class="field field--full">
            <label for="c-message">Message</label>
            <textarea id="c-message" placeholder="Tell us about your stay or question..."></textarea>
          </div>

          <button class="btn btn--primary btn--block" type="submit">
            {{ submitted ? 'Thank you, we’ll be in touch!' : 'Send message' }}
          </button>
        </form>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
const submitted = ref(false)
</script>
