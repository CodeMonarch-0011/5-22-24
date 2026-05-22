import "../../styles/home.css";
import image from "/images/zachy.webp";

export function Biography() {
  return (
    <section className="biography" id="about">
      <span className="biography-hdr">🌾 More Than Nostalgia</span>

      <div className="biography-txt">
        <div>
          <span>
            A lot of people hear Zach Top for the first time and immediately
            think about another era.
          </span>

          <span>
            Classic country. Open highways. <br />
            Small-town bars with neon lights flickering against wood walls.
            Songs that sounded lived-in instead of assembled.
          </span>

          <span>
            But what makes Zach interesting isn’t that he sounds old-fashioned.
          </span>

          <span>
            It’s that he sounds honest in a time when honesty has become
            surprisingly uncommon. There’s a difference. <br />
            Because nostalgia alone fades quickly. But sincerity? That lasts.
          </span>

          <span>
            And Zach carries sincerity in a way that never feels forced.
          </span>
          <span>
            Not performative. Not polished into perfection. <br />
            Not trying too hard to prove “real country.”
          </span>

          <span>
            Just naturally connected to the roots of the music itself. And
            people can hear that immediately. Even if they can’t fully explain
            why.
          </span>
        </div>

        <div className="biography-txt-img">
          <img src={image} />
        </div>
      </div>
    </section>
  );
}
