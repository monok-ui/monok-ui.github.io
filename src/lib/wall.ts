/** Brings the wall of controls on the home page to life. `scripts/home-wall.py` draws its pictures. */
import layouts from './wall.json';

const STEPS = 14;

interface Part {
  toggle: boolean;
  outline: [number, number][];
  center: [number, number];
  /** 0 is at rest, 1 is pressed or switched. */
  value: number;
  target: number;
  speed: number;
  step: number;
  release?: ReturnType<typeof setTimeout>;
}

export async function startWall(hero: HTMLElement): Promise<void> {
  const name = matchMedia('(max-width: 860px)').matches ? 'tall' : 'wide';
  const canvas = hero.querySelector('canvas')!;
  const context = canvas.getContext('2d')!;
  const labels = [...hero.querySelectorAll<HTMLElement>('.wall-link')];
  const pause = hero.querySelector<HTMLButtonElement>('.wall-pause')!;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const frames = await Promise.all(
    Array.from({ length: STEPS }, async (_, step) => {
      const image = new Image();
      image.src = `/home/${name}-${String(step).padStart(2, '0')}.webp`;
      await image.decode();
      return image;
    })
  );
  canvas.width = frames[0]!.naturalWidth;
  canvas.height = frames[0]!.naturalHeight;

  const parts = layouts[name].parts.map(([toggle, points]): Part => {
    const flat = points as number[];
    const corners = [0, 2, 4, 6].map((i): [number, number] => [flat[i]!, flat[i + 1]!]);
    const center: [number, number] = [corners.reduce((sum, [x]) => sum + x, 0) / 4, corners.reduce((sum, [, y]) => sum + y, 0) / 4];
    const outline = corners.map(([x, y]): [number, number] => [center[0] + (x - center[0]) * 1.02, center[1] + (y - center[1]) * 1.02]);
    return { toggle: toggle as boolean, outline, center, value: 0, target: 0, speed: 0, step: 0 };
  });

  const draw = (part: Part) => {
    const step = Math.max(0, Math.min(STEPS - 1, Math.round(part.value * (STEPS - 1))));
    if (step === part.step) return;
    part.step = step;
    context.save();
    context.beginPath();
    for (const [x, y] of part.outline) context.lineTo((x / 100) * canvas.width, (y / 100) * canvas.height);
    context.clip();
    context.drawImage(frames[step]!, 0, 0);
    context.restore();
  };

  // One loop for all parts. It stops when nothing moves.
  let last = 0;
  let running = false;
  const tick = (now: number) => {
    const seconds = Math.min((now - last) / 1000, 0.032);
    last = now;
    let moving = false;
    for (const part of parts) {
      if (part.value === part.target && part.speed === 0) continue;
      part.speed += ((part.target - part.value) * 520 - part.speed * 34) * seconds;
      part.value += part.speed * seconds;
      if (calm || (Math.abs(part.target - part.value) < 0.002 && Math.abs(part.speed) < 0.02)) {
        part.value = part.target;
        part.speed = 0;
      } else moving = true;
      draw(part);
    }
    labels.forEach((label, i) => label.style.setProperty('--press', String(parts[i]!.value)));
    running = moving;
    if (moving) requestAnimationFrame(tick);
  };
  const aim = (part: Part, target: number) => {
    part.target = target;
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(tick);
  };

  let over: Part | undefined;
  const play = (part: Part) => {
    if (part.toggle) return aim(part, part.target ? 0 : 1);
    aim(part, 1);
    clearTimeout(part.release);
    part.release = setTimeout(() => part !== over && aim(part, 0), 170);
  };
  const leave = () => {
    if (over && !over.toggle) aim(over, 0);
    over = undefined;
  };

  const partAt = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 100;
    const y = ((event.clientY - box.top) / box.height) * 100;
    return parts.find(({ outline }) =>
      outline.reduce((inside, [ax, ay], i) => {
        const [bx, by] = outline[(i + 3) % 4]!;
        return ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax ? !inside : inside;
      }, false)
    );
  };
  const distance = (a: Part['center'], b: Part['center']) => Math.hypot((a[0] - b[0]) * (canvas.width / canvas.height), a[1] - b[1]);

  let touched = 0;
  const move = (event: PointerEvent) => {
    touched = performance.now();
    const part = partAt(event);
    if (part === over) return;
    leave();
    over = part;
    if (part) play(part);
  };
  hero.addEventListener('pointermove', (event) => {
    // A fast mouse skips parts, so look at the points in between as well.
    for (const between of event.getCoalescedEvents?.() ?? []) move(between);
    move(event);
  });
  hero.addEventListener('pointerleave', leave);
  hero.addEventListener('pointerdown', (event) => {
    const part = partAt(event);
    move(event);
    if (!part) return;
    if (part.toggle) play(part);
    if (calm) return;
    for (const other of parts.slice(labels.length)) {
      const far = distance(other.center, part.center);
      if (other !== part && far < 60) setTimeout(play, 60 + far * 16, other);
    }
  });
  labels.forEach((label, i) => {
    label.addEventListener('focus', () => aim(parts[i]!, 1));
    label.addEventListener('blur', () => aim(parts[i]!, 0));
  });

  hero.dataset.ready = '';
  if (calm) return;

  // A wave from the title once, then a part moves by itself now and then until someone pauses it.
  const loose = parts.slice(labels.length);
  const middle: Part['center'] = [34, 43];
  for (const part of loose) setTimeout(play, 350 + distance(part.center, middle) * 13, part);
  let visible = true;
  new IntersectionObserver(([entry]) => (visible = entry!.isIntersecting)).observe(hero);
  let paused = false;
  pause.hidden = false;
  pause.addEventListener('click', () => {
    paused = !paused;
    pause.textContent = paused ? 'Resume motion' : 'Pause motion';
  });
  setInterval(() => {
    if (paused || !visible || document.hidden || performance.now() - touched < 1500) return;
    for (let i = 0; i < 2; i++) play(loose[Math.floor(Math.random() * loose.length)]!);
  }, 420);
}
