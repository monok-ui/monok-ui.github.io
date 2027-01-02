import { Carousel } from '@monok-ui/cozy-island/react';

const SLIDES = [
  { title: 'Weekly report', body: 'Traffic is up 12% compared with last week.' },
  { title: 'Team notes', body: 'Three new teammates joined the support group.' },
  { title: 'Upcoming', body: 'Maintenance window starts on Saturday at 02:00.' },
];

export default function Example() {
  return (
    <div style={{ width: '100%', maxWidth: 400 }}>
      <Carousel aria-label="Announcements" loop autoplay={false}>
        {SLIDES.map((slide) => (
          <div key={slide.title} style={{ display: 'grid', alignContent: 'center', gap: 4, minHeight: 170, padding: '20px 64px 60px', textAlign: 'center' }}>
            <strong>{slide.title}</strong>
            <span>{slide.body}</span>
          </div>
        ))}
      </Carousel>
    </div>
  );
}
