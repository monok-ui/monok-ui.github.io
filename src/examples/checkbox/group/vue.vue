<script setup lang="ts">
import { computed, ref } from 'vue';
import { Checkbox } from '@monok-ui/sculpted-solid/vue';

const files = ['Contract.pdf', 'Budget.xlsx', 'Notes.md'];
const chosen = ref(['Budget.xlsx']);
const all = computed(() => {
  if (chosen.value.length === files.length) return true;
  return chosen.value.length > 0 ? 'indeterminate' : false;
});
const toggleAll = () => {
  chosen.value = all.value === true ? [] : [...files];
};
const toggle = (file: string, checked: boolean) => {
  chosen.value = checked ? [...chosen.value, file] : chosen.value.filter((name) => name !== file);
};
</script>

<template>
  <fieldset style="display: grid; gap: 16px; border: 0; margin: 0; padding: 0">
    <Checkbox label="All files" :model-value="all" @change="toggleAll" />
    <div style="display: grid; gap: 16px; padding-inline-start: 30px">
      <Checkbox
        v-for="file in files"
        :key="file"
        :label="file"
        :model-value="chosen.includes(file)"
        @change="toggle(file, $event)"
      />
    </div>
  </fieldset>
</template>
