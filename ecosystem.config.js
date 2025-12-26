module.exports = {
  apps: [
    // Main server (serves both apps under /homecare and /pile paths)
    {
      name: 'server',
      script: 'server.js',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'development',
        PORT: 10445
      }
    },
    // Standalone Homecare server
    {
      name: 'homecare-standalone',
      script: 'server.js',
      cwd: './apps/homecare',
      instances: 1,
      autorestart: true,
      watch: false,
      env: {
        NODE_ENV: 'production',
        HOMECARE_PORT: 10446
      }
    },
    // Standalone Pile server
    {
      name: 'pile-standalone',
      script: 'server.js',
      cwd: './apps/pile',
      instances: 1,
      autorestart: true,
      watch: false,
      env: {
        NODE_ENV: 'production',
        PILE_PORT: 10447
      }
    }
  ]
};
