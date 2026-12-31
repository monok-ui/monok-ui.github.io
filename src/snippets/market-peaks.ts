/** Reads the bar heights of an audio file in the browser. */
export async function readPeaks(url: string, bars = 64): Promise<number[]> {
  const context = new OfflineAudioContext(1, 1, 44100);
  const response = await fetch(url);
  const audio = await context.decodeAudioData(await response.arrayBuffer());
  const samples = audio.getChannelData(0);
  const size = Math.floor(samples.length / bars);

  const levels = Array.from({ length: bars }, (_, bar) => {
    let sum = 0;
    for (let i = bar * size; i < (bar + 1) * size; i++) sum += samples[i]! ** 2;
    return Math.sqrt(sum / size);
  });
  const loudest = Math.max(...levels) || 1;
  return levels.map((level) => level / loudest);
}
