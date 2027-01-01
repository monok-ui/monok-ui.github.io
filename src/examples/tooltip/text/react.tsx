import { Tooltip } from '@monok-ui/sculpted-solid/react';

export default function TooltipText() {
  return (
    <p>
      Deployed{' '}
      <Tooltip content="26 December 2026, 14:05 UTC" side="bottom">
        20 minutes ago
      </Tooltip>{' '}
      by Dana.
    </p>
  );
}
