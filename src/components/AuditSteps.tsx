const steps = [
  ["You write or call", "Name, main links and how urgent it is. An NDA can come first."],
  ["We check what people find", "Google, Wikipedia, Knowledge Panel, AI answers and social profiles."],
  ["You get a clear answer", "What can be removed, what can be corrected, what can only be outranked, and what it would cost."],
];

const AuditSteps = () => (
  <ol className="mt-8 space-y-5">
    {steps.map(([title, text], i) => (
      <li key={title} className="grid grid-cols-[2rem_1fr] gap-3">
        <span className="text-2xl font-extrabold leading-none text-accent" aria-hidden="true">{i + 1}</span>
        <div><p className="font-semibold">{title}</p><p className="mt-0.5 text-muted-foreground">{text}</p></div>
      </li>
    ))}
  </ol>
);

export default AuditSteps;
