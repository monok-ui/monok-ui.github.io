<template>
  <view>
    <text>Orders {{ (page - 1) * 20 + 1 }} to {{ Math.min(page * 20, 236) }} of 236</text>
    <mk-pagination v-model:page="page" :total-items="236" :page-size="20" />
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const page = ref(2);
</script>
