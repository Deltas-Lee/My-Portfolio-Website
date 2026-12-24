import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-svh w-full max-w-[1280px] flex-col justify-center px-5 py-32 sm:px-8 lg:px-12">
      <p className="eyebrow mb-6 text-accent-text">404</p>
      <h1 className="font-display text-[clamp(3rem,9vw,7rem)] leading-[0.95] font-semibold tracking-[-0.045em]">
        This page <em className="font-serif font-normal text-accent-large italic">isn&rsquo;t</em> deployed.
      </h1>
      <p className="mt-6 max-w-md text-lg text-mute">The address may have changed, or it never existed.</p>
      <div className="mt-10">
        <ButtonLink href="/">Back to the portfolio</ButtonLink>
      </div>
    </section>
  );
}
