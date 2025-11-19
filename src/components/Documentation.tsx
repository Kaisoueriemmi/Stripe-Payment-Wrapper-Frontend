import './Documentation.css';

const Documentation = () => {
    const sections = [
        {
            title: '🚀 Quick Start',
            content: `Install the package:
npm install stripe-payment-wrapper

Initialize:
import { StripePayment } from 'stripe-payment-wrapper';

const stripe = new StripePayment({
  secretKey: process.env.STRIPE_SECRET_KEY
});`
        },
        {
            title: '💳 Create Payment',
            content: `const payment = await stripe.createPayment({
  amount: 2999, // $29.99 in cents
  currency: 'usd',
  customerEmail: 'customer@example.com',
  description: 'Premium Plan'
});`
        },
        {
            title: '🔄 Create Subscription',
            content: `const subscription = await stripe.createSubscription({
  customerId: 'cus_xxx',
  priceId: 'price_xxx',
  trialDays: 14,
  metadata: { plan: 'premium' }
});`
        },
        {
            title: '🪝 Handle Webhooks',
            content: `stripe.on('payment_intent.succeeded', async (event) => {
  console.log('Payment succeeded:', event.data.object);
  // Your business logic here
});

app.post('/webhooks/stripe',
  express.raw({ type: 'application/json' }),
  stripe.webhookHandler()
);`
        },
    ];

    const links = [
        { icon: '📖', title: 'Full Documentation', url: 'https://github.com/Kaisoueriemmi/Stripe-Payment-Wrapper#readme' },
        { icon: '📚', title: 'API Reference', url: 'https://github.com/Kaisoueriemmi/Stripe-Payment-Wrapper/blob/main/API_REFERENCE.md' },
        { icon: '💡', title: 'Examples', url: 'https://github.com/Kaisoueriemmi/Stripe-Payment-Wrapper/tree/main/examples' },
        { icon: '🐛', title: 'Report Issues', url: 'https://github.com/Kaisoueriemmi/Stripe-Payment-Wrapper/issues' },
    ];

    return (
        <div className="documentation fade-in">
            <h2 className="page-title gradient-text">Documentation</h2>
            <p className="page-subtitle">
                Everything you need to integrate Stripe payments
            </p>

            <div className="docs-grid">
                {sections.map((section, index) => (
                    <div key={index} className="doc-card glass">
                        <h3 className="doc-title">{section.title}</h3>
                        <pre className="code-block">{section.content}</pre>
                    </div>
                ))}
            </div>

            <div className="links-section">
                <h3 className="section-title">Helpful Resources</h3>
                <div className="links-grid">
                    {links.map((link, index) => (
                        <a
                            key={index}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-card glass"
                        >
                            <span className="link-icon">{link.icon}</span>
                            <span className="link-title">{link.title}</span>
                            <span className="link-arrow">→</span>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Documentation;
