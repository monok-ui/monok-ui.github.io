<script setup lang="ts">
import { ref } from 'vue';
import { MkButton, MkChip } from '@monok-ui/vue';

const initialTopics = ['Design', 'Motion', 'Layout'];
const selected = ref<Record<string, boolean>>({ Design: true });
const topics = ref(initialTopics);
const remove = (topic: string) => {
  topics.value = topics.value.filter((item) => item !== topic);
};
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center">
    <MkChip>Read-only</MkChip>
    <MkChip
      v-for="topic in topics"
      :key="topic"
      :selected="Boolean(selected[topic])"
      :on-selected-change="(next) => (selected[topic] = next)"
      :on-remove="() => remove(topic)"
    >
      {{ topic }}
    </MkChip>
    <MkButton v-if="topics.length < initialTopics.length" variant="ghost" @click="topics = initialTopics">
      Reset
    </MkButton>
  </div>
</template>
