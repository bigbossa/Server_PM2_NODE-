/**
 * server.js
 * PM2 Ready / Production Safe
 * Windows + HTTPS + Reverse Proxy
 * 
 * This is the main SSL/HTTPS gateway that proxies requests to backend apps
 */

import { fileURLToPath } from 'url';
import { dirname } from 'path';
import express from 'express';
import path from 'path';
import fs from 'fs';
import https from 'https';
import http from 'http';
import { createProxyMiddleware } from 'http-proxy-middleware';
import dotenv from 'dotenv';

// Configure environment variables
dotenv.config();

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ================== PROCESS LEVEL PROTECTION ==================
process.on('uncaughtException', (err) => {
    console.error('🔥 [FATAL] Uncaught Exception:', err);
    // PM2 will handle the restart if needed
    process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('🔥 [FATAL] Unhandled Rejection at:', promise, 'reason:', reason);
});

// ================== CONFIGURATION ==================
const app = express();
const PORT = process.env.PORT || 10445;
const SSL_PORT = process.env.SSL_PORT || 443;
const NODE_ENV = process.env.NODE_ENV || 'development';
const isProduction = NODE_ENV === 'production';
const USE_SSL = process.env.USE_SSL === 'true' || isProduction;

// Backend service ports
const HOMECARE_PORT = process.env.HOMECARE_PORT || 10446;
const PILE_PORT = process.env.PILE_PORT || 10447;

// ================== MIDDLEWARE ==================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================== PROXY SETUP ==================
// Proxy /homecare to standalone homecare server
app.use('/homecare', createProxyMiddleware({
    target: `http://localhost:${HOMECARE_PORT}`,
    changeOrigin: true,
    pathRewrite: {
        '^/homecare': '', // Remove /homecare prefix when forwarding
    },
    onError: (err, req, res) => {
        console.error('❌ Homecare proxy error:', err.message);
        res.status(502).json({ 
            error: 'Bad Gateway', 
            message: 'Homecare service unavailable',
            service: 'homecare'
        });
    },
    logLevel: 'error'
}));

// Proxy /pile to standalone pile server
app.use('/pile', createProxyMiddleware({
    target: `http://localhost:${PILE_PORT}`,
    changeOrigin: true,
    pathRewrite: {
        '^/pile': '', // Remove /pile prefix when forwarding
    },
    onError: (err, req, res) => {
        console.error('❌ Pile proxy error:', err.message);
        res.status(502).json({ 
            error: 'Bad Gateway', 
            message: 'Pile service unavailable',
            service: 'pile'
        });
    },
    logLevel: 'error'
}));

// ================== ROUTES ==================
// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({ 
        status: 'ok', 
        service: 'ssl-gateway', 
        timestamp: new Date().toISOString(),
        backends: {
            homecare: `http://localhost:${HOMECARE_PORT}`,
            pile: `http://localhost:${PILE_PORT}`
        }
    });
});

// Root redirect
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>ServerPM2 Gateway</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 40px; background: #f5f5f5; }
                .container { max-width: 600px; margin: 0 auto; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
                h1 { color: #333; }
                .links { margin-top: 20px; }
                .links a { display: block; padding: 10px; margin: 10px 0; background: #007bff; color: white; text-decoration: none; border-radius: 5px; text-align: center; }
                .links a:hover { background: #0056b3; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>🚀 ServerPM2 Gateway</h1>
                <p>SSL/HTTPS Gateway with Reverse Proxy</p>
                <div class="links">
                    <a href="/homecare">🏠 Homecare App</a>
                    <a href="/pile">📊 Pile App</a>
                    <a href="/health">💚 Health Check</a>
                </div>
            </div>
        </body>
        </html>
    `);
});

// App redirects
app.get('/app', (req, res) => {
    res.redirect(301, '/homecare');
});

// App redirects
app.get('/app', (req, res) => {
    res.redirect(301, '/homecare');
});

// ================== ERROR HANDLING ==================
// 404 handler
app.use((req, res) => {
    res.status(404).json({
        status: 'error',
        message: 'Not Found',
        path: req.path
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('❌ [ERROR]', err.stack);
    res.status(500).json({
        status: 'error',
        message: isProduction ? 'Internal Server Error' : err.message,
        ...(isProduction ? {} : { stack: err.stack })
    });
});

// ================== SERVER STARTUP ==================
async function startServer() {
    let server;

    if (USE_SSL) {
        // Production mode with SSL/HTTPS
        try {
            const privateKey = fs.readFileSync(process.env.SSL_KEY_PATH || './ssl/privkey.pem', 'utf8');
            const certificate = fs.readFileSync(process.env.SSL_CERT_PATH || './ssl/cert.pem', 'utf8');
            const ca = fs.readFileSync(process.env.SSL_CA_PATH || './ssl/chain.pem', 'utf8');

            const credentials = {
                key: privateKey,
                cert: certificate,
                ca: ca
            };

            server = https.createServer(credentials, app).listen(SSL_PORT, '0.0.0.0', () => {
                console.log('\n========================================');
                console.log(`🔒 [${NODE_ENV}] HTTPS Gateway running on port ${SSL_PORT}`);
                console.log('----------------------------------------');
                console.log(`- Gateway:  https://localhost:${SSL_PORT}`);
                console.log(`- Homecare: https://localhost:${SSL_PORT}/homecare → http://localhost:${HOMECARE_PORT}`);
                console.log(`- Pile:     https://localhost:${SSL_PORT}/pile → http://localhost:${PILE_PORT}`);
                console.log(`- Health:   https://localhost:${SSL_PORT}/health`);
                console.log('========================================\n');
            });
        } catch (err) {
            console.error('❌ Failed to start HTTPS server:', err.message);
            console.log('⚠️  Falling back to HTTP mode...\n');
            startHTTPServer();
            return;
        }
    } else {
        // Development mode with HTTP
        startHTTPServer();
    }

    function startHTTPServer() {
        server = http.createServer(app).listen(PORT, '0.0.0.0', () => {
            console.log('\n========================================');
            console.log(`🚀 [${NODE_ENV}] HTTP Gateway running on port ${PORT}`);
            console.log('----------------------------------------');
            console.log(`- Gateway:  http://localhost:${PORT}`);
            console.log(`- Homecare: http://localhost:${PORT}/homecare → http://localhost:${HOMECARE_PORT}`);
            console.log(`- Pile:     http://localhost:${PORT}/pile → http://localhost:${PILE_PORT}`);
            console.log(`- Health:   http://localhost:${PORT}/health`);
            console.log('========================================\n');
        });
    }

    // Handle server errors
    if (server) {
        server.on('error', (error) => {
            if (error.syscall !== 'listen') {
                throw error;
            }

            const port = USE_SSL ? SSL_PORT : PORT;
            switch (error.code) {
                case 'EACCES':
                    console.error(`❌ Port ${port} requires elevated privileges`);
                    process.exit(1);
                    break;
                case 'EADDRINUSE':
                    console.error(`❌ Port ${port} is already in use`);
                    process.exit(1);
                    break;
                default:
                    throw error;
            }
        });
    }

    // Graceful shutdown
    const shutdown = () => {
        console.log('\n🔴 Shutting down gracefully...');
        if (server) {
            server.close(() => {
                console.log('🛑 Server closed');
                process.exit(0);
            });
        }
        
        // Force close after 5 seconds
        setTimeout(() => {
            console.error('🕒 Forcing shutdown...');
            process.exit(1);
        }, 5000);
    };

    // Handle shutdown signals
    process.on('SIGTERM', shutdown);
    process.on('SIGINT', shutdown);
}

// Start the server
startServer();
