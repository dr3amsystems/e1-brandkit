import "./styles/e1-ui.css";

export default function E1Hero() {
  return (
    <section className="e1-hero">
      <div className="e1-card e1-card--glow e1-hero__content">
        <img className="e1-logo" src="/assets/e1-logo-transparent-white.svg" alt="E1 logo" />
        <p className="e1-kicker">
          <span>Trendy</span> • <span>Strong</span> • <span>Luxurious</span>
        </p>
        <div className="e1-gradient-line" />
        <h1 className="e1-title">
          AI Campaigns for <span>Travel Brands</span>
        </h1>
        <p className="e1-subtitle">
          Connect verified creators, agencies, resorts, and tourism boards through a luxury AI-native platform built around human-first experiences.
        </p>
        <div className="e1-button-row">
          <a className="e1-btn e1-btn--primary" href="/contact">Connect Your Brand →</a>
          <a className="e1-btn e1-btn--secondary" href="/creators">View Creator Network</a>
        </div>
      </div>

      <div className="e1-card e1-hero__media">
        <div className="e1-media-frame">
          <div className="e1-phone">
            <div className="e1-phone__top">
              <span>9:41</span>
              <span>Miami</span>
            </div>
            <div className="e1-phone__brand">E1</div>
            <div className="e1-chip-row">
              <div className="e1-chip">Hotel & Resort</div>
              <div className="e1-chip">Tourism</div>
            </div>
            <div className="e1-mini-card" />
            <div className="e1-mini-card" />
            <div className="e1-mini-card" />
          </div>
        </div>
      </div>
    </section>
  );
}
