// Render entrypoint (short on purpose).
// If Render is executing /src/server.js, we forward to the project root server.
// Also force the working directory to project root so relative paths (./lib, ./seed) work.

const path = require('path');
process.chdir(path.join(__dirname, '..'));

console.log('[BOOT] Using wrapper src/server.js -> ../server.js');

require('../server.js');
