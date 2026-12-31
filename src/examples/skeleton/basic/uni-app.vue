<template>
  <view style="display: grid; gap: 20px; justify-items: start; width: 280px">
    <view style="width: 100%; min-height: 48px">
      <mk-skeleton :loading="loading" avatar :title="false" :rows="2">
        <view style="display: flex; align-items: center; gap: 12px">
          <mk-avatar name="Ada Lovelace" />
          <text>Ada Lovelace joined the team.</text>
        </view>
      </mk-skeleton>
    </view>
    <mk-button variant="surface" @press="loading = !loading">
      {{ loading ? 'Finish loading' : 'Load again' }}
    </mk-button>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const loading = ref(true);
</script>
