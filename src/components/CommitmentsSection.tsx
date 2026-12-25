import { Link } from "react-router-dom";

const items = [
  { title: "NDA before details", text: <>You can have an agreement signed before you name a single link. A manager or lawyer can speak for you.</> },
  { title: "Written plan and price first", text: <>Each link gets a route, a reason and a cost on paper. Work starts when you approve it.</> },
  { title: "No promised deletions", text: <>Nobody can guarantee what Google or an editor decides. <Link to="/reviews" className="text-link">How to check any agency's claims</Link>, ours included.</> },
];

const CommitmentsSection = () => (
  <section className="border-b border-border" aria-label="What you can rely on">
    <div className="wrap grid md:grid-cols-3 md:divide-x divide-border">
      {items.map((i) => (
        <div key={i.title} className="py-6 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 border-b last:border-b-0 md:border-b-0 border-border">
          <h2 className="text-xl">{i.title}</h2>
          <p className="mt-2 text-muted-foreground leading-relaxed">{i.text}</p>
        </div>
      ))}
    </div>
  </section>
);

export default CommitmentsSection;
