import "../../styles/home.css";
import { ContactContextFunction } from "../../context/contact.jsx";

export function LookingAhead() {
  const { openContactPopup } = ContactContextFunction();

  return (
    <section className="looking-ahead">
      <span className="looking-ahead-hdr">
        🔚 Not Hype — Something Heavier Than That
      </span>

      <span>
        If you’ve made it this far, then you probably already understand the
        appeal. This isn’t about trends. It isn’t about algorithms. It isn’t
        about trying to manufacture mystery or perfection. <br /> <br />
        It’s about presence.
      </span>

      <span>
        About someone who reminds people what country music feels like when it
        comes from somewhere genuine. A voice that doesn’t rush. A style that
        doesn’t beg for attention. An energy that feels steady in a world
        constantly trying to move faster.
      </span>

      <span>
        Zach Top doesn’t feel like an artist trying to become something. He
        feels like someone already rooted in who he is. And maybe that’s exactly
        why people keep listening. Because long after the noise fades— real
        always finds a way to stay. Zach Top isn’t just part of the story. In a
        lot of ways… He is the reason you stay to the end.
      </span>

      <button onClick={openContactPopup}>Get in Touch</button>
    </section>
  );
}
