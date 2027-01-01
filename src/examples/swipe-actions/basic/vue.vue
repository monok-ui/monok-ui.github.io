<script setup lang="ts">
import { SwipeActions, type VueSwipeAction } from '@monok-ui/sculpted-solid/vue';

const leading: VueSwipeAction[] = [{ id: 'pin', label: 'Pin', onAction: () => console.log('Pinned') }];
const trailing: VueSwipeAction[] = [
  { id: 'archive', label: 'Archive', onAction: () => console.log('Archived') },
  { id: 'delete', label: 'Delete', destructive: true, onAction: () => console.log('Deleted') },
];
</script>

<template>
  <div role="list" aria-label="Messages">
    <div role="listitem">
      <SwipeActions :leading="leading" :trailing="trailing">
        <div style="padding: 14px 16px">Quarterly budget</div>
      </SwipeActions>
    </div>
  </div>
</template>
