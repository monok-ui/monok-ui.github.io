<template>
  <mk-provider locale="de" :messages="german"><slot /></mk-provider>
</template>

<script setup lang="ts">
const german = {
  close: 'Schließen',
  clear: 'Löschen',
  dismiss: 'Ausblenden',
  selectPlaceholder: 'Bitte wählen',
  comboboxPlaceholder: 'Suchen',
  noResults: 'Keine Treffer',
};
</script>
