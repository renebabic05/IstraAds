<script setup>
import { computed, inject, nextTick, ref } from 'vue'
import { privacyPath } from '../i18n/index.js'
import { SERVICE_ICONS } from '../data/icons.js'

const { lang, t } = inject('content')
const f = t.form

const UNSURE = 'Nisam siguran – predložite mi'
// Vrijednosti (hrvatske) moraju odgovarati popisu SERVICE_OPTIONS u api/contact.js.
// Prikazani nazivi dolaze iz src/i18n po istom redoslijedu.
const SERVICES = [
  'Izrada web stranice',
  'SEO optimizacija',
  'GEO optimizacija',
  'Google oglasi',
  'Facebook i Instagram oglasi',
  'Vođenje društvenih mreža',
  'Video i foto sadržaj',
  'AI chatbot',
  'Aplikacija / online rezervacije',
  'Google Business profil',
  UNSURE
]
const options = SERVICES.map((value, i) => [value, SERVICE_ICONS[i], f.services[i]])

const selected = ref([])
const message = ref('')
const submitting = ref(false)
const sent = ref(false)
const errorMessage = ref('')
const serviceError = ref(false)
const successTitle = ref(null)

const count = computed(() => selected.value.filter((s) => s !== UNSURE).length)

// "Nisam siguran" isključuje ostale odabire i obrnuto.
function toggled(name, event) {
  serviceError.value = false
  if (!event.target.checked) return
  selected.value = name === UNSURE ? [UNSURE] : selected.value.filter((s) => s !== UNSURE)
}

async function submitForm(event) {
  const form = event.currentTarget
  errorMessage.value = ''
  if (!selected.value.length) {
    serviceError.value = true
    form.querySelector('input[name="services"]').focus()
    return
  }
  if (!form.reportValidity()) return

  const data = { ...Object.fromEntries(new FormData(form).entries()), services: [...selected.value], lang }
  submitting.value = true
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    if (!response.ok) {
      errorMessage.value = f.errors[response.status] || f.errors.other
      return
    }
    form.reset()
    selected.value = []
    message.value = ''
    sent.value = true
    await nextTick()
    successTitle.value?.focus()
  } catch {
    errorMessage.value = f.errors.other
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="lf" id="kontakt">
    <div class="lf-card">
      <div class="lf-head">
        <div>
          <span class="lf-badge"><i aria-hidden="true"></i> {{ f.badge }}</span>
          <h2>{{ f.title }}</h2>
          <p>{{ f.intro }}</p>
        </div>
      </div>

      <div v-show="sent" class="lf-success" role="status">
        <div class="lf-success-icon" aria-hidden="true">✓</div>
        <h3 ref="successTitle" tabindex="-1">{{ f.successTitle }}</h3>
        <p>{{ f.successText }}</p>
        <button type="button" class="lf-again" @click="sent = false">{{ f.again }}</button>
      </div>

      <form v-show="!sent" id="lead-form" class="lf-body" novalidate @submit.prevent="submitForm">
        <fieldset class="lf-step" :class="{ 'has-error': serviceError }" :aria-describedby="serviceError ? 'lf-service-error' : undefined">
          <legend><span class="lf-num" aria-hidden="true">1</span> {{ f.step1 }} <em>*</em></legend>
          <div class="lf-hint">
            <span>{{ f.hint }}</span>
            <span class="lf-count" aria-live="polite">{{ count ? `${f.selected}: ${count}` : '' }}</span>
          </div>
          <div class="lf-options">
            <label v-for="[value, icon, label] in options" :key="value" class="lf-option">
              <input v-model="selected" type="checkbox" name="services" :value="value" @change="toggled(value, $event)">
              <span class="lf-tile">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="icon" /></svg>
                <span class="lf-name">{{ label }}</span>
                <span class="lf-check" aria-hidden="true">✓</span>
              </span>
            </label>
          </div>
          <p v-show="serviceError" id="lf-service-error" class="lf-error" role="alert">{{ f.serviceError }}</p>
        </fieldset>

        <fieldset class="lf-step">
          <legend><span class="lf-num" aria-hidden="true">2</span> {{ f.step2 }}</legend>
          <div class="lf-fields">
            <div class="lf-field"><label for="name">{{ f.name }} <em>*</em></label><input id="name" name="name" type="text" autocomplete="name" :placeholder="f.namePh" required maxlength="100"></div>
            <div class="lf-field"><label for="email">{{ f.email }} <em>*</em></label><input id="email" name="email" type="email" autocomplete="email" :placeholder="f.emailPh" required maxlength="160"></div>
            <div class="lf-field lf-full"><label for="phone">{{ f.phone }} <small>{{ f.optional }}</small></label><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="+385 ..." maxlength="40"></div>
          </div>
        </fieldset>

        <fieldset class="lf-step">
          <legend><span class="lf-num" aria-hidden="true">3</span> {{ f.step3 }}</legend>
          <div class="lf-field">
            <label for="message">{{ f.message }} <small>{{ f.optional }}</small></label>
            <textarea id="message" v-model="message" name="message" rows="4" maxlength="1500" :placeholder="f.messagePh"></textarea>
            <span class="lf-chars" aria-hidden="true">{{ message.length }} / 1500</span>
          </div>
        </fieldset>

        <div class="trap" aria-hidden="true"><label for="website">{{ f.trap }}</label><input id="website" name="website" type="text" tabindex="-1" autocomplete="off"></div>

        <p v-show="errorMessage" class="lf-error lf-send-error" role="alert">{{ errorMessage }}</p>
        <button class="lf-submit" type="submit" :disabled="submitting">
          <span v-show="submitting" class="lf-spinner" aria-hidden="true"></span>
          <span>{{ submitting ? f.sending : f.submit }}</span>
          <span v-show="!submitting" aria-hidden="true">→</span>
        </button>
        <p class="lf-fine">{{ f.fine + (f.fine.endsWith('’') ? '' : ' ') }}<a :href="privacyPath(lang)">{{ f.fineLink }}</a>.</p>
      </form>
    </div>
  </div>
</template>
