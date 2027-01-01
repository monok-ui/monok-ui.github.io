<script setup lang="ts">
import { ref, watch } from 'vue';
import { Combobox, type VueComboboxItem } from '@monok-ui/sculpted-solid/vue';

const people = ['Amara Obi', 'Bruno Costa', 'Chen Wei', 'Dana Levi', 'Elif Kaya', 'Farah Aziz'];

/** Stands in for a request to your server. */
async function searchPeople(text: string): Promise<VueComboboxItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 350));
  return people
    .filter((name) => name.toLowerCase().includes(text.toLowerCase()))
    .map((name) => ({ value: name, label: name }));
}

const text = ref('');
const items = ref<VueComboboxItem[]>([]);
const loading = ref(false);

watch(
  text,
  async (query, _previous, onCleanup) => {
    let current = true;
    onCleanup(() => (current = false));
    loading.value = true;
    const found = await searchPeople(query);
    if (!current) return;
    items.value = found;
    loading.value = false;
  },
  { immediate: true }
);
</script>

<template>
  <Combobox
    v-model:input-value="text"
    label="Assignee"
    :items="items"
    :empty-label="loading ? 'Searching' : 'Nobody by that name'"
  />
</template>
