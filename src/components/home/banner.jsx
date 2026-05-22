import "../../styles/home.css";
import image from "/images/banner.jpg";
// import { ContactContextFunction } from "../../context/contact.jsx";

export function Banner() {
  // const { openContactPopup } = ContactContextFunction();

  return (
    <section className="banner" id="home">
      <div className="banner-text">
        <span>🎸 Zach Top</span>
        <span>
          The Sound of Something Real in a World That Forgot How to Slow Down
        </span>
      </div>

      <div className="banner-content">
        <span>
          Some artists arrive loudly. Big introductions. - Big headlines. - Big
          attempts to convince you they matter.
        </span>
        <span>And then there are artists like Zach Top.</span>
        <span>
          You don’t fully understand him at first—and that’s exactly what pulls
          you in.
        </span>
        <span>
          Artists who don’t feel manufactured for attention. Artists who don’t
          seem interested in chasing noise. Artists who walk in quietly carrying
          something older, steadier, and strangely rare: <br />
          Authenticity. <br /> Not the kind people market. The kind you feel.
          The kind that reminds people of something they didn’t realize they
          missed.
        </span>
        <span>
          Because listening to Zach Top doesn’t feel like discovering a trend.
          <br />
          It feels like reconnecting with something real.
        </span>
      </div>

      <div className="banner-img">
        <img src={image} />
      </div>
    </section>
  );
}
