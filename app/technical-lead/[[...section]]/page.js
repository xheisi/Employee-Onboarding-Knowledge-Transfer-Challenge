import { TL_VIEWS } from "@/components/views/tlViews";

export default function TechnicalLeadSectionPage({ params }) {
  const section = params.section || [];
  const key = section[0] || "dashboard";
  const id = section[1];
  const View = TL_VIEWS[key];

  if (!View) {
    return (
      <section>
        <h1 className="text-2xl font-bold text-slate-900">Page not found</h1>
        <p className="mt-2 text-sm text-slate-600">Unknown Technical Lead section: {key}</p>
      </section>
    );
  }

  return <View id={id} />;
}
