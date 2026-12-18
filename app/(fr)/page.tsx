import Site from "@/components/Site";
import { jsonLd } from "@/lib/jsonld";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd("fr")) }} />
      <Site lang="fr" />
    </>
  );
}
