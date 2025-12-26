import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const router = express.Router();

// Serve static files from React build
router.use(express.static(path.join(__dirname, 'dist')));

// React app routes
router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

router.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Health check endpoint
router.get('/health', (req, res) => {
    res.json({ status: 'ok', service: 'homecare', timestamp: new Date().toISOString() });
});

export default router;