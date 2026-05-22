import "../../styles/home.css";
import { ContactContextFunction } from "../../context/contact.jsx";
// import image from "/images/img-8.webp";

export function PersonalLife() {
  const { openContactPopup } = ContactContextFunction();

  return (
    <section className="personal-life">
      <span className="personal-life-hdr">🧠 The Old-Soul Energy</span>
      <div className="personal-life-txt">
        <span>
          There’s something undeniably old-souled about Zach Top. Not in a
          gimmicky way.
        </span>

        <span>
          Not in a “born in the wrong generation” kind of performance. But in
          the way he carries emotion. <br />
          The way the music breathes instead of rushing. The way moments are
          allowed to sit. The way stories unfold naturally instead of being
          pushed toward hooks every ten seconds.
        </span>

        <span>
          That kind of pacing feels almost rebellious now. Because modern
          attention spans move fast. But Zach’s music asks people to slow down.
          To actually listen. To feel. To remember. And strangely enough, that
          slower energy often becomes more powerful than anything loud ever
          could.
        </span>

        <button onClick={openContactPopup}>Get in Touch</button>
      </div>
    </section>
  );
}
