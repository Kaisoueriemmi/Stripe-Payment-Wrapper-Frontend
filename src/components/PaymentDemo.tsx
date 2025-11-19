import { useState } from 'react';
import './PaymentDemo.css';

const PaymentDemo = () => {
    const [amount, setAmount] = useState('29.99');
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            setResult({
                success: true,
                paymentId: 'pi_' + Math.random().toString(36).substr(2, 9),
                amount: amount,
                email: email,
            });
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="payment-demo fade-in">
            <h2 className="page-title gradient-text">Payment Demo</h2>
            <p className="page-subtitle">
                Create a one-time payment using the Stripe Payment Wrapper
            </p>

            <div className="demo-grid">
                {/* Payment Form */}
                <div className="demo-card glass">
                    <h3 className="card-title">Create Payment</h3>
                    <form onSubmit={handleSubmit} className="payment-form">
                        <div className="form-group">
                            <label>Amount (USD)</label>
                            <input
                                type="number"
                                step="0.01"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                className="form-input"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Customer Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="form-input"
                                placeholder="customer@example.com"
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                            {loading ? '⏳ Processing...' : '💳 Create Payment'}
                        </button>
                    </form>

                    {result && (
                        <div className="result-box success">
                            <h4>✅ Payment Created!</h4>
                            <p><strong>Payment ID:</strong> {result.paymentId}</p>
                            <p><strong>Amount:</strong> ${result.amount}</p>
                            <p><strong>Email:</strong> {result.email}</p>
                        </div>
                    )}
                </div>

                {/* Code Example */}
                <div className="demo-card glass">
                    <h3 className="card-title">Code Example</h3>
                    <pre className="code-block">
                        {`import { StripePayment } from 'stripe-payment-wrapper';

const stripe = new StripePayment({
  secretKey: process.env.STRIPE_SECRET_KEY
});

const payment = await stripe.createPayment({
  amount: ${(parseFloat(amount) * 100).toFixed(0)}, // cents
  currency: 'usd',
  customerEmail: '${email || 'customer@example.com'}',
  description: 'Premium Plan'
});

console.log('Payment ID:', payment.id);`}
                    </pre>
                </div>
            </div>
        </div>
    );
};

export default PaymentDemo;
