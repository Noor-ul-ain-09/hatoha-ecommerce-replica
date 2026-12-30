import Link from "next/link";
const highlights = [
  {
    title: "Tea Experiences & Workshops",
    text: "HATOHA shares the appeal of Japanese tea through guided brewing lessons, tastings and workshops. These experiences make the knowledge behind each cup approachable and enjoyable.",
    image: "/images/japanese-tea-experiences.jpg",
    imageAlt: "Japanese tea tasting and pairing experience",
    link: "/pages/experience",
    linkText: "EXPLORE TEA EXPERIENCES"
  },
  {
    title: "Tea Products & Creative Development",
    text: "From distinctive tea selections to original packaging and event menus, HATOHA develops ways to bring Japanese tea into everyday life and special occasions.",
    image: "/images/tea-nugui-banner.jpg",
    imageAlt: "HATOHA tea wrapped in traditional tenugui cloth",
    link: "/collections/teabag",
    linkText: "DISCOVER TEA-NUGUI"
  }
];
export default function ConceptPage() {
  return (
    <main className="concept-page">
      <section className="concept-hero">
        <img src="/images/creative-tea.jpg" alt="Creative Tea by HATOHA" />
        <div className="concept-hero-overlay"><h1>Creative Tea</h1><p>Creating a rich, relaxing time with tea.</p></div>
      </section>
      <section className="concept-intro">
        <h2>Creative Tea / Crafting a Rich Time with Tea.</h2>
        <p>The new tea season in Hachijuhachiya brings a vibrant landscape woven by colourful tea fields full of vitality. New flavours and aromas are born by blending different varieties of tea leaves.</p>
        <p>HATOHA was born from a desire to cherish such special moments. By combining innovation with the tradition of Japanese tea and creating unprecedented value and experiences, we deliver surprise and inspiration.</p>
        <p>Through this, we want to connect the culture and industry of Japanese tea to the future. HATOHA creates rich moments with a single cup of tea.</p>
      </section>
      <section className="concept-activities concept-activities-list">
        <h2>Activities of Japanese Tea Shop HATOHA</h2>
        <p className="concept-activities-intro">HATOHA develops a wide range of activities related to Japanese tea, using extensive knowledge of tea and creative skills. We welcome enquiries about tea experiences, product development, workshops and tea-region branding.</p>
        {highlights.map(item => (
          <article className="concept-feature" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <img src={item.image} alt={item.imageAlt} />
            <Link href={item.link}>{item.linkText} <span aria-hidden="true">→</span></Link>
          </article>
        ))}
      </section>
      <section className="concept-contact"><p>For business enquiries and collaborations related to Japanese tea</p><Link href="/pages/contact">CONTACT HATOHA</Link></section>
    </main>
  );
}
