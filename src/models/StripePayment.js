// ============================================
// STRIPE PAYMENT SCHEMA & MODEL
// ============================================

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// ============================================
// STRIPE PAYMENT SCHEMA DEFINITION
// ============================================

const stripePaymentSchema = new Schema(
    {
        // Reference to user who made payment
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User ID is required']
        },
        
        // Stripe's payment intent ID
        stripePaymentIntentId: {
            type: String,
            required: [true, 'Stripe payment intent ID is required'],
            unique: true
        },
        
        // Amount in cents (499 = $4.99)
        amount: {
            type: Number,
            required: [true, 'Amount is required'],
            min: [0, 'Amount cannot be negative']
        },
        
        // Currency (USD, EUR, etc.)
        currency: {
            type: String,
            default: 'USD'
        },
        
        // Payment status: "pending", "succeeded", or "failed"
        status: {
            type: String,
            enum: ['pending', 'succeeded', 'failed'],
            default: 'pending'
        },
        
        // Subscription type
        subscriptionType: {
            type: String,
            enum: ['monthly', 'yearly'],
            required: true
        },
        
        // Payment description
        description: {
            type: String,
            default: ''
        }
    },
    {
        timestamps: true  // createdAt, updatedAt
    }
);

// ============================================
// INDEXES (For Performance Optimization)
// ============================================

// Find payment history for a user
stripePaymentSchema.index({ userId: 1 });

// Find all successful payments (for reporting)
stripePaymentSchema.index({ status: 1 });

// Find payments by date range
stripePaymentSchema.index({ createdAt: -1 });

// Combined: Find user's payments and sort
stripePaymentSchema.index({ userId: 1, createdAt: -1 });

// ============================================
// CREATE & EXPORT MODEL
// ============================================

const StripePayment = mongoose.model('StripePayment', stripePaymentSchema);
module.exports = StripePayment;
