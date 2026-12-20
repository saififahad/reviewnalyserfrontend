import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      {/* Left Side */}
      <section className="relative hidden min-h-screen lg:block">
        <Image
          src="/images/auth-left-panel.webp"
          alt="AI Review Analyzer dashboard illustration and product highlights"
          fill
          priority
          sizes="50vw"
          className="object-cover object-top"
        />
      </section>

      {/* Right Side */}
      <section className="flex min-h-screen items-center justify-center bg-[#f8f7ff] px-5 py-10">
        {children}
      </section>
    </main>
  );
}
