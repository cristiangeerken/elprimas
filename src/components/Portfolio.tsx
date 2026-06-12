interface Props {
  messages: {
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      category: string;
      desc: string;
    }>;
  };
}

const bgColors = [
  "from-primary to-secondary",
  "from-secondary to-accent",
  "from-gold to-orange",
  "from-coral to-violet",
];

export default function Portfolio({ messages }: Props) {
  return (
    <section id="portfolio" className="py-20 sm:py-28 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {messages.title}
          </h2>
          <p className="text-lg text-accent/80">{messages.subtitle}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {messages.items.map((item, i) => (
            <div
              key={item.title}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] shadow-lg"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${bgColors[i]} opacity-80 group-hover:opacity-100 transition-opacity`}
              />
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-2">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-white/70">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
