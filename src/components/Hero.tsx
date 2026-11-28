import { HandsStage } from './HandsStage'
import { Nav } from './Nav'

export function Hero() {
  return (
    <section id="top" className="relative h-544 w-full bg-white">
      <HandsStage />
      <Nav />

      <div className="absolute inset-x-0 top-0 z-10 text-center">
        <h1 className="absolute inset-x-0 top-89 font-serif fs-65 leading-61 font-normal tracking-[0.005em] [font-variation-settings:'opsz'_24] whitespace-nowrap text-[#0c0c0c]">
          Forge trust,
          <br />
          drive results.
        </h1>

        <p className="absolute inset-x-0 top-228 fs-10.75 leading-16 whitespace-nowrap text-[#707070]">
          Intelligent AI agents designed for today&apos;s lending
          <br />
          companies — software that manages every borrower
          <br />
          touchpoint via phone, text, and email.
        </p>

        <a
          href="#how-we-help"
          className="absolute top-301 left-466 flex h-32 w-93 items-center justify-center radius-6 bg-[#181818] fs-10.5 font-medium whitespace-nowrap text-white"
        >
          Get Started
        </a>
      </div>
    </section>
  )
}
