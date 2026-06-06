import { ButtonLink } from "@/components/ButtonLink";

export default function NotFound() {
  return (
    <section className="bg-wind-ice py-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-bold uppercase text-wind-green">404</p>
        <h1 className="mt-4 text-4xl font-bold text-wind-navy">Page not found</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          The page you are looking for may have moved or no longer exists.
        </p>
        <ButtonLink className="mt-8" href="/">
          Return Home
        </ButtonLink>
      </div>
    </section>
  );
}
