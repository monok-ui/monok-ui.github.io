import { useState } from 'react';
import { Button } from '@monok-ui/cozy-island/react';

/** Shows the cards of one kind. The cards are in the page already, so they are only hidden. */
export function Filter({ groups, total }: { groups: Array<{ id: string; title: string }>; total: number }) {
  const [chosen, setChosen] = useState('');
  const choose = (id: string) => {
    setChosen(id);
    for (const card of document.querySelectorAll<HTMLElement>('.ci-card')) card.hidden = id !== '' && card.dataset.category !== id;
  };
  return (
    <div className="ci-cats" role="group" aria-label="Kinds of components">
      {[{ id: '', title: `All ${total}` }, ...groups].map(({ id, title }) => (
        <Button key={id} type={chosen === id ? 'primary' : 'default'} aria-pressed={chosen === id} onClick={() => choose(id)}>
          {title}
        </Button>
      ))}
    </div>
  );
}
