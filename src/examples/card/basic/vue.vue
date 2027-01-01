<script setup lang="ts">
import { Badge, Button, Card } from '@monok-ui/sculpted-solid/vue';
</script>

<template>
  <Card title="Team plan" description="Renews on 1 February" :heading-level="2">
    <template #actions><Badge tone="success">Active</Badge></template>
    Eight of ten seats are in use.
    <template #footer><Button variant="surface">Change plan</Button></template>
  </Card>
</template>
