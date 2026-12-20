import Image from "next/image";

export default function PageBanner({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-banner">
      <Image
        className="page-banner-bg"
        src="/images/madurai-kitchen-banner.webp"
        alt="CookOnStay traditional Madurai kitchen illustration"
        fill
        preload
        quality={95}
        sizes="100vw"
      />
      <div className="page-banner-scrim" aria-hidden="true" />
      <div className="container page-banner-inner">
        <div className="page-banner-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </div>
    </section>
  );
}
