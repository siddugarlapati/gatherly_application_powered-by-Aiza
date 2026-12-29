import test from 'node:test';
import assert from 'node:assert/strict';
import { createScreenCapture } from '../client/src/hooks/screenCapture.ts';

function setup() {
  const track = { readyState: 'live', onended: null, stopped: 0,
    stop() { this.stopped++; this.readyState = 'ended'; } };
  const stream = { getTracks: () => [track], getVideoTracks: () => [track] };
  const states = [];
  let requests = 0, errors = 0, resolve, reject;
  const capture = createScreenCapture(() => {
    requests++; return new Promise((ok, fail) => { resolve = ok; reject = fail; });
  }, next => states.push(next), () => errors++);
  return {capture, track, stream, states, resolve: () => resolve(stream), reject: () => reject(new Error()),
    requests: () => requests, errors: () => errors};
}
test('explicit start and browser ending release exactly one capture', async () => {
  const x = setup(); assert.equal(x.requests(), 0);
  const start = x.capture.start(); x.resolve(); await start;
  assert.deepEqual(x.states, [x.stream]); x.track.onended();
  x.capture.stop(); assert.deepEqual(x.states, [x.stream, null]); assert.equal(x.track.stopped, 1);
});
test('concurrent clicks request only one capture', async () => {
  const x = setup(); const p=x.capture.start(); await x.capture.start();
  assert.equal(x.requests(), 1); x.resolve(); await p; await x.capture.start(); assert.equal(x.requests(), 1);
});
test('dispose while permission is pending releases late capture without changing state', async () => {
  const x=setup(); const p=x.capture.start(); x.capture.dispose(); x.resolve(); await p;
  assert.deepEqual(x.states, []); assert.equal(x.track.stopped, 1);
  await x.capture.start(); assert.equal(x.requests(), 1);
});
test('stop while pending cancels result', async () => {
  const x=setup(); const p=x.capture.start(); x.capture.stop(); x.resolve(); await p;
  assert.deepEqual(x.states, []); assert.equal(x.track.stopped, 1);
});
test('denial permits retry and no false sharing signal', async () => {
  const x=setup(); const p=x.capture.start(); x.reject(); await p;
  assert.equal(x.errors(), 1); assert.deepEqual(x.states, []);
  const q=x.capture.start(); x.resolve(); await q; assert.deepEqual(x.states,[x.stream]);
});
test('dispose releases an active capture and signals once', async () => {
  const x=setup(); const p=x.capture.start(); x.resolve(); await p;
  x.capture.dispose(); x.capture.dispose(); assert.deepEqual(x.states,[x.stream,null]);
  assert.equal(x.track.stopped,1);
});
