<template>
  <view style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px">
    <mk-chip label="Read-only" />
    <block v-for="topic in topics" :key="topic">
      <mk-chip
        v-model:selected="selected[topic]"
        :label="topic"
        interactive
        :on-remove="() => remove(topic)"
      />
    </block>
    <mk-button v-if="topics.length < initialTopics.length" variant="ghost" @press="topics = initialTopics">
      Reset
    </mk-button>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const initialTopics = ['Design', 'Motion', 'Layout'];
const topics = ref(initialTopics);
const selected = ref<Record<string, boolean>>({ Design: true });
const remove = (topic: string) => {
  topics.value = topics.value.filter((item) => item !== topic);
};
</script>
