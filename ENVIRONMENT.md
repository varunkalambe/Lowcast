# Environment Variables Documentation

This guide explains each environment variable used in the LowCast project, where to get them, and how they differ between environments.

## Table of Contents

- [Server Configuration](#server-configuration)
- [Database Configuration](#database-configuration)
- [JWT Configuration](#jwt-configuration)
- [CORS Configuration](#cors-configuration)
- [HTTPS Certificates](#https-certificates)
- [Payment Integration](#payment-integration)
- [Email Configuration](#email-configuration)
- [Cloud Storage](#cloud-storage)
- [Environment Comparison](#environment-comparison)

---

## Server Configuration

### PORT

**What it does**: Port number where the server listens for requests

**Type**: Number

**Example Values**:
- Development: `5000`
- Production: `443` or `80`

**How to set**: Choose any available port. Common convention: 5000 for development, 443 for production (HTTPS)

**Development vs Production**:
- **Development**: Use 5000 (non-privileged port)
- **Production**: Use 443 (HTTPS) or 80 (HTTP with reverse proxy)

---

### NODE_ENV

**What it does**: Specifies the environment mode. Controls security, logging, and error handling behavior

**Type**: String

**Allowed Values**: `development`, `production`, `staging`

**Example .env entries**:

```env
# Development
NODE_ENV=development

# Production
NODE_ENV=production

# Staging
NODE_ENV=staging
```

**Behavior**:
- **development**: Verbose logging, HTTP fallback, development certificates
- **production**: Minimal logging, HTTPS enforced, real certificates required
- **staging**: Similar to production but with some development conveniences

**Development vs Production**:
- **Development**: development
- **Production**: production

---

## Database Configuration

### MONGODB_URL

**What it does**: Connection string to MongoDB database

**Type**: String (connection string)

**Format**: `mongodb+srv://username:password@cluster-url.mongodb.net/database-name`

**How to get it**:

#### For MongoDB Atlas (Cloud - Recommended)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a project and cluster
4. Click "Connect" on your cluster
5. Choose "Drivers" connection method
6. Copy the connection string
7. Replace `<password>` with your database user password
8. Replace `<database>` with your database name

#### For Local MongoDB

```env
MONGODB_URL=mongodb://localhost:27017/lowcast
```

**Example .env entries**:

```env
# Development (Atlas)
MONGODB_URL=mongodb+srv://dev_user:devPassword123@cluster0.mongodb.net/lowcast_dev

# Development (Local)
MONGODB_URL=mongodb://localhost:27017/lowcast

# Production (Atlas)
MONGODB_URL=mongodb+srv://prod_user:securePassword789@cluster0.mongodb.net/lowcast_prod
```

**Development vs Production**:
- **Development**: Use test database with limited data (e.g., `lowcast_dev`)
- **Production**: Use separate production database (e.g., `lowcast_prod`) with backups

**Security Notes**:
- Never commit credentials to Git
- Use environment variables for all sensitive data
- Rotate passwords regularly

---

## JWT Configuration

### JWT_SECRET

**What it does**: Secret key used to sign and verify JWT tokens for authentication

**Type**: String (random characters)

**Minimum Length**: 32 characters (for security)

**How to generate**:

```bash
# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Using OpenSSL
openssl rand -base64 32

# Using Python
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

**Example .env entries**:

```env
# Development (weak, for testing only)
JWT_SECRET=my_super_secret_key_that_is_at_least_32_characters_long_12345

# Production (strong, 64 characters)
JWT_SECRET=aB3xY9kM2pQwErTyUiOpAsD4fGhJkLzXcVbNmQwErTyUiOpAsD4fGhJkLzXcVbNm

# Another production example
JWT_SECRET=72k9xLmQpR2tU8vW3xY0zAbCdEfGhIjKlMnOpQrStUvWxYzAbCdEfGhIjKlMnOp
```

**Token Lifetime**:
- Access Token: 15 minutes (short-lived)
- Refresh Token: 7 days (longer-lived)

**Development vs Production**:
- **Development**: Can use simple string, changed less frequently
- **Production**: Must be strong, 32+ characters, rotated regularly

**Security Notes**:
- Change in production if compromised
- Store securely, never expose in logs
- Use different keys for different environments

---

## CORS Configuration

### CORS_ORIGIN

**What it does**: Specifies which domains are allowed to access your API from the browser

**Type**: String (URL) or Array of URLs

**Format**: Full URL with protocol (https:// or http://)

**Example Values**:

```env
# Development (localhost frontend)
CORS_ORIGIN=https://localhost:3000

# Production (single domain)
CORS_ORIGIN=https://lowcast.com

# Production (multiple domains - JSON array)
CORS_ORIGIN=https://lowcast.com,https://www.lowcast.com

# Allow all (NOT recommended for production)
CORS_ORIGIN=*
```

**How CORS Works**:
- Browser sends `Origin` header with request
- Server checks if origin is in CORS_ORIGIN whitelist
- Only whitelisted origins can access the API

**Development vs Production**:
- **Development**: `https://localhost:3000` (or your frontend dev port)
- **Production**: Your actual domain (e.g., `https://lowcast.com`)

**Security Notes**:
- Never use `*` in production
- Always include protocol (https or http)
- Add multiple domains if needed (separated by commas)

---

## HTTPS Certificates

### HTTPS_KEY_PATH

**What it does**: Path to private key file for HTTPS encryption

**Type**: String (file path)

**Format**: Path relative to project root

**Example**: `./certs/private-key.pem`

### HTTPS_CERT_PATH

**What it does**: Path to SSL certificate file for HTTPS encryption

**Type**: String (file path)

**Format**: Path relative to project root

**Example**: `./certs/certificate.pem`

**How to generate self-signed certificates (Development)**:

```bash
# Create certs directory
mkdir -p certs

# Generate private key and certificate (valid for 365 days)
openssl req -x509 -newkey rsa:4096 -keyout certs/private-key.pem -out certs/certificate.pem -days 365 -nodes

# When prompted, fill in the details (you can press Enter to skip):
# Country Name: US
# State: CA
# Locality: San Francisco
# Organization: LowCast
# Common Name: localhost
```

**Example .env entries**:

```env
# Development
HTTPS_KEY_PATH=./certs/private-key.pem
HTTPS_CERT_PATH=./certs/certificate.pem

# Production (from certificate provider)
HTTPS_KEY_PATH=/etc/ssl/private/lowcast-key.pem
HTTPS_CERT_PATH=/etc/ssl/certs/lowcast-cert.pem
```

**Development vs Production**:
- **Development**: Self-signed certificates (free, generate yourself)
- **Production**: Real certificates from provider (Let's Encrypt free, or paid CAs)

**Obtaining Real Certificates (Production)**:
1. **Let's Encrypt** (Free): Use Certbot tool
2. **DigiCert, Comodo** (Paid): Buy from certificate authority
3. **AWS Certificate Manager** (If using AWS)

---

## Payment Integration

### STRIPE_PUBLIC_KEY

**What it does**: Public key for Stripe payment processing (client-side)

**Type**: String

**Format**: Starts with `pk_test_` (development) or `pk_live_` (production)

**How to get it**:
1. Create account at [Stripe](https://stripe.com)
2. Go to Dashboard → API keys
3. Copy the "Publishable key"

**Example Values**:

```env
# Development (test mode)
STRIPE_PUBLIC_KEY=pk_test_51234567890abcdefghijklmnopqrstuvwxyz

# Production (live mode)
STRIPE_PUBLIC_KEY=pk_live_51234567890abcdefghijklmnopqrstuvwxyz
```

---

### STRIPE_SECRET_KEY

**What it does**: Secret key for Stripe backend operations (server-side)

**Type**: String

**Format**: Starts with `sk_test_` (development) or `sk_live_` (production)

**How to get it**:
1. Go to Stripe Dashboard → API keys
2. Copy the "Secret key"

**Example Values**:

```env
# Development (test mode)
STRIPE_SECRET_KEY=sk_test_XXXXXXXXXXXXXXX

# Production (live mode)
STRIPE_SECRET_KEY=sk_live_XXXXXXXXXXXXXX
```

---

### STRIPE_WEBHOOK_SECRET

**What it does**: Secret for verifying Stripe webhook events

**Type**: String

**Format**: Starts with `whsec_`

**How to get it**:
1. Go to Stripe Dashboard → Webhooks
2. Click "Add endpoint"
3. Copy the "Signing secret"

**Example Value**:

```env
STRIPE_WEBHOOK_SECRET=whsec_1234567890abcdefghijklmnopqrstuvwxyz
```

**Development vs Production**:
- **Development**: Use `pk_test_*` and `sk_test_*` keys with test mode
- **Production**: Use `pk_live_*` and `sk_live_*` keys (actual charges!)

---

## Email Configuration

### SENDGRID_API_KEY

**What it does**: API key for SendGrid email service

**Type**: String

**How to get it**:
1. Create account at [SendGrid](https://sendgrid.com)
2. Go to Settings → API Keys
3. Create new API key
4. Copy the key

**Example Value**:

```env
SENDGRID_API_KEY=SG.1234567890abcdefghijklmnopqrstuvwxyzAbCdEfGhIjKlMnOpQrStUvWxYz
```

---

### EMAIL_FROM

**What it does**: Default "From" email address for all emails sent by the app

**Type**: String (email address)

**How to choose**:
- Should be from a domain you own
- Should be verified in SendGrid

**Example Values**:

```env
# Development
EMAIL_FROM=noreply@lowcast-dev.local

# Production
EMAIL_FROM=noreply@lowcast.com
```

---

## Cloud Storage

### CLOUDINARY_CLOUD_NAME

**What it does**: Cloudinary account identifier

**Type**: String

**How to get it**:
1. Create account at [Cloudinary](https://cloudinary.com)
2. Go to Dashboard
3. Copy your "Cloud Name"

**Example Value**:

```env
CLOUDINARY_CLOUD_NAME=my_lowcast_app
```

---

### CLOUDINARY_API_KEY

**What it does**: Public API key for Cloudinary

**Type**: String

**How to get it**:
1. Go to Cloudinary Settings → API Keys
2. Copy the API Key

**Example Value**:

```env
CLOUDINARY_API_KEY=1234567890
```

---

### CLOUDINARY_API_SECRET

**What it does**: Secret API key for Cloudinary

**Type**: String

**How to get it**:
1. Go to Cloudinary Settings → API Keys
2. Copy the API Secret

**Example Value**:

```env
CLOUDINARY_API_SECRET=abcdefghijklmnopqrstuvwxyz1234567890
```

---

## Environment Comparison

### Development Environment

```env
PORT=5000
NODE_ENV=development
MONGODB_URL=mongodb://localhost:27017/lowcast_dev
JWT_SECRET=dev_secret_key_32_chars_minimum_length_required_here
CORS_ORIGIN=https://localhost:3000
HTTPS_KEY_PATH=./certs/private-key.pem
HTTPS_CERT_PATH=./certs/certificate.pem
STRIPE_PUBLIC_KEY=pk_test_XXXXX
STRIPE_SECRET_KEY=sk_test_XXXXX
STRIPE_WEBHOOK_SECRET=whsec_XXXXX
SENDGRID_API_KEY=SG.XXXXX
EMAIL_FROM=noreply@lowcast-dev.local
CLOUDINARY_CLOUD_NAME=dev_cloud
CLOUDINARY_API_KEY=1234567890
CLOUDINARY_API_SECRET=dev_secret_abcxyz
```

### Production Environment

```env
PORT=443
NODE_ENV=production
MONGODB_URL=mongodb+srv://prod_user:securePassword@cluster.mongodb.net/lowcast_prod
JWT_SECRET=prod_secret_key_64_chars_strong_random_generated_key_here_minimum_required
CORS_ORIGIN=https://lowcast.com
HTTPS_KEY_PATH=/etc/ssl/private/lowcast-key.pem
HTTPS_CERT_PATH=/etc/ssl/certs/lowcast-cert.pem
STRIPE_PUBLIC_KEY=pk_live_XXXXX
STRIPE_SECRET_KEY=sk_live_XXXXX
STRIPE_WEBHOOK_SECRET=whsec_XXXXX
SENDGRID_API_KEY=SG.XXXXX
EMAIL_FROM=noreply@lowcast.com
CLOUDINARY_CLOUD_NAME=prod_cloud
CLOUDINARY_API_KEY=9876543210
CLOUDINARY_API_SECRET=prod_secret_xyz123
```

### Testing Environment

```env
PORT=5001
NODE_ENV=development
MONGODB_URL=mongodb://localhost:27017/lowcast_test
JWT_SECRET=test_secret_key_32_chars_minimum_length_required_here
CORS_ORIGIN=https://localhost:3001
HTTPS_KEY_PATH=./certs/private-key.pem
HTTPS_CERT_PATH=./certs/certificate.pem
STRIPE_PUBLIC_KEY=pk_test_XXXXX
STRIPE_SECRET_KEY=sk_test_XXXXX
STRIPE_WEBHOOK_SECRET=whsec_XXXXX
SENDGRID_API_KEY=SG.TEST_XXXXX
EMAIL_FROM=noreply@test-lowcast.local
CLOUDINARY_CLOUD_NAME=test_cloud
CLOUDINARY_API_KEY=1111111111
CLOUDINARY_API_SECRET=test_secret_abcxyz
```

---

## Best Practices

1. **Never commit .env to Git**: Add to `.gitignore`
2. **Use .env.example**: Create template for team reference
3. **Rotate secrets regularly**: Especially in production
4. **Use different keys per environment**: dev, staging, production
5. **Document all variables**: Help team understand what each does
6. **Validate on startup**: Check required variables exist
7. **Use strong passwords**: At least 32 characters for JWT_SECRET
8. **Secure storage**: Use secret management tools in production (AWS Secrets Manager, HashiCorp Vault)

---

## Common Issues

### Issue: MONGODB_URL is undefined
**Solution**: Ensure .env file exists and NODE_PATH includes the file

### Issue: JWT_SECRET too short
**Solution**: Use at least 32 characters, regenerate if needed

### Issue: CORS errors in development
**Solution**: Ensure CORS_ORIGIN matches your frontend URL exactly (protocol, domain, port)

### Issue: Certificate not found
**Solution**: Generate self-signed certificates with provided openssl commands

### Issue: Stripe keys not working
**Solution**: Verify you're using test keys in development and live keys only in production
