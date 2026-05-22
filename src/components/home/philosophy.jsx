import "../../styles/home.css";
import image from "/images/zach_top.webp";

export function Philosophy() {
  return (
    <section className="philosophy" id="philosophy">
      <span className="philosophy-hdr">
        🔥 Quiet Confidence Over Loud Branding
      </span>

      <div className="philosophy-main">
        <div className="philosophy-list">
          <span>
            There’s a huge difference between confidence and constant
            self-promotion. <br />A lot of artists today feel trapped in
            performance even outside the music. Always visible. Always posting.
            Always trying to maintain momentum. But Zach Top carries himself
            differently.
          </span>

          <div>
            There’s a sense that the music is supposed to speak first. And when
            artists trust their work enough to let it breathe, people notice.
            Because confidence becomes far more believable when it doesn’t
            constantly announce itself. That’s part of what makes him
            compelling. He doesn’t feel like he’s trying to convince people he
            belongs. He simply acts like someone who already understands where
            he stands.
          </div>
        </div>

        <div className="philosophy-img">
          <img src={image} />
        </div>
      </div>
    </section>
  );
}
