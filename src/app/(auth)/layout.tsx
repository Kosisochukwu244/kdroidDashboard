export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(110% 80% at 85% 0%, #fbe7b0 0%, rgba(251,231,176,0) 45%), " +
            "radial-gradient(110% 90% at 10% 100%, #cfe3c4 0%, rgba(207,227,196,0) 55%), " +
            "linear-gradient(180deg, #fbf8f1 0%, #f2ebdd 100%)",
        }}
      />
      {children}
    </main>
  );
}
