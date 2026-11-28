'use strict'

// The fork against etag 1.8.1 on the same inputs: operations per second for
// each, and the ratio. Run with `npm run bench`. CI writes the table to the
// job summary.

var { Buffer } = require('node:buffer')
var fs = require('node:fs')
var { Bench } = require('tinybench')
var fork = require('..')
var reference = require('etag-1.8.1')

var inputs = {
  'string, 11 B': 'hello world',
  'string, 2 KB': 'x'.repeat(2048),
  'string, 16 KB': 'é'.repeat(8192),
  'string, 100 KB': 'x'.repeat(100 * 1024),
  'Buffer, 2 KB': Buffer.alloc(2048, 7),
  'Buffer, 1 MB': Buffer.alloc(1024 * 1024, 7),
  'fs.Stats': fs.statSync(__filename)
}

async function main() {
  var rows = []
  for (var [name, entity] of Object.entries(inputs)) {
    if (fork(entity) !== reference(entity)) throw new Error('different output for ' + name)
    var bench = new Bench({ time: Number(process.env.BENCH_TIME_MS) || 500 })
    bench.add('1.8.1', () => reference(entity))
    bench.add('fork', () => fork(entity))
    await bench.run()
    var [ref, ours] = bench.tasks.map((t) => t.result.throughput.mean)
    rows.push('| ' + name + ' | ' + fmt(ref) + ' | ' + fmt(ours) + ' | ' + (ours / ref).toFixed(2) + 'x |')
  }
  var table = ['| Input | 1.8.1 (ops/s) | fork (ops/s) | fork / 1.8.1 |', '|---|---:|---:|---:|']
    .concat(rows)
    .join('\n')
  console.log('Node.js ' + process.version + '\n\n' + table)
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '### Benchmark, Node.js ' + process.version + '\n\n' + table + '\n'
    )
  }
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

main()
