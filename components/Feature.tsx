import { useState } from "react";

const pins = [
  { id: 1, title: "Morning Brew Aesthetic", author: "earthy_vibes", cats: "coffee cream", height: 280, art: "art-coffee", avatar: "E" },
  { id: 2, title: "Raw Walnut Texture", author: "woodworks", cats: "wood", height: 200, art: "art-wood", avatar: "W" },
  { id: 3, title: "Soft Cream Palette", author: "creamstudio", cats: "cream", height: 340, art: "art-cream", avatar: "C" },
  { id: 4, title: "Vintage Leather Study", author: "leathercraft", cats: "leather", height: 240, art: "art-leather", avatar: "L" },
  { id: 5, title: "Dark Chocolate Mood", author: "darkmood", cats: "cocoa chocolate", height: 300, art: "art-chocolate", avatar: "D" },
  { id: 6, title: "Caramel Latte Vibes", author: "mochalove", cats: "caramel coffee", height: 220, art: "art-caramel", avatar: "M" },
  { id: 7, title: "Earth Tone Gradient", author: "tonestudio", cats: "earth", height: 260, art: "art-earth", avatar: "T" },
  { id: 8, title: "Warm Minimalist", author: "minimalbrown", cats: "cream warm", height: 320, art: "art-warm", avatar: "N" },
  { id: 9, title: "Terra Cotta Dreams", author: "terracraft", cats: "earth rust", height: 250, art: "art-terra", avatar: "R" },
  { id: 10, title: "Bronze Hour", author: "metalmood", cats: "cocoa", height: 290, art: "art-bronze", avatar: "B" },
  { id: 11, title: "Mocha Depths", author: "deepbrew", cats: "coffee cocoa", height: 210, art: "art-mocha", avatar: "O" },
  { id: 12, title: "Sand Dune", author: "desertvibes", cats: "cream earth", height: 270, art: "art-sand", avatar: "S" },
];

function Feature() {
  const [saved, setSaved] = useState<Set<number>>(new Set());
  const [liked, setLiked] = useState<Set<number>>(new Set());

  const toggleSave = (id: number) => {
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleLike = (id: number) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <>
      <section className="feature-section">
        <div className="masonry">
          {pins.map((pin) => (
            <div key={pin.id} className="pin-card" data-cats={pin.cats}>
              <div className="pin-img-wrap">
                <div className={`pin-img ${pin.art}`} style={{ height: pin.height }}></div>
                <button
                  className={`pin-save-btn ${saved.has(pin.id) ? "saved" : ""}`}
                  onClick={() => toggleSave(pin.id)}
                >
                  {saved.has(pin.id) ? "Saved" : "Save"}
                </button>
                <div className="pin-overlay">
                  <div className="pin-actions">
                    <button
                      className={`pin-btn ${liked.has(pin.id) ? "liked" : ""}`}
                      onClick={() => toggleLike(pin.id)}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path d="M11.8008 2.20386C11.8418 2.20504 11.8761 2.20679 11.9004 2.20679C12.9196 2.20697 14.0714 2.95768 14.6924 4.17847C15.3083 5.25838 15.3183 6.6302 15.0029 8.06226H18.0244C20.3536 8.06238 22.3556 10.0885 21.6377 12.4167L19.7588 18.5105C19.286 20.0439 17.7636 21.0064 16.1455 21.0066H8.86621C7.29432 21.0066 6.01953 19.7318 6.01953 18.1599V9.61792C6.01953 8.75706 6.59143 8.12094 7.18652 7.81421C7.74138 7.52813 8.27631 7.03526 8.55762 6.28882C8.7423 5.79875 8.81718 5.36749 8.89551 4.91284C8.90613 4.85121 8.91669 4.78901 8.92773 4.72632C9.01218 4.24725 9.13189 3.60409 9.57715 3.073C9.98574 2.58579 10.4533 2.34616 10.9248 2.25269C11.2492 2.18839 11.6072 2.19827 11.8008 2.20386Z" fill="currentColor"/>
                      </svg>
                    </button>
                    <button className="pin-btn">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path fillRule="evenodd" clipRule="evenodd" d="M9.05176 5.80851C9.05182 3.40834 11.8738 2.12034 13.6865 3.69328L20.8223 9.88761C22.096 10.9932 22.1109 12.9657 20.8535 14.0898L13.7178 20.4687C11.9138 22.0813 9.05176 20.8005 9.05176 18.3808V16.2909C8.2781 16.3437 7.66169 16.4514 7.10254 16.6503C6.38481 16.9056 5.65113 17.3526 4.79102 18.2382C4.28046 18.7639 3.50231 18.9277 2.82324 18.6523C2.14426 18.3767 1.7002 17.7171 1.7002 16.9843C1.70023 14.6724 2.26648 12.5077 3.66309 10.8456C4.95815 9.30449 6.8038 8.39034 9.05176 8.0839V5.80851Z" fill="currentColor"/>
                      </svg>
                    </button>
                    <button className="pin-btn">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path d="M6 12C6 12.8283 5.32834 13.5 4.5 13.5C3.67166 13.5 3 12.8283 3 12C3 11.1717 3.67166 10.5 4.5 10.5C5.32834 10.5 6 11.1717 6 12Z" fill="currentColor"/>
                        <path d="M13.5 12C13.5 12.8283 12.8283 13.5 12 13.5C11.1717 13.5 10.5 12.8283 10.5 12C10.5 11.1717 11.1717 10.5 12 10.5C12.8283 10.5 13.5 11.1717 13.5 12Z" fill="currentColor"/>
                        <path d="M19.5002 13.5C20.3287 13.5 21 12.8287 21 12.0002C21 11.1718 20.3287 10.5 19.5002 10.5C18.6718 10.5 18 11.1718 18 12.0002C18 12.8287 18.6718 13.5 19.5002 13.5Z" fill="currentColor"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
              <div className="pin-info">
                <div className="pin-title">{pin.title}</div>
                <div className="pin-meta">
                  <div className="pin-author-avatar">{pin.avatar}</div>
                  <span className="pin-author">{pin.author}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
export default Feature;