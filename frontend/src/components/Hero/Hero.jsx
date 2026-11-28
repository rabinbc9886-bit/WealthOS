// ==========================================
// Hero Section
// Landing Page
// ==========================================

import "./Hero.css";

function Hero() {
    return (
        <section className="hero">
            <div className="hero-content">
                <span className="hero-badge">
                    • Personal Finance • Investment • Documents
                </span>

                <h1>Your Financial Operating System</h1>

                <p>
                    Manage your income, expenses, investments,
                    insurance, documents and financial goals
                    from one secure platform.
                </p>

                <a href="#/login" className="cta-button">Get Started</a>

                <div className="hero-stats">
                    <div className="stat">
                        <h4>100%</h4>
                        <span>Private</span>
                    </div>
                    <div className="stat">
                        <h4>Multi</h4>
                        <span>Platform</span>
                    </div>
                    <div className="stat">
                        <h4>PWA</h4>
                        <span>Installable</span>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;