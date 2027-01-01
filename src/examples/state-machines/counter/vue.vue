<script setup lang="ts">
import { createStoreMachine } from '@monok-ui/core/kernel';
import { useMachine } from '@monok-ui/adapters/vue';
import { Button } from '@monok-ui/sculpted-solid/vue';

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

const { max = 5 } = defineProps<{ max?: number }>();
const emit = defineEmits<{ change: [count: number] }>();
const { snapshot: count, send } = useMachine(createStepper, () => ({
  max,
  onChange: (next: number) => emit('change', next),
}));
</script>

<template>
  <div style="display: flex; align-items: center; gap: 12px">
    <Button variant="surface" aria-label="Remove one" @click="send({ type: 'REMOVE' })">−</Button>
    <output aria-live="polite">{{ count }} of {{ max }} tickets</output>
    <Button variant="surface" aria-label="Add one" @click="send({ type: 'ADD' })">+</Button>
  </div>
</template>
