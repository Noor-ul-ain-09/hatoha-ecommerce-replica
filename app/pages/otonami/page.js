export default function OtonamiPage() {
 const plans = [
  {title:"Special Lesson on the Basics of Japanese Tea",description:"Foundation and Advanced Courses at EnCounter in Nihonbashi. Learn how water temperature, tea leaves and brewing techniques shape the flavour of Japanese tea.",href:"https://otonami.jp/"},
  {title:"Seasonal Fine Tea and Nihonbashi Delicacies Pairing Course",description:"A seasonal pairing experience featuring carefully selected Japanese teas and delicacies from Nihonbashi.",href:"https://otonami.jp/experiences/encounter-hatoha-2pairing/"}
 ];
 return <main className="info-page experience-detail-page"><section className="info-content narrow">
  <p className="eyebrow">EXPERIENCES · JAPANESE USERS</p><h1>OTONAMI</h1>
  <img className="info-feature-image" src="/images/japanese-tea-experiences.jpg" alt="Japanese tea experience by HATOHA"/>
  <p>At HATOHA, we offer experience plans and workshops led by Japanese tea specialists. You can book through OTONAMI below, or we can propose an original experience plan tailored to you.</p>
  <h2>HATOHA experience plans at EnCounter by OTONAMI</h2>
  {plans.map(plan=><article className="experience-plan" key={plan.title}><h3>{plan.title}</h3><p>{plan.description}</p><a className="outline-link" href={plan.href} target="_blank" rel="noopener noreferrer">DETAILS &amp; RESERVATIONS →</a></article>)}
  <section className="experience-contact"><h2>Original Japanese Tea Experiences &amp; Workshops</h2><p>We can propose an original experience tailored to your preferred activities, group size and budget, including events and corporate groups. Please contact us to discuss your requirements.</p><a className="outline-link" href="/pages/contact">CONTACT HATOHA →</a></section>
 </section></main>;
}
