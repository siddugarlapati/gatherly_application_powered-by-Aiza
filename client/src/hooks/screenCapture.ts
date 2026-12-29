// Own one display-capture lifecycle; no network calls or device access at construction.
export function createScreenCapture(
  request: () => Promise<MediaStream>,
  changed: (stream: MediaStream | null) => void,
  failed: () => void,
) {
  let current: MediaStream | null = null;
  let pending = false;
  let generation = 0;
  let disposed = false;
  function release(stream: MediaStream) {
    for (const track of stream.getTracks()) {
      track.onended = null;
      track.stop();
    }
  }
  function stop() {
    generation++;
    const previous = current;
    current = null;
    if (previous) {
      release(previous);
      changed(null);
    }
  }
  async function start() {
    if (disposed || pending || current) return;
    pending = true;
    const ticket = generation;
    try {
      const incoming = await request();
      if (disposed || ticket !== generation) {
        release(incoming);
        return;
      }
      const video = incoming.getVideoTracks()[0];
      if (!video || video.readyState === 'ended') {
        release(incoming);
        failed();
        return;
      }
      current = incoming;
      video.onended = () => { if (current === incoming) stop(); };
      changed(incoming);
    } catch {
      if (!disposed && ticket === generation) failed();
    } finally {
      pending = false;
    }
  }
  function dispose() { disposed = true; stop(); }
  return { start, stop, dispose };
}
