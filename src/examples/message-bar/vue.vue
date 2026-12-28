<script setup lang="ts">
import { MkMessageBar } from '@monok-ui/vue';

const send = (text: string) => console.log(text);
</script>

<template>
  <MkMessageBar placeholder="Write a message" @send="send" />
</template>
