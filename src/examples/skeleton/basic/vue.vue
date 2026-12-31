<script setup lang="ts">
import { MkSkeleton } from '@monok-ui/vue';
</script>

<template>
  <div aria-busy="true">
    <MkSkeleton shape="circle" :width="40" :height="40" />
    <MkSkeleton shape="text" :lines="2" />
  </div>
</template>
