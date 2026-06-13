<template>
  <div class="home-page">
    <AppNavbar />

    <main>
      <header class="page-head">
        <p class="section-kicker">About us</p>
        <h1>Hospitality made simple and personal</h1>
        <p>
          We are a modern hotel built around one idea: a stay should feel effortless,
          from the first click to the final checkout.
        </p>
      </header>

      <section class="about-intro" aria-labelledby="about-heading">
        <div class="about-intro__copy">
          <h2 id="about-heading">A warm welcome, every time you arrive</h2>
          <p>
            From check-in to check-out, our team handles the details so you can focus on
            resting, working, or exploring the city at your own pace. No queues, no
            surprises, no fine print.
          </p>
          <p>
            Every room is prepared with care, every request is met with a smile, and every
            guest is treated like a returning friend. That is the standard we hold
            ourselves to on quiet weekdays and busy holidays alike.
          </p>
        </div>

        <ul class="stats-grid" aria-label="By the numbers">
          <li>
            <strong>10+</strong>
            <span>years welcoming guests</span>
          </li>
          <li>
            <strong>120+</strong>
            <span>rooms and suites</span>
          </li>
          <li>
            <strong>50k+</strong>
            <span>happy stays</span>
          </li>
          <li>
            <strong>4.8</strong>
            <span>average guest rating</span>
          </li>
        </ul>
      </section>

      <section class="values" aria-labelledby="values-heading">
        <div class="home-section-title">
          <div>
            <p class="section-kicker">What we stand for</p>
            <h2 id="values-heading">The values behind every stay</h2>
          </div>
        </div>

        <div class="values__grid">
          <article class="value-card" v-for="value in values" :key="value.title">
            <span class="value-card__icon" v-html="value.icon"></span>
            <h3>{{ value.title }}</h3>
            <p>{{ value.text }}</p>
          </article>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
const values = [
  {
    title: 'Honest pricing',
    text: 'The price you see is the price you pay. No resort fees, no hidden charges, and no surprises waiting for you at the front desk on the way out.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1v22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>'
  },
  {
    title: 'Genuine care',
    text: 'A real person is always close by. We listen, we remember, and when something is not quite right we fix it quickly and without fuss.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.5-1.5 3-3.3 3-5.5A3.5 3.5 0 0 0 12 6 3.5 3.5 0 0 0 2 8.5c0 2.2 1.5 4 3 5.5l7 7Z"/></svg>'
  },
  {
    title: 'Consistent comfort',
    text: 'Clean rooms, quiet nights, fast Wi-Fi, and a real breakfast. The things that matter, done well, on every single visit.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 12 2 2 4-4"/><path d="M12 3 4 7v5c0 5 3.4 7.6 8 9 4.6-1.4 8-4 8-9V7Z"/></svg>'
  }
]
</script>
