<script setup lang="ts">
import { ref } from 'vue';
import { Button, Chip } from '@monok-ui/sculpted-solid/vue';

const initialTopics = ['Design', 'Motion', 'Layout'];
const selected = ref<Record<string, boolean>>({ Design: true });
const topics = ref(initialTopics);
const remove = (topic: string) => {
  topics.value = topics.value.filter((item) => item !== topic);
};
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center">
    <Chip>Read-only</Chip>
    <Chip
      v-for="topic in topics"
      :key="topic"
      :selected="Boolean(selected[topic])"
      :on-selected-change="(next) => (selected[topic] = next)"
      :on-remove="() => remove(topic)"
    >
      {{ topic }}
    </Chip>
    <Button v-if="topics.length < initialTopics.length" variant="ghost" @click="topics = initialTopics">
      Reset
    </Button>
  </div>
</template>
