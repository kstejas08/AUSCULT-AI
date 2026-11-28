// Standard ZIP with stored (uncompressed) entries. All entry names are fixed ASCII.
import { encodeWav } from './audio-v2.js';

function checksum(bytes) {
  let crc = -1;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return (crc ^ -1) >>> 0;
}

export function buildHandoff(samples, start, end, note) {
  const clip = samples.subarray(Math.round(start * 4000), Math.round(end * 4000));
  if (!clip.length) throw Error('Select a section containing audio.');
  const text = new TextEncoder();
  const entries = [
    ['listening-note.txt', text.encode(note + '\n\nAttached audio: selected-passage.wav\nThe model estimate above applies to the entire original recording.\n')],
    ['selected-passage.wav', new Uint8Array(encodeWav(clip))]
  ];
  const files = [], directory = [];
  let offset = 0, directorySize = 0;
  for (const [filename, bytes] of entries) {
    const name = text.encode(filename), crc = checksum(bytes);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(12, 33, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, bytes.length, true);
    local.setUint32(22, bytes.length, true);
    local.setUint16(26, name.length, true);
    files.push(local.buffer, name, bytes);
    const central = new DataView(new ArrayBuffer(46));
    central.setUint32(0, 0x02014b50, true);
    central.setUint16(4, 20, true);
    new Uint8Array(central.buffer, 6, 24).set(new Uint8Array(local.buffer, 4, 24));
    central.setUint32(42, offset, true);
    directory.push(central.buffer, name);
    directorySize += 46 + name.length;
    offset += 30 + name.length + bytes.length;
  }
  const footer = new DataView(new ArrayBuffer(22));
  footer.setUint32(0, 0x06054b50, true);
  footer.setUint16(8, entries.length, true);
  footer.setUint16(10, entries.length, true);
  footer.setUint32(12, directorySize, true);
  footer.setUint32(16, offset, true);
  return new Blob([...files, ...directory, footer.buffer], { type: 'application/zip' });
}
