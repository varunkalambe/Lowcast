// ============================================
// LOAD ENVIRONMENT VARIABLES
// ============================================

require('dotenv').config(); // Load .env file variables into process.env


// ============================================
// IMPORTS
// ============================================

const https = require('https');        // For HTTPS encrypted connections
const http = require('http');          // Fallback for HTTP (unencrypted)
const fs = require('fs');              // For reading certificate files
const app = require('./src/app');      // Your Express app
app.use((req, res, next) => {
  console.log("INCOMING REQUEST:", req.method, req.url);
  next();
});

const connectDB = require("./src/config/db"); // Database connection


// ============================================
// GET CONFIGURATION FROM ENVIRONMENT
// ============================================

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';


// ============================================
// INITIALIZE DATABASE CONNECTION
// ============================================

connectDB();


// ============================================
// HTTPS CONFIGURATION (PHASE 1.2)
// ============================================

// Only use HTTPS if certificates exist (for development)
// In production with proper certificates, always use HTTPS
let server;

if (NODE_ENV === 'development' && process.env.HTTPS_KEY_PATH && process.env.HTTPS_CERT_PATH) {
    // Development: Use self-signed certificates
    try {
        // Read private key file
        const privateKey = fs.readFileSync(process.env.HTTPS_KEY_PATH, 'utf8');
        // Read certificate file
        const certificate = fs.readFileSync(process.env.HTTPS_CERT_PATH, 'utf8');
        
        // Bundle credentials
        const credentials = {
            key: privateKey,
            cert: certificate
        };
        
        // Create HTTPS server (encrypted)
        server = https.createServer(credentials, app);
        console.log('🔒 Using HTTPS with self-signed certificates');
    } catch (error) {
        // Fallback to HTTP if certificates not found
        console.warn('⚠️ Certificate files not found, falling back to HTTP');
        server = http.createServer(app);
    }
} else if (NODE_ENV === 'production') {
    // Production should ALWAYS use HTTPS with real certificates
    try {
        const privateKey = fs.readFileSync(process.env.HTTPS_KEY_PATH, 'utf8');
        const certificate = fs.readFileSync(process.env.HTTPS_CERT_PATH, 'utf8');
        const credentials = { key: privateKey, cert: certificate };
        server = https.createServer(credentials, app);
        console.log('🔒 Using HTTPS with production certificates');
    } catch (error) {
        console.error('❌ Production mode requires valid SSL certificates');
        process.exit(1);
    }
} else {
    // Fallback HTTP for testing (not secure)
    server = http.createServer(app);
    console.log('⚠️ Running on HTTP (not secure)');
}


// ============================================
// START SERVER
// ============================================

server.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════╗
║  🚀 Server Started Successfully         ║
║  ────────────────────────────────────  ║
║  Protocol: ${server instanceof https.Server ? 'HTTPS' : 'HTTP'}
║  Port: ${PORT}
║  Environment: ${NODE_ENV}
║  URL: ${server instanceof https.Server ? 'https' : 'http'}://localhost:${PORT}
╚════════════════════════════════════════╝
    `);
});


// ============================================
// GRACEFUL SHUTDOWN
// ============================================

// Handle SIGTERM signal (process manager stop)
process.on('SIGTERM', () => {
    console.log('📢 SIGTERM received. Shutting down gracefully...');
    server.close(() => {
        console.log('🛑 Server closed');
        process.exit(0);
    });
});

// Handle SIGINT signal (Ctrl+C in terminal)
process.on('SIGINT', () => {
    console.log('\n📢 SIGINT received. Shutting down gracefully...');
    server.close(() => {
        console.log('🛑 Server closed');
        process.exit(0);
    });
});


// ============================================
// ERROR HANDLERS
// ============================================

// Handles unhandled promise rejections
process.on('unhandledRejection', (err) => {
    console.error('❌ Unhandled Rejection:', err);
    console.error(err.stack);
    process.exit(1);
});

// Handles uncaught exceptions in runtime
process.on('uncaughtException', (err) => {
    console.error('❌ Uncaught Exception:', err);
    console.error(err.stack);
    process.exit(1);
});

// Handle exit event
process.on('exit', (code) => {
    console.log(`📌 Process exiting with code ${code}`);
});
