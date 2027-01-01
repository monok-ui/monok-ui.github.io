import { useState } from 'react';
import { Button, Tooltip } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const [starred, setStarred] = useState(false);

  return (
    <Tooltip content={starred ? 'Remove from favorites' : 'Add to favorites'}>
      <Button variant="surface" aria-label="Favorite" onPress={() => setStarred(!starred)}>
        {starred ? '★' : '☆'}
      </Button>
    </Tooltip>
  );
}
