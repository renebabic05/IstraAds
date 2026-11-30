<script setup>
import { inject } from 'vue'
import SiteHeader from './SiteHeader.vue'
import LeadForm from '../LeadForm.vue'

const { t } = inject('content')
</script>

<template>
  <section class="hero" aria-labelledby="glavni-naslov">
    <div class="container">
      <SiteHeader />
      <div class="lead">
        <div class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span> {{ t.hero.eyebrow }}</div>
        <h1 id="glavni-naslov">{{ t.hero.title }}<br><span>{{ t.hero.line1 }} <br>{{ t.hero.line2 }}</span></h1>
        <p class="hero-sub"><strong>{{ t.hero.subStrong }}</strong>{{ t.hero.sub }} <strong>{{ t.hero.subEnd }}</strong></p>
      </div>
      <LeadForm />
      <a href="#usluge" class="down">{{ t.hero.down }} <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M12 4v16m0 0 6-6m-6 6-6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
    </div>
  </section>
</template>
