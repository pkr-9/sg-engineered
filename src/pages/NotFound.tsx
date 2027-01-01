import { missingPage } from "@/data/pages";
import { usePageSeo } from "@/lib/seo";

export function PageUnavailable() {
  return (
    <section className="shell-width flex min-h-screen flex-col items-center justify-center gap-5">
      <h1 className="text-3xl font-semibold">This page couldn’t load</h1>
      <p>Reload to open the page directly.</p>
      <button type="button" className="font-semibold text-primary underline" onClick={() => location.reload()}>
        Reload page
      </button>
    </section>
  );
}

const NotFound = () => {
  usePageSeo(missingPage);
  return (
    <section className="flex min-h-[75vh] items-center justify-center px-5 pt-24">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Page not found</p>
        <a href="/" className="text-primary underline hover:text-primary/90">
          Return to Home
        </a>
      </div>
    </section>
  );
};

export default NotFound;
