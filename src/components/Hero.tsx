import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div 
        className="hero-background"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1552664730-d307ca884978?w=1600&h=900&fit=crop)',
        }}
      />
      <div className="hero-overlay" />
      <div className="hero-content container">
        <h1 className="hero-title fade-in">Build Something Amazing</h1>
        <p className="hero-subtitle fade-in">Create stunning web experiences with React and modern design principles</p>
        <button className="hero-cta fade-in">Get Started Now</button>
      </div>
    </section>
  )
}
