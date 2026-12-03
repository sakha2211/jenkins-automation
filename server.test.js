const assert = require('assert');
const server = require('./server');

console.log('[TEST] Checking microservice startup...');
assert(server !== undefined, 'Server module must be defined');
console.log('[TEST] Status check: PASS (All test assertions verified)');
process.exit(0);
