<template>
  <mk-card title="Team plan" description="Renews on 1 February">
    <template #extra><mk-badge tone="success">Active</mk-badge></template>
    Eight of ten seats are in use.
    <template #footer><mk-button variant="surface" @press="change">Change plan</mk-button></template>
  </mk-card>
</template>

<script setup lang="ts">
const change = () => console.log('Change plan');
</script>
