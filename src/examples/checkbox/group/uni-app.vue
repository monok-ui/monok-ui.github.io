<template>
  <view style="display: grid; gap: 16px">
    <mk-checkbox
      label="All files"
      :model-value="all ? true : chosen.length > 0 ? 'indeterminate' : false"
      @change="chosen = all ? [] : files"
    />
    <view style="display: grid; gap: 16px; padding-inline-start: 30px">
      <block v-for="file in files" :key="file">
        <mk-checkbox :label="file" :model-value="chosen.includes(file)" @change="toggle(file)" />
      </block>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';

const files = ['Contract.pdf', 'Budget.xlsx', 'Notes.md'];
const chosen = ref(['Budget.xlsx']);
const all = computed(() => chosen.value.length === files.length);
const toggle = (file: string) => {
  chosen.value = chosen.value.includes(file)
    ? chosen.value.filter((name) => name !== file)
    : [...chosen.value, file];
};
</script>
