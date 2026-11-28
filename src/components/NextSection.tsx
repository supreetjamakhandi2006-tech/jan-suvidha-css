const FEATURES = ['Multichannel', 'Integrated', 'Auditable'] as const

export function NextSection() {
  return (
    <section
      id="how-we-help"
      aria-labelledby="how-we-help-heading"
      className="relative ml-108 h-244 w-808 radius-t-8 border border-[#f2f2f2] bg-white"
    >
      <p className="absolute top-46 left-32 fs-7.5 leading-10 tracking-[0.2em] text-[#aaa] uppercase">
        How do we help?
      </p>

      <h2
        id="how-we-help-heading"
        className="absolute top-69 left-32 font-serif fs-26.25 leading-26 font-normal [font-variation-settings:'opsz'_24] whitespace-nowrap text-[#101010]"
      >
        Dialogues that
        <br />
        spark progress
      </h2>

      <p className="absolute top-71 left-424 w-350 fs-10 leading-16 text-[#6b6b6b]">
        Conversational AI made for compliant financial organizations. Agents that carry a real
        dialogue, tie into the tools you use, and document their actions.
      </p>

      <div className="absolute top-145 left-32 h-px w-743 bg-[#f2f2f2]" />

      <ul className="absolute top-173 left-32 flex gap-7">
        {FEATURES.map((feature, index) => (
          <li
            key={feature}
            className="flex h-36 w-243 items-center bg-[#f3f3f3] px-16 fs-10 whitespace-nowrap"
          >
            <span className="text-[#b3b3b3]">{`0${index + 1}`}</span>
            <span aria-hidden="true" className="mx-5 text-[#b3b3b3]">
              /
            </span>
            <span className="font-medium text-[#1a1a1a]">{feature}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 10 8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="ml-auto h-6 w-8 text-[#b3b3b3]"
            >
              <path d="M0.5 4h9M6.5 1l3 3-3 3" />
            </svg>
          </li>
        ))}
      </ul>
    </section>
  )
}
