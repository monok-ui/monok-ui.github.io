<template>
  <mk-list aria-label="Messages">
    <mk-swipe-actions :leading="leading" :trailing="trailing">
      <mk-list-item title="Quarterly budget" description="Dana sent a file" />
    </mk-swipe-actions>
  </mk-list>
</template>

<script setup lang="ts">
const leading = [{ id: 'pin', label: 'Pin', onAction: () => console.log('Pinned') }];
const trailing = [
  { id: 'archive', label: 'Archive', onAction: () => console.log('Archived') },
  { id: 'delete', label: 'Delete', destructive: true, onAction: () => console.log('Deleted') },
];
</script>
