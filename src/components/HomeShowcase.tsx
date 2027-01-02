import { useEffect, useRef, useState } from 'react';
import * as island from '@monok-ui/cozy-island/react';
import * as glass from '@monok-ui/liquid-glass/react';
import { PlayerCard } from '@monok-ui/player-card/react';
import * as solid from '@monok-ui/sculpted-solid/react';

const clock = (half: number) => `${Math.floor(half / 2)}:${half % 2 ? '30' : '00'}`;
const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 900));

/** The same small form in every style, each with the parts that style has. */
export function TableForm({ look }: { look: 'glass' | 'solid' | 'island' }) {
  const Form = { glass: GlassForm, solid: SolidForm, island: IslandForm }[look];
  return <Form />;
}

function IslandForm() {
  const [busy, setBusy] = useState(false);

  return (
    <div className="table-form mk-island" data-theme="light">
      <island.Title size="small" color="app-teal">A table for tonight</island.Title>
      <island.Card className="table-card">
        <div className="table-field">
          <span id="island-guests">Guests</span>
          <island.Radio aria-labelledby="island-guests" size="small" defaultValue={2} options={[1, 2, 4].map((value) => ({ value, label: String(value) }))} />
        </div>
        <div className="table-field">
          <span id="island-time">Time</span>
          <island.TimePicker aria-labelledby="island-time" format="HH:mm" minuteStep={30} defaultValue="19:30:00" />
        </div>
        <div className="table-row">
          <span id="island-outside">Sit outside</span>
          <island.Switch aria-labelledby="island-outside" defaultChecked />
        </div>
      </island.Card>
      <div className="table-actions">
        <island.Button type="primary" loading={busy} onClick={() => (setBusy(true), void wait().then(() => setBusy(false)))}>Book it</island.Button>
        <island.Button>Not tonight</island.Button>
      </div>
    </div>
  );
}

function GlassForm() {
  const [guests, setGuests] = useState(2);
  const [time, setTime] = useState(39);
  const [busy, setBusy] = useState(false);

  return (
    <div className="table-form" data-theme="light">
      <glass.Glass variant="regular" className="table-card">
        <h3>A table for tonight</h3>
        <div className="table-row">
          <span>Guests: {guests}</span>
          <glass.Stepper aria-label="Guests" value={guests} onValueChange={setGuests} min={1} max={12} />
        </div>
        <div className="table-row">
          <span>{clock(time)}</span>
          <glass.Slider aria-label="Time" aria-valuetext={clock(time)} min={36} max={44} value={time} onValueChange={setTime} />
        </div>
        <label className="table-row">
          Sit outside <glass.Switch defaultChecked />
        </label>
      </glass.Glass>
      <div className="table-actions">
        <glass.Button variant="filled" loading={busy} onClick={() => (setBusy(true), void wait().then(() => setBusy(false)))}>Book it</glass.Button>
        <glass.Button>Not tonight</glass.Button>
      </div>
    </div>
  );
}

function SolidForm() {
  const { Button, Card, NumberInput, Slider, Switch, Theme } = solid;
  return (
    <Theme mode="light">
      <div className="table-form">
        <Card title="A table for tonight" headingLevel={3}>
          <div className="table-fields">
            <NumberInput label="Guests" defaultValue={2} min={1} max={12} />
            <Slider label="Time" min={36} max={44} defaultValue={39} formatValue={clock} showValue />
            <Switch label="Sit outside" defaultChecked />
          </div>
        </Card>
        <div className="table-actions">
          <Button size="lg" onPress={wait} doneLabel="Booked">Book it</Button>
          <Button size="lg" variant="surface">Not tonight</Button>
        </div>
      </div>
    </Theme>
  );
}

const peaks = {
  ember: [0.37, 0.3, 0.27, 0.24, 0.5, 0.39, 0.35, 0.31, 0.74, 0.58, 0.51, 0.43, 1.0, 0.75, 0.61, 0.45, 0.95, 0.65, 0.52, 0.4, 0.74, 0.58, 0.48, 0.42, 0.97, 0.71, 0.58, 0.46, 0.92, 0.6, 0.44, 0.31, 0.6, 0.38, 0.3, 0.21, 0.4, 0.27, 0.19, 0.06],
  tidal: [0.51, 0.46, 0.4, 0.33, 0.81, 0.64, 0.58, 0.5, 0.95, 0.72, 0.54, 0.41, 0.81, 0.58, 0.44, 0.32, 0.61, 0.5, 0.43, 0.34, 0.8, 0.61, 0.54, 0.46, 0.88, 0.69, 0.56, 0.48, 1.0, 0.76, 0.66, 0.5, 0.97, 0.68, 0.52, 0.38, 0.74, 0.48, 0.31, 0.09],
  jade: [0.31, 0.3, 0.29, 0.27, 0.53, 0.47, 0.44, 0.39, 0.76, 0.65, 0.57, 0.48, 0.89, 0.71, 0.63, 0.53, 0.92, 0.74, 0.66, 0.55, 1.0, 0.76, 0.67, 0.5, 0.93, 0.69, 0.58, 0.45, 0.77, 0.58, 0.47, 0.37, 0.62, 0.48, 0.39, 0.31, 0.51, 0.39, 0.23, 0.07],
};
const tracks = [
  { id: 'ember', title: 'Slow Ember', subtitle: 'Mira Vale', duration: 28 },
  { id: 'tidal', title: 'Tidal Room', subtitle: 'North Pier', duration: 24 },
  { id: 'jade', title: 'Jade Hour', subtitle: 'Low Lantern', duration: 20 },
] as const;

/** PlayerCard with music that really plays. */
export function Player() {
  const audio = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const track = tracks[index]!;

  useEffect(() => {
    if (playing) audio.current?.play().catch(() => setPlaying(false));
    else audio.current?.pause();
  }, [playing, index]);

  const step = (delta: number) => {
    setIndex((index + delta + tracks.length) % tracks.length);
    setPosition(0);
  };

  return (
    <>
      <audio ref={audio} src={`/market/${track.id}.mp3`} preload="none" onTimeUpdate={(event) => setPosition(event.currentTarget.currentTime)} onEnded={() => step(1)} />
      <PlayerCard
        mode="dark"
        tone="amber"
        title={track.title}
        subtitle={track.subtitle}
        cover={<img src={`/market/${track.id}.jpg`} alt="" />}
        playing={playing}
        onPlayingChange={setPlaying}
        position={Math.min(position, track.duration)}
        duration={track.duration}
        onSeek={(seconds) => {
          if (audio.current) audio.current.currentTime = seconds;
          setPosition(seconds);
        }}
        peaks={peaks[track.id]}
        onPrevious={() => step(-1)}
        onNext={() => step(1)}
      />
    </>
  );
}
