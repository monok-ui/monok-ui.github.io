<template>
  <mk-message-bar placeholder="Write a message" @send="send" />
</template>

<script setup lang="ts">
const send = (text: string) => console.log(text);
</script>
