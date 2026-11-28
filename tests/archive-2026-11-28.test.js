const fs = require('fs');
const assert = require('assert/strict');

const detail = fs.readFileSync('archive/2026-11-28/index.html', 'utf8');
const overview = fs.readFileSync('archive/index.html', 'utf8');

assert.match(detail, /黑葵蛇/);
assert.match(detail, /卡萨兰特/);
assert.match(overview, /archive\/2026-11-28\//);
assert.match(overview, /archive\/2026-09-05\//);
assert.match(overview, /archive\/2026-08-02\//);
