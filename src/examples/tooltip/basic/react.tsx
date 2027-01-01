import { useState } from 'react';
import { Button, Tooltip } from '@monok-ui/sculpted-solid/react';

export default function TooltipBasic() {
  const [starred, setStarred] = useState(false);

  return (
    <Tooltip content={starred ? 'Remove from favorites' : 'Add to favorites'}>
      <Button variant="surface" aria-label="Favorite" aria-pressed={starred} onClick={() => setStarred(!starred)}>
        {starred ? '★' : '☆'}
      </Button>
    </Tooltip>
  );
}
