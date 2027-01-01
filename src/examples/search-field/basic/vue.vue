<script setup lang="ts">
import { computed, ref } from 'vue';
import { SearchField } from '@monok-ui/sculpted-solid/vue';

const cities = ['Lisbon', 'London', 'Lyon', 'Lima'];
const query = ref('');
const submitted = ref('');
const matches = computed(() =>
  cities.filter((city) => city.toLowerCase().includes(query.value.trim().toLowerCase()))
);
</script>

<template>
  <div style="display: grid; gap: 12px; width: 100%">
    <SearchField
      v-model="query"
      cancelable
      placeholder="Search cities"
      aria-label="Search cities"
      @submit="submitted = $event"
    />
    <p style="margin: 0">
      {{ matches.length }} match(es): {{ matches.join(', ') || 'none' }}
      <template v-if="submitted">(searched "{{ submitted }}")</template>
    </p>
  </div>
</template>
