interface Props {
  messages: {
    title: string;
    desc1: string;
    desc2: string;
  };
}

export default function Nosotros({ messages }: Props) {
  return (
    <section id="nosotros" className="py-20 sm:py-28 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              {messages.title}
            </h2>
            <p
              className="text-lg leading-relaxed mb-4 text-accent/90"
              dangerouslySetInnerHTML={{ __html: messages.desc1 }}
            />
            <p
              className="text-lg leading-relaxed text-accent/80"
              dangerouslySetInnerHTML={{ __html: messages.desc2 }}
            />
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <video
              controls
              playsInline
              preload="metadata"
              className="w-full h-auto aspect-video rounded-2xl"
            >
              <source src="https://res.cloudinary.com/dtw9ukfpk/video/upload/v1781287901/Publicidad_fa9hkq.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
