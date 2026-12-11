const INDEX_ROWS = [
  {
    num: "01",
    name: "Syllabus Ledger",
    spec: "Not started → In progress → Not revised → Revised across 624 CBSE chapters.",
  },
  {
    num: "02",
    name: "Sample Papers",
    spec: "Delhi DoE and official papers filtered to your stream, with a 3-hour timer.",
  },
  {
    num: "03",
    name: "PDF Vault",
    spec: "Private storage up to 15 MB per file. Scanned PDFs open cleanly offline.",
  },
  {
    num: "04",
    name: "Ask Temper",
    spec: "BM25 + N-gram search returns exact page excerpts—or nothing when unsure.",
  },
  {
    num: "05",
    name: "Workspace Widgets",
    spec: "Notion-style task list, focus timer, revision queue, pace math, and score log.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
      <div className="border-t border-[#2d2a25]">
        {INDEX_ROWS.map((row) => (
          <div
            key={row.num}
            className="grid gap-2 border-b border-[#2d2a25] py-5 sm:grid-cols-[72px_220px_1fr] sm:items-baseline"
          >
            <span className="font-mono text-[11px] text-[#c96a4b]">
              {row.num}
            </span>
            <h2 className="font-serif text-xl text-[#f0eae0]">{row.name}</h2>
            <p className="text-sm text-[#beb6a8]">{row.spec}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
