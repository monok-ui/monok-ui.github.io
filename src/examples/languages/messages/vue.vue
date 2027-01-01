<script setup lang="ts">
import { Combobox, Select, Theme } from '@monok-ui/sculpted-solid/vue';

const german = {
  close: 'Schließen',
  clear: 'Löschen',
  dismiss: 'Ausblenden',
  notifications: 'Mitteilungen',
  selectPlaceholder: 'Bitte wählen',
  comboboxPlaceholder: 'Suchen',
  showOptions: 'Optionen anzeigen',
  noResults: 'Keine Treffer',
};
const cities = [
  { value: 'berlin', label: 'Berlin' },
  { value: 'wien', label: 'Wien' },
];
</script>

<template>
  <Theme :messages="german">
    <div style="display: grid; gap: 16px; width: min(100%, 320px)">
      <Select label="Stadt" :items="cities" />
      <Combobox label="Reiseziel" :items="cities" />
    </div>
  </Theme>
</template>
