import "../../styles/home.css";
import image from "/images/Zach-Top-MAIN.webp";

export function Legacy() {
  return (
    <section className="legacy" id="legacy">
      <span className="legacy-hdr">🌄 Music That Feels Like a Place</span>

      <div className="legacy-main">
        <div className="legacy-main-txt">
          <span>
            Some songs are catchy. Some songs create atmosphere. And Zach’s
            music often feels atmospheric in the best way.
          </span>

          <div>
            Like driving with the windows down late at night. Like fading
            sunlight over empty roads. Like conversations that matter more
            because they’re happening quietly.
          </div>

          <span>
            There’s scenery inside the sound. <br />
            Not because it’s overdescribed— but because it leaves room for
            people to place themselves inside it. <br />
            That’s a rare skill. The ability to make listeners feel like the
            music belongs to their own memories.
          </span>
        </div>

        <div className="legacy-img">
          <img src={image} />
        </div>
      </div>
    </section>
  );
}
