const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// IMPORTANT: Serve static files from the root project directory
app.use(express.static(__dirname));

// --- Page Serving Routes ---
// The paths are now simpler, pointing directly to the root.
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, 'login.html')));
app.get('/register', (req, res) => res.sendFile(path.join(__dirname, 'register.html')));
app.get('/pricing', (req, res) => res.sendFile(path.join(__dirname, 'pricing.html')));
app.get('/dashboard', (req, res) => res.sendFile(path.join(__dirname, 'dashboard.html')));

// --- PayPal Success Routes ---
app.get('/payment-success-1', (req, res) => res.sendFile(path.join(__dirname, 'payment-success.html')));
app.get('/payment-success-6', (req, res) => res.sendFile(path.join(__dirname, 'payment-success.html')));
app.get('/payment-success-12', (req, res) => res.sendFile(path.join(__dirname, 'payment-success.html')));

// --- Start the Server ---
app.listen(PORT, () => {
    console.log(`🚀 SL Tunnel Pro (Flat Structure) is running at http://localhost:${PORT}`);
});