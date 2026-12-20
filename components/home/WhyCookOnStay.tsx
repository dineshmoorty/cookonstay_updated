import Reveal from "@/components/common/Reveal";

const values = [
  {
    title: "Made with Homestyle Care",
    copy: "Prepared in small batches with clean kitchen practices and zero artificial preservatives or soda.",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
      >
        <path d="M12 21s-7-4.4-9-9.2C1.2 7.8 4.4 4 8.2 4c2 0 3.2 1 3.8 2 .6-1 1.8-2 3.8-2C19.6 4 22.8 7.8 21 11.8 19 16.6 12 21 12 21Z" />
      </svg>
    ),
  },
  {
    title: "Honest Madurai Flavours",
    copy: "Traditional recipes—from temple-style puliyodharai to comforting ghee ven pongal.",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
      >
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 10v10h14V10" />
      </svg>
    ),
  },
  {
    title: "Seamless Takeaway Flexibility",
    copy: "No delivery waits—pre-book your slot and pay Online or via Cash on Takeaway (COT) at pickup.",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
];

export default function WhyCookOnStay() {
  return (
    <section
      className="section-block why-band"
      aria-labelledby="why-title"
    >
      <div className="container">
        <div className="why-grid">
          <Reveal>
            <p className="eyebrow">The CookOnStay Promise</p>
            <h2 id="why-title" className="section-title">
              Good food brings{" "}
              <em style={{ color: "var(--maroon)", fontStyle: "italic" }}>
                comfort home.
              </em>
            </h2>
            <p className="section-subtitle" style={{ maxWidth: "46ch" }}>
              We focus on familiar taste, crisp hygiene, and simple takeaway
              pickup so anyone staying in Madurai can enjoy wholesome homemade
              food every day.
            </p>
          </Reveal>

          <div className="value-cards">
            {values.map((value, idx) => (
              <Reveal key={value.title} delay={idx * 70}>
                <article className="value-card">
                  <div className="value-icon-box" aria-hidden="true">
                    {value.icon}
                  </div>
                  <div>
                    <h3>{value.title}</h3>
                    <p>{value.copy}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
