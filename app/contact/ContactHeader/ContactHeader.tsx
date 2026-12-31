"use client";

const ContactHeader = () => {
  return (
    <section className="border-b border-border-warm bg-cream pt-32 pb-14 px-4 sm:pt-40 sm:pb-20 text-left">
      <div className="mx-auto max-w-7xl">
        <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-warm">
          <span className="h-px w-8 bg-marigold" /> Maldonite <span className="text-marigold">/</span> Start a conversation
        </p>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <h1 className="max-w-4xl font-heading text-5xl font-bold leading-[0.98] tracking-[-0.05em] text-dark sm:text-7xl lg:text-[6rem]">
            Let&rsquo;s make something <span className="text-marigold">matter.</span>
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-muted-warm lg:justify-self-end">
            From first idea to launch and beyond, tell us what you&rsquo;re building and we&rsquo;ll help find the right next step.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactHeader;
