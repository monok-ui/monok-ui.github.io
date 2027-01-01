<script setup lang="ts">
import { ref } from 'vue';
import { TrackList } from '@monok-ui/track-list/vue';

const tracks = [
  { id: 'ember', title: 'Slow Ember', artist: 'Mira Vale', duration: 184, cover: '/market/ember.jpg' },
  { id: 'tidal', title: 'Tidal Room', artist: 'North Pier', duration: 142, cover: '/market/tidal.jpg' },
  { id: 'jade', title: 'Jade Hour', artist: 'Low Lantern', duration: 120, cover: '/market/jade.jpg' },
];

const currentId = ref('ember');
const playing = ref(true);

function handlePress(id: string) {
  if (id === currentId.value) {
    playing.value = !playing.value;
  } else {
    currentId.value = id;
    playing.value = true;
  }
}
</script>

<template>
  <TrackList aria-label="Album tracks" :tracks="tracks" :current-id="currentId" :playing="playing" @track-press="handlePress" />
</template>
