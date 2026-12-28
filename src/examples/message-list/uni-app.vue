<template>
  <mk-message-list :aria-label="label">
    <mk-message from="other" author="Ada" :group-last="false">Did the notes from Tuesday come through?</mk-message>
    <mk-message from="other" author="Ada" :group-first="false" time="09:40">I added the revised schedule.</mk-message>
    <mk-message from="me" time="09:41" status="Read">Yes, reading them now.</mk-message>
  </mk-message-list>
</template>

<script setup lang="ts">
const label = 'Project chat';
</script>
