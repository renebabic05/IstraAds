<script setup>
import { inject } from 'vue'
import FaqList from './FaqList.vue'
import { placePath } from '../../i18n/index.js'

const { lang, t, locations, croatia } = inject('content')
</script>

<template>
  <section class="local" id="marketing-istra" aria-labelledby="istra-naslov">
    <div class="container">
      <div class="prose">
        <h2 id="istra-naslov">{{ t.local.title }}</h2>
        <p>{{ t.local.text }}</p>
        <h2>{{ t.local.citiesTitle }}</h2>
        <ul class="area-list">
          <li v-for="place in locations" :key="place.slug"><a :href="placePath(lang, place.slug)">{{ t.page.heading(place.name) }}</a></li>
        </ul>
        <p>{{ t.local.outside }} <a :href="placePath(lang, croatia.slug)">{{ t.local.outsideLink }}</a>.</p>
        <FaqList />
      </div>
    </div>
  </section>
</template>
