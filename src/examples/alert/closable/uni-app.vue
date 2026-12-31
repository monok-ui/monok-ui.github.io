<template>
  <mk-alert v-if="open" title="Import finished" tone="success" dismissible @dismiss="open = false">
    All 248 contacts are in your list.
  </mk-alert>
  <view v-else>
    <mk-button variant="surface" @press="open = true">Show the message again</mk-button>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const open = ref(true);
</script>
