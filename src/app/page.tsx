export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      <h1 className="text-5xl font-bold font-mono text-accent-blue mb-4">
        Retro Game Base
      </h1>
      <p className="text-xl text-text-muted text-center max-w-xl">
        Колекція класичних ігор, відтворених у браузері.
        Від Conway&apos;s Game of Life (1970) до сьогодні.
      </p>
      <div className="mt-10 flex gap-4">
        <a
          href="/games"
          className="px-6 py-3 bg-accent-blue text-bg font-semibold rounded-lg
                     hover:opacity-90 transition-opacity"
        >
          Грати
        </a>
        <a
          href="/blog"
          className="px-6 py-3 border border-border text-text rounded-lg
                     hover:border-accent-blue hover:text-accent-blue transition-colors"
        >
          Блог
        </a>
      </div>
    </main>
  );
}