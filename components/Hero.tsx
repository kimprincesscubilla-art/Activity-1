function Hero() {
  const tags = ["All", "Coffee", "Wood", "Leather", "Earth", "Cream", "Cocoa"];
  
  return (
    <>
      <header className="hero">
        <h1>Curated in Warm Tones</h1>
        <p>Discover a collection of brown aesthetic inspiration — from coffee hues to earthy palettes.</p>
        <div className="hero-tags">
          {tags.map((tag) => (
            <button key={tag} className={`hero-tag ${tag === "All" ? "active" : ""}`}>
              {tag}
            </button>
          ))}
        </div>
      </header>
    </>
  )
}
export default Hero;