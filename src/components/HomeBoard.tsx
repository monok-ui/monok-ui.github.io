import { useState } from 'react';
import {
  Button,
  Checkbox,
  Combobox,
  Dialog,
  DropdownMenu,
  Input,
  Popover,
  Select,
  Switch,
  Tabs,
  Toaster,
  Tooltip,
  toast,
} from '@monok-ui/react';
import { SiteChrome } from '../runtime/stage';

type Day = 'today' | 'tomorrow';

interface Booking {
  id: number;
  day: Day;
  time: string;
  title: string;
  room: string;
}

const rooms = [
  { value: 'library', label: 'Library', description: 'Seats 4, quiet' },
  { value: 'studio', label: 'Studio', description: 'Seats 8, screen and camera' },
  { value: 'terrace', label: 'Terrace', description: 'Seats 12, outdoors' },
];

const hour = (value: number) => `${String(value).padStart(2, '0')}:00`;
const hours = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, index) => {
    const label = hour(from + index);
    return { value: label, label };
  });

const initial: Booking[] = [
  { id: 1, day: 'today', time: '10:00', title: 'Design review', room: 'Studio' },
  { id: 2, day: 'today', time: '14:00', title: 'Interview with Noor', room: 'Library' },
  { id: 3, day: 'tomorrow', time: '09:00', title: 'Planning', room: 'Terrace' },
];

let nextId = 4;

/** A room booking board built with the components. */
export default function HomeBoard() {
  const [bookings, setBookings] = useState(initial);
  const [day, setDay] = useState<Day>('today');
  const [title, setTitle] = useState('');
  const [room, setRoom] = useState('studio');
  const [time, setTime] = useState('11:00');
  const [error, setError] = useState('');
  const [taking, setTaking] = useState(true);
  const [opens, setOpens] = useState('08:00');
  const [closes, setCloses] = useState('18:00');

  const times = hours(Number.parseInt(opens), Number.parseInt(closes) - 1);
  const remove = (id: number) => setBookings((all) => all.filter((booking) => booking.id !== id));

  async function book() {
    if (!title.trim()) {
      setError('Enter what the meeting is about');
      return;
    }
    if (!time) return;
    await new Promise((resolve) => setTimeout(resolve, 600));
    const id = nextId++;
    const label = rooms.find((option) => option.value === room)!.label;
    setBookings((all) => [...all, { id, day, time, title: title.trim(), room: label }]);
    setTitle('');
    toast.success(`${label} booked for ${time}`, { action: { label: 'Undo', onClick: () => remove(id) } });
  }

  const list = (which: Day) => {
    const items = bookings
      .filter((booking) => booking.day === which)
      .sort((a, b) => a.time.localeCompare(b.time));
    const other: Day = which === 'today' ? 'tomorrow' : 'today';
    return (
      <ul className="bookings">
        {items.length === 0 ? <li className="nothing">No bookings {which}.</li> : null}
        {items.map((booking) => (
          <li key={booking.id}>
            <time>{booking.time}</time>
            <span>
              {booking.title}
              <small>{booking.room}</small>
            </span>
            <DropdownMenu
              align="end"
              trigger={
                <Button variant="ghost" size="sm" aria-label={`Change ${booking.title}`}>
                  Change
                </Button>
              }
              items={[
                {
                  id: 'move',
                  label: `Move to ${other}`,
                  onSelect: () =>
                    setBookings((all) =>
                      all.map((entry) => (entry.id === booking.id ? { ...entry, day: other } : entry))
                    ),
                },
                { type: 'separator' },
                { id: 'cancel', label: 'Cancel booking', destructive: true, onSelect: () => remove(booking.id) },
              ]}
            />
          </li>
        ))}
      </ul>
    );
  };

  return (
    <SiteChrome>
      <div className="board">
      <section className="block block-tall" aria-labelledby="book-title">
        <h2 id="book-title">Book a room</h2>
        <div className="booking-form">
          <Input
            label="What for"
            placeholder="Weekly sync"
            value={title}
            error={error}
            disabled={!taking}
            onValueChange={(text) => {
              setTitle(text);
              setError('');
            }}
          />
          <Select label="Room" items={rooms} value={room} onValueChange={setRoom} disabled={!taking} />
          <div className="pair">
            <Combobox
              label="Starts at"
              items={times}
              value={time}
              onValueChange={setTime}
              emptyLabel={`Open ${opens} to ${closes}`}
              disabled={!taking}
            />
            <Select
              label="Day"
              items={[
                { value: 'today', label: 'Today' },
                { value: 'tomorrow', label: 'Tomorrow' },
              ]}
              value={day}
              onValueChange={(value) => setDay(value as Day)}
              disabled={!taking}
            />
          </div>
          <Checkbox label="Remind everyone" description="An email 10 minutes before" defaultChecked disabled={!taking} />
          <div className="actions">
            <Button size="lg" onPress={book} disabled={!taking}>
              Book room
            </Button>
          </div>
        </div>
      </section>

      <section className="block" aria-labelledby="list-title">
        <h2 id="list-title">Bookings</h2>
        <Tabs
          label="Day"
          value={day}
          onValueChange={(value) => setDay(value as Day)}
          items={[
            { value: 'today', label: 'Today', content: list('today') },
            { value: 'tomorrow', label: 'Tomorrow', content: list('tomorrow') },
          ]}
        />
      </section>

      <section className="block" aria-labelledby="rules-title">
        <h2 id="rules-title">Settings</h2>
        <div className="room-settings">
          <Switch
            label="Take bookings"
            description="Turn off to lock the form"
            checked={taking}
            onCheckedChange={setTaking}
          />
          <div className="row">
            <Popover trigger={<Button variant="surface">Opening hours</Button>} aria-label="Opening hours">
              <div style={{ display: 'grid', gap: 14 }}>
                <Select label="Opens" items={hours(6, 11)} value={opens} onValueChange={setOpens} />
                <Select label="Closes" items={hours(14, 22)} value={closes} onValueChange={setCloses} />
              </div>
            </Popover>
            <Dialog
              title={`Clear ${day}?`}
              description="This cancels every booking on that day."
              trigger={<Button variant="surface">Clear day</Button>}
              footer={({ close }) => (
                <>
                  <Button variant="ghost" onClick={close}>
                    Keep them
                  </Button>
                  <Button
                    variant="ink"
                    onClick={() => {
                      setBookings((all) => all.filter((booking) => booking.day !== day));
                      close();
                    }}
                  >
                    Clear {day}
                  </Button>
                </>
              )}
            />
            <Tooltip content="Puts the sample bookings back">
              <Button variant="ghost" onClick={() => setBookings(initial)}>
                Reset
              </Button>
            </Tooltip>
          </div>
        </div>
      </section>
      <Toaster />
    </div>
    </SiteChrome>
  );
}
