export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-8 py-24">
      <p className="text-sm uppercase tracking-[0.2em] text-accent">Locus</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
        Context without the thrash.
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
        A mobile agent layer over Slack, GitHub, Jira, Email, and Notion — so
        switching jobs and projects costs less attention.
      </p>
    </main>
  );
}
