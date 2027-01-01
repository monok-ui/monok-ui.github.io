import { Avatar, HoverCard } from '@monok-ui/sculpted-solid/react';

export default function HoverCardBasic() {
  return (
    <p>
      Reviewed by{' '}
      <HoverCard trigger={<a href="/market/avatar/">Ada Lovelace</a>}>
        <div style={{ display: 'flex', gap: 12 }}>
          <Avatar name="Ada Lovelace" />
          <div>
            <strong>Ada Lovelace</strong>
            <div>Mathematician, London. Wrote 38 reviews this year.</div>
          </div>
        </div>
      </HoverCard>
    </p>
  );
}
