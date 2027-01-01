<script setup lang="ts">
import { ref } from 'vue';
import { Button, Card, Checkbox, Input, Select, Switch, Theme } from '@monok-ui/sculpted-solid/vue';

const presets = [
  { value: 'crisp', label: 'Crisp' },
  { value: 'matte', label: 'Matte' },
  { value: 'warm', label: 'Warm' },
];
const preset = ref('warm');
const dark = ref(false);
</script>

<template>
  <Theme :preset="preset" :mode="dark ? 'dark' : 'light'">
    <Card title="Reserve a table" :heading-level="2" style="width: min(100%, 340px)">
      <div style="display: grid; gap: 18px">
        <Select v-model="preset" label="Preset" :items="presets" />
        <Switch v-model="dark" label="Dark" />
        <Input label="Table for" default-value="Sam" />
        <Checkbox label="Window seat" default-checked />
        <Button>Reserve</Button>
      </div>
    </Card>
  </Theme>
</template>
