interface Props {
  messages: {
    title: string;
    subtitle: string;
    cta: string;
  };
}

export default function Hero({ messages }: Props) {
  return (
    <section
      id="inicio"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover blur-sm scale-110"
      >
        <source
          src="https://res.cloudinary.com/dtw9ukfpk/video/upload/v1781287900/Hero_csue49.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-primary/60" />

      <div className="relative z-10 text-center text-white px-4 max-w-3xl">
        <img
          src="https://res.cloudinary.com/dtw9ukfpk/image/upload/v1781286582/El_prisma_i8t7gf.png"
          alt="El Prisma"
          className="h-20 sm:h-24 w-auto mx-auto mb-8"
        />
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          {messages.title}
        </h1>
        <p className="text-lg sm:text-xl mb-10 text-accent/90">
          {messages.subtitle}
        </p>
        <a
          href="#servicios"
          className="inline-block bg-gold text-primary font-semibold px-8 py-3 rounded-full text-lg hover:bg-yellow-400 transition-colors"
        >
          {messages.cta}
        </a>
      </div>
    </section>
  );
}
