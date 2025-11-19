import './Dashboard.css';

const Dashboard = () => {
    const stats = [
        { icon: '💰', label: 'Total Revenue', value: '$12,450', change: '+12.5%', positive: true },
        { icon: '👥', label: 'Customers', value: '1,234', change: '+8.2%', positive: true },
        { icon: '🔄', label: 'Subscriptions', value: '456', change: '+15.3%', positive: true },
        { icon: '📊', label: 'Success Rate', value: '98.5%', change: '+2.1%', positive: true },
    ];

    const recentPayments = [
        { id: 'pi_1234', customer: 'John Doe', amount: '$29.99', status: 'succeeded', time: '2 min ago' },
        { id: 'pi_1235', customer: 'Jane Smith', amount: '$49.99', status: 'succeeded', time: '5 min ago' },
        { id: 'pi_1236', customer: 'Bob Johnson', amount: '$99.99', status: 'processing', time: '10 min ago' },
        { id: 'pi_1237', customer: 'Alice Brown', amount: '$19.99', status: 'succeeded', time: '15 min ago' },
    ];

    const features = [
        { icon: '🎯', title: 'Simple API', desc: 'Intuitive methods for common operations' },
        { icon: '🔐', title: 'Type-Safe', desc: 'Full TypeScript support' },
        { icon: '🪝', title: 'Webhooks', desc: 'Built-in webhook handling' },
        { icon: '💳', title: 'Payment Methods', desc: 'Cards, ACH, digital wallets' },
        { icon: '🔄', title: 'Subscriptions', desc: 'Full lifecycle management' },
        { icon: '📧', title: 'Receipts', desc: 'Auto-generate receipts' },
    ];

    return (
        <div className="dashboard fade-in">
            {/* Hero Section */}
            <section className="hero">
                <h2 className="hero-title gradient-text">
                    Welcome to Stripe Payment Wrapper
                </h2>
                <p className="hero-subtitle">
                    A simplified, type-safe wrapper for Stripe payments with built-in webhook handling,
                    subscription management, and payment methods.
                </p>
                <div className="hero-actions">
                    <button className="btn btn-primary shadow-glow">
                        Get Started
                    </button>
                    <button className="btn btn-secondary">
                        View Documentation
                    </button>
                </div>
            </section>

            {/* Stats Grid */}
            <section className="stats-grid">
                {stats.map((stat, index) => (
                    <div key={index} className="stat-card glass slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
                        <div className="stat-icon">{stat.icon}</div>
                        <div className="stat-content">
                            <p className="stat-label">{stat.label}</p>
                            <h3 className="stat-value">{stat.value}</h3>
                            <p className={`stat-change ${stat.positive ? 'positive' : 'negative'}`}>
                                {stat.change}
                            </p>
                        </div>
                    </div>
                ))}
            </section>

            {/* Features Grid */}
            <section className="features-section">
                <h3 className="section-title">Key Features</h3>
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card glass">
                            <div className="feature-icon">{feature.icon}</div>
                            <h4 className="feature-title">{feature.title}</h4>
                            <p className="feature-desc">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Recent Payments */}
            <section className="recent-section">
                <h3 className="section-title">Recent Payments</h3>
                <div className="payments-table glass">
                    <div className="table-header">
                        <span>Payment ID</span>
                        <span>Customer</span>
                        <span>Amount</span>
                        <span>Status</span>
                        <span>Time</span>
                    </div>
                    {recentPayments.map((payment, index) => (
                        <div key={index} className="table-row">
                            <span className="payment-id">{payment.id}</span>
                            <span>{payment.customer}</span>
                            <span className="amount">{payment.amount}</span>
                            <span>
                                <span className={`status-badge ${payment.status}`}>
                                    {payment.status}
                                </span>
                            </span>
                            <span className="time">{payment.time}</span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Dashboard;
