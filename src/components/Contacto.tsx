interface Props {
  messages: {
    title: string;
    subtitle: string;
    form: {
      name: string;
      email: string;
      message: string;
      submit: string;
      placeholder_name: string;
      placeholder_email: string;
      placeholder_message: string;
    };
    info: {
      location: string;
      email: string;
    };
  };
}

const MapPinIcon = () => (
  <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const MailIcon = () => (
  <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M22 4l-10 8L2 4" />
  </svg>
);

export default function Contacto({ messages }: Props) {
  return (
    <section id="contacto" className="py-20 sm:py-28 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            {messages.title}
          </h2>
          <p className="text-lg text-secondary/80">{messages.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  {messages.form.name}
                </label>
                <input
                  type="text"
                  placeholder={messages.form.placeholder_name}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-colors text-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  {messages.form.email}
                </label>
                <input
                  type="email"
                  placeholder={messages.form.placeholder_email}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-colors text-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  {messages.form.message}
                </label>
                <textarea
                  rows={5}
                  placeholder={messages.form.placeholder_message}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-colors text-primary resize-none"
                />
              </div>
              <button
                type="button"
                className="w-full bg-gold text-primary font-semibold py-3 rounded-xl hover:bg-yellow-400 transition-colors"
              >
                {messages.form.submit}
              </button>
            </form>
          </div>

          <div className="flex flex-col justify-center gap-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent/30 flex items-center justify-center shrink-0">
                <MapPinIcon />
              </div>
              <div>
                <h4 className="font-semibold text-primary mb-1">Ubicación</h4>
                <p className="text-secondary/70 text-sm">
                  {messages.info.location}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent/30 flex items-center justify-center shrink-0">
                <MailIcon />
              </div>
              <div>
                <h4 className="font-semibold text-primary mb-1">Email</h4>
                <a
                  href={`mailto:${messages.info.email}`}
                  className="text-secondary/70 text-sm hover:text-gold transition-colors"
                >
                  {messages.info.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
