import { Component, Input, type OnChanges, type OnDestroy } from '@angular/core';
import { createMachineSignal } from '@monok-ui/adapters/angular';
import { Button } from '@monok-ui/sculpted-solid/angular';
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

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button],
  template: `
    <div style="display: flex; align-items: center; gap: 12px">
      <mk-solid-button variant="surface" aria-label="Remove one" (click)="stepper.send({ type: 'REMOVE' })">−</mk-solid-button>
      <output aria-live="polite">{{ stepper.snapshot() }} of {{ max }} tickets</output>
      <mk-solid-button variant="surface" aria-label="Add one" (click)="stepper.send({ type: 'ADD' })">+</mk-solid-button>
    </div>
  `,
})
export class ExampleComponent implements OnChanges, OnDestroy {
  @Input() max = 5;
  readonly stepper = createMachineSignal(createStepper({ max: this.max }));

  ngOnChanges(): void {
    this.stepper.patchProps({ max: this.max });
  }

  ngOnDestroy(): void {
    this.stepper.destroy();
  }
}
