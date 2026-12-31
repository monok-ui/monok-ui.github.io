<template>
  <view style="display: grid; gap: 12px; width: 100%">
    <mk-search-field
      v-model="query"
      cancelable
      placeholder="Search cities"
      aria-label="Search cities"
      @submit="search"
    />
    <text>
      {{ matches.length }} match(es): {{ matches.join(', ') || 'none' }}{{ submitted && ` (searched "${submitted}")` }}
    </text>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';

const cities = ['Lisbon', 'London', 'Lyon', 'Lima'];
const query = ref('');
const submitted = ref('');
const matches = computed(() =>
  cities.filter((city) => city.toLowerCase().includes(query.value.trim().toLowerCase()))
);
const search = (text: string) => {
  submitted.value = text;
};
</script>
