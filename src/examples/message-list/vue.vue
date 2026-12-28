<script setup lang="ts">
import { MkMessage, MkMessageList } from '@monok-ui/vue';
</script>

<template>
  <MkMessageList aria-label="Project chat">
    <MkMessage from="other" author="Ada">Did the notes from Tuesday come through?</MkMessage>
    <MkMessage from="other" author="Ada" time="09:40">I added the revised schedule.</MkMessage>
    <MkMessage from="me" time="09:41" status="Read">Yes, reading them now.</MkMessage>
  </MkMessageList>
</template>
