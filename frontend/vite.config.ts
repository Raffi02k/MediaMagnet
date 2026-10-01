import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import net from 'node:net';

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.unref();
    server.once('error', () => resolve(false));
    server.once('listening', () => {
      server.close(() => resolve(true));
    });
    // Binding to 'localhost' tests both IPv6 (::1) and IPv4 on macOS
    server.listen(port, 'localhost');
  });
}

async function getAvailablePort(preferredPort = 5174): Promise<number> {
  let port = preferredPort;
  while (port < preferredPort + 50) {
    const available = await isPortAvailable(port);
    if (available) {
      return port;
    }
    port++;
  }
  return preferredPort;
}

export default defineConfig(async () => {
  const port = await getAvailablePort(5174);
  return {
    plugins: [react()],
    server: {
      host: 'localhost',
      port,
      strictPort: false
    }
  };
});
