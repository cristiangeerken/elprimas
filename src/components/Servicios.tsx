interface Props {
  messages: {
    title: string;
    subtitle: string;
    items: Array<{ title: string; desc: string }>;
  };
}

const svgIcons = [
  // Share / network
  <svg key="0" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 6a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /><path d="M3 18a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /><path d="M3 6a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /><path d="M7 6l10 6" /><path d="M7 18l6 -3.6" />
  </svg>,
  // Robot / AI
  <svg key="1" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 5h12a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2" /><path d="M9 3v4" /><path d="M15 3v4" /><path d="M9 12h6" /><path d="M9 16h4" /><circle cx="9" cy="9" r=".5" fill="currentColor" /><circle cx="15" cy="9" r=".5" fill="currentColor" />
  </svg>,
  // Code / Web
  <svg key="2" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 12l-4 -4l4 -4" /><path d="M15 12l4 -4l-4 -4" /><path d="M3 20h18" /><path d="M12 16l-3 4" /><path d="M12 16l3 4" />
  </svg>,
  // Video / play
  <svg key="3" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" /><path d="M10 9l5 3l-5 3z" />
  </svg>,
];

export default function Servicios({ messages }: Props) {
  return (
    <section id="servicios" className="py-20 sm:py-28 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            {messages.title}
          </h2>
          <p className="text-lg text-secondary/80">{messages.subtitle}</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-8">
          {messages.items.map((item, i) => (
            <div
              key={item.title}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-transparent hover:border-gold/30"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                <div className="text-primary group-hover:text-gold transition-colors">
                  {svgIcons[i]}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">
                {item.title}
              </h3>
              <p className="text-secondary/70 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
