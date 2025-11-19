import { useState } from 'react';
import './PaymentDemo.css';

const SubscriptionDemo = () => {
    const [plan, setPlan] = useState('premium');
    const [email, setEmail] = useState('');
    const [trial, setTrial] = useState(true);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);

    const plans = {
        basic: { name: 'Basic', price: 9.99 },
        premium: { name: 'Premium', price: 29.99 },
        enterprise: { name: 'Enterprise', price: 99.99 },
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        setTimeout(() => {
            setResult({
                success: true,
                subscriptionId: 'sub_' + Math.random().toString(36).substr(2, 9),
                plan: plans[plan as keyof typeof plans].name,
                price: plans[plan as keyof typeof plans].price,
                email: email,
                trial: trial,
            });
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="subscription-demo fade-in">
            <h2 className="page-title gradient-text">Subscription Demo</h2>
            <p className="page-subtitle">
                Create and manage subscriptions with the Stripe Payment Wrapper
            </p>

            <div className="demo-grid">
                <div className="demo-card glass">
                    <h3 className="card-title">Create Subscription</h3>
                    <form onSubmit={handleSubmit} className="payment-form">
                        <div className="form-group">
                            <label>Select Plan</label>
                            <select
                                value={plan}
                                onChange={(e) => setPlan(e.target.value)}
                                className="form-select"
                            >
                                <option value="basic">Basic - $9.99/month</option>
                                <option value="premium">Premium - $29.99/month</option>
                                <option value="enterprise">Enterprise - $99.99/month</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Customer Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="form-input"
                                placeholder="subscriber@example.com"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label style={{ flexDirection: 'row', alignItems: 'center', gap: '0.5rem' }}>
                                <input
                                    type="checkbox"
                                    checked={trial}
                                    onChange={(e) => setTrial(e.target.checked)}
                                />
                                Include 14-day free trial
                            </label>
                        </div>

                        <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                            {loading ? '⏳ Creating...' : '🔄 Create Subscription'}
                        </button>
                    </form>

                    {result && (
                        <div className="result-box success">
                            <h4>✅ Subscription Created!</h4>
                            <p><strong>Subscription ID:</strong> {result.subscriptionId}</p>
                            <p><strong>Plan:</strong> {result.plan}</p>
                            <p><strong>Price:</strong> ${result.price}/month</p>
                            <p><strong>Trial:</strong> {result.trial ? '14 days' : 'No trial'}</p>
                        </div>
                    )}
                </div>

                <div className="demo-card glass">
                    <h3 className="card-title">Code Example</h3>
                    <pre className="code-block">
                        {`import { StripePayment } from 'stripe-payment-wrapper';

const stripe = new StripePayment({
  secretKey: process.env.STRIPE_SECRET_KEY
});

const subscription = await stripe.createSubscription({
  customerId: 'cus_xxx',
  priceId: 'price_${plan}',
  trialDays: ${trial ? '14' : '0'},
  metadata: {
    plan: '${plan}',
    email: '${email || 'subscriber@example.com'}'
  }
});

console.log('Subscription ID:', subscription.id);`}
                    </pre>
                </div>
            </div>
        </div>
    );
};

export default SubscriptionDemo;
