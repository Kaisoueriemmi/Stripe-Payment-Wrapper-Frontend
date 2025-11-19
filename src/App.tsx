import { useState } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import PaymentDemo from './components/PaymentDemo';
import SubscriptionDemo from './components/SubscriptionDemo';
import Documentation from './components/Documentation';

type Tab = 'dashboard' | 'payment' | 'subscription' | 'docs';

function App() {
    const [activeTab, setActiveTab] = useState<Tab>('dashboard');

    return (
        <div className="app">
            {/* Header */}
            <header className="header glass">
                <div className="header-content">
                    <div className="logo">
                        <div className="logo-icon">💳</div>
                        <div>
                            <h1 className="gradient-text">Stripe Payment Wrapper</h1>
                            <p className="subtitle">Beautiful, Type-Safe Payment Integration</p>
                        </div>
                    </div>

                    <nav className="nav-tabs">
                        <button
                            className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
                            onClick={() => setActiveTab('dashboard')}
                        >
                            <span className="tab-icon">📊</span>
                            Dashboard
                        </button>
                        <button
                            className={`nav-tab ${activeTab === 'payment' ? 'active' : ''}`}
                            onClick={() => setActiveTab('payment')}
                        >
                            <span className="tab-icon">💰</span>
                            Payments
                        </button>
                        <button
                            className={`nav-tab ${activeTab === 'subscription' ? 'active' : ''}`}
                            onClick={() => setActiveTab('subscription')}
                        >
                            <span className="tab-icon">🔄</span>
                            Subscriptions
                        </button>
                        <button
                            className={`nav-tab ${activeTab === 'docs' ? 'active' : ''}`}
                            onClick={() => setActiveTab('docs')}
                        >
                            <span className="tab-icon">📚</span>
                            Docs
                        </button>
                    </nav>
                </div>
            </header>

            {/* Main Content */}
            <main className="main-content">
                {activeTab === 'dashboard' && <Dashboard />}
                {activeTab === 'payment' && <PaymentDemo />}
                {activeTab === 'subscription' && <SubscriptionDemo />}
                {activeTab === 'docs' && <Documentation />}
            </main>

            {/* Footer */}
            <footer className="footer">
                <p>Built with ❤️ using Stripe Payment Wrapper</p>
                <div className="footer-links">
                    <a href="https://github.com/Kaisoueriemmi/Stripe-Payment-Wrapper" target="_blank" rel="noopener noreferrer">
                        GitHub
                    </a>
                    <span>•</span>
                    <a href="https://stripe.com/docs" target="_blank" rel="noopener noreferrer">
                        Stripe Docs
                    </a>
                </div>
            </footer>
        </div>
    );
}

export default App;
