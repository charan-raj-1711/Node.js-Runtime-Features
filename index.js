/**
 * Node.js Runtime Features — Streams, Buffers & the File System
 *
 * GOAL
 * Move the SAME file two different ways and feel the difference:
 *   1) Load the whole file into memory with fs.readFile, and log its size.
 *   2) Flow the file through a stream and pipe it to a writable stream (a copy).
 * Then explain, in your own words, why the stream approach is preferable for
 * large files.
 *
 * The starter already imports `fs` and `path` for you and points at a large
 * sample file (`sample-data.txt`) that lives next to this script.
 *
 * Run it with:  npm start
 */

const fs = require('fs');
const path = require('path');

// Absolute, OS-safe path to the sample file (do NOT hand-build paths with '+').
const INPUT = path.join(__dirname, 'sample-data.txt');
const OUTPUT = path.join(__dirname, 'sample-copy.txt');

// ── PART 1: read the whole file into memory, then log its size ──────────────
function readWholeFile() {
  // TODO: use fs.readFile(INPUT, callback). With no encoding, the callback
  //       receives a Buffer.
  fs.readFile(INPUT, (err, data) => {
  // TODO: if there is an error, log it and return.
   if (err) {
      console.error('readFile error:', err.message);
      return;
    }
  // TODO: log the size in bytes. A Buffer has a .length property (bytes).
  //       Example log: "readFile: loaded 524288 bytes into memory".
  console.log(`readFile: loaded ${data.length} bytes into memory at once`);
  });
}

// ── PART 2: stream the file and pipe it to a writable stream ────────────────
function streamFile() {
  // TODO: create a readable stream with fs.createReadStream(INPUT).
  const readable = fs.createReadStream(INPUT); 
  // TODO: create a writable stream with fs.createWriteStream(OUTPUT).
  const writable = fs.createWriteStream(OUTPUT);
  // TODO: pipe the readable into the writable: readable.pipe(writable).
  readable.on('error', (err) => console.error('read stream error:', err.message));
  writable.on('error', (err) => console.error('write stream error:', err.message));

  readable.pipe(writable);
  // TODO: listen for the writable's "finish" event and log a done message,
  //       e.g. "stream: finished copying via 64KB chunks (flat memory)".
   writable.on('finish', () => {
    console.log('stream: finished copying via 64KB chunks (peak memory stays flat)');
  });
}

// ── PART 3: explain the difference ──────────────────────────────────────────
// TODO: In your OWN words, replace this comment with 2 to 3 sentences on WHY
//       the stream approach is preferable for large files. Mention memory:
//       readFile holds the whole file at once; the stream moves it in chunks
//       so peak memory stays flat regardless of file size.
//
// YOUR EXPLANATION:
//fs.readFile pulls the ENTIRE file into a single Buffer in memory, so the
// memory it needs equals the file size — a 2GB file needs ~2GB of RAM, and a
// burst of concurrent requests can crash the process. The stream approach reads
// and writes the file a small chunk at a time (about 64KB) and frees each chunk
// before the next, so peak memory stays flat no matter how large the file is.
// That is why streaming is the right tool for large files, uploads, downloads,
// and any payload too big to safely hold all at once.

// Run both approaches.
readWholeFile();
streamFile();

module.exports = { readWholeFile, streamFile, INPUT, OUTPUT };