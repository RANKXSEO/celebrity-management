import ContactForm from "./ContactForm";
import AuditSteps from "./AuditSteps";

const ContactSection = () => (
  <section id="contact" className="py-[clamp(56px,7vw,100px)] bg-background" aria-labelledby="contact-title">
    <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_1.35fr] gap-10 lg:gap-16">
      <div>
        <h2 id="contact-title" className="section-title">Request a confidential reputation audit</h2>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">Tell us what is going on. You do not need to share sensitive details yet.</p>
        <AuditSteps />
      </div>
      <ContactForm />
    </div>
  </section>
);

export default ContactSection;
