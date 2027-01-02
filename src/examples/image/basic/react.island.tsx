import { Image } from '@monok-ui/cozy-island/react';

const PHOTO =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><rect width="320" height="200" fill="#b7e4d8"/><circle cx="240" cy="55" r="26" fill="#ffd166"/><path d="M0 160 90 90l60 50 50-36 120 70v26H0z" fill="#5fae7b"/></svg>'
  );

export default function Example() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <Image src={PHOTO} alt="Green hills under a yellow sun" width={200} variant="stamp" stampYear="2026" />
      <Image src={PHOTO} alt="Landscape thumbnail" width={110} height={80} variant="bordered" preview={false} />
    </div>
  );
}
