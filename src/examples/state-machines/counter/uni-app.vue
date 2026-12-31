<template>
  <view style="display: flex; align-items: center; gap: 12px">
    <mk-button variant="surface" aria-label="Remove one" @press="machine.send({ type: 'REMOVE' })">−</mk-button>
    <text aria-live="polite">{{ count }} of {{ max }} tickets</text>
    <mk-button variant="surface" aria-label="Add one" @press="machine.send({ type: 'ADD' })">+</mk-button>
  </view>
</template>

<script setup lang="ts">
import { onUnmounted, shallowRef, watch } from 'vue';
import { createStoreMachine } from '@monok-ui/core/kernel';

interface StepperProps {
  max: number;
  onChange?: (count: number) => void;
}

type StepperEvent = { type: 'ADD' } | { type: 'REMOVE' };

function createStepper(initialProps: StepperProps) {
  return createStoreMachine<number, StepperEvent, StepperProps>({
    initialState: 1,
    initialProps,
    reduce(count, event, props, effects) {
      const next = event.type === 'ADD' ? Math.min(count + 1, props.max) : Math.max(count - 1, 0);
      if (next !== count) effects.defer(() => props.onChange?.(next));
      return next;
    },
  });
}

const props = withDefaults(defineProps<{ max?: number }>(), { max: 5 });
const emit = defineEmits<{ (e: 'change', count: number): void }>();

const getProps = () => ({ max: props.max, onChange: (count: number) => emit('change', count) });
const machine = createStepper(getProps());
const count = shallowRef(machine.getSnapshot());
machine.subscribe((next) => {
  count.value = next;
});
watch(getProps, (next) => machine.replaceProps(next));
onUnmounted(() => machine.destroy());
</script>
