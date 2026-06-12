import type LayoutProps from "next";

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  return (
    <div lang={locale}>
      {children}
    </div>
  );
}
