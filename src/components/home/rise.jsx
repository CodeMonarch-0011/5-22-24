import "../../styles/home.css";
import image from "/images/zach-t.webp";

export function Rise() {
  return (
    <section className="rise">
      <span className="rise-hdr">🎶 A Voice That Doesn’t Chase Attention</span>

      <div className="rise-main">
        <div className="rise-txt">
          <span>
            Some voices are designed to impress. Others are designed to
            communicate.
          </span>

          <span>
            Zach Top’s voice feels like the second kind. <br />
            There’s warmth in it. Texture in it. Patience in it. <br />
            It doesn’t sound rushed. It doesn’t sound overproduced. It doesn’t
            sound like it’s trying to overpower the listener.
          </span>

          <span>Instead, it pulls people closer.</span>

          <span>
            Like someone sitting across from you telling a story they actually
            lived.
          </span>

          <span>
            And maybe that’s why his music lands differently for so many people.
          </span>

          <span>Because it doesn’t feel distant. It feels human.</span>
        </div>

        <div className="rise-main-img">
          <img src={image} />
        </div>
      </div>
    </section>
  );
}
