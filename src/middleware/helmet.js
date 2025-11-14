const helmet = require('helmet');

const helmetConfig = helmet({
    frameguard: {
        action: 'deny'
    },
    noSniff: true,
    hsts: {
        maxAge: 63072000,  // 2 years - Best practice
        includeSubDomains: true,
        preload: true
    },
    referrerPolicy: {
        policy: 'no-referrer'  // Don't send referrer information
    },
    permittedCrossDomainPolicies: false,
    contentSecurityPolicy: {
        directives: {
      defaultSrc: ["'self'"],  // Only load resources from your own domain
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", 'data:', 'https:'],
      connectSrc: ["'self'", 'http://localhost:5000', 'https://localhost:5000', 'ws://localhost:5000', 'http://127.0.0.1:5000', 'https://127.0.0.1:5000']
    }
  }
});
// Export configured helmet middleware
module.exports = helmetConfig;