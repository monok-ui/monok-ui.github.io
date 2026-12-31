<script setup lang="ts">
import { MonokI18nProvider } from '@monok-ui/vue';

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
</script>

<template>
  <MonokI18nProvider locale="de" :messages="german">
    <slot />
  </MonokI18nProvider>
</template>
