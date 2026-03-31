import { useParams } from "react-router-dom";
import { getContributorBySlug } from "../utils/dataLayer";
import DOMPurify from "dompurify";

function ContributorPage() {
  const { slug } = useParams();
  const contributor = getContributorBySlug(slug!);

  if (!contributor) return <div>Not Found</div>;

  return (
    <div>
      <h1>{contributor.title}</h1>
      <p>GitHub: {contributor.attributes.github}</p>

      <div
        dangerouslySetInnerHTML={{
          __html: DOMPurify.sanitize(contributor.html),
        }}
      />
    </div>
  );
}

export default ContributorPage;