
/**
 * ProofOfWork - API Server
 * Industry-standard Entry Point
 */
import app from './app';
import http from 'http';
// Fix: Import process to resolve TypeScript errors where 'on' and 'exit' are not recognized on the global process object
import process from 'process';

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`[POW-API] Server running on port ${PORT}`);
});

// Fix: Use process.on to handle unhandled promise rejections and process.exit to terminate the process
process.on('unhandledRejection', (err) => {
  console.error('[CRITICAL] Unhandled Rejection:', err);
  process.exit(1);
});
