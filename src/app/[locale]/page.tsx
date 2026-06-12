import type PageProps from "next";
import { notFound } from "next/navigation";
import { getMessages, hasLocale } from "@/lib/i18n";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Servicios from "@/components/Servicios";
import Nosotros from "@/components/Nosotros";
import Portfolio from "@/components/Portfolio";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;

  if (!hasLocale(locale)) notFound();

  const messages = getMessages(locale);

  return (
    <main>
      <Header locale={locale} messages={messages.nav} />
      <Hero messages={messages.hero} />
      <Servicios messages={messages.servicios} />
      <Nosotros messages={messages.nosotros} />
      <Portfolio messages={messages.portfolio} />
      <Contacto messages={messages.contacto} />
      <Footer locale={locale} messages={messages.footer} />
    </main>
  );
}
