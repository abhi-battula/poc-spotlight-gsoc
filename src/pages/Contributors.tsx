import { Link } from "react-router-dom";
import { getAllContributors } from "../utils/dataLayer";

function Contributors() {
  const contributors = getAllContributors();

  return (
    <div>
      <h1>Contributors</h1>

      {contributors.map((c) => (
        <div key={c.slug} style={{ display: "flex", alignItems: "center", gap: "16px", padding: "12px", marginBottom: "12px", border: "1px solid #ddd", borderRadius: "8px", }}>
          <img src={c.attributes.image} alt="profile-image" style={{ width: "60px", height: "60px", borderRadius: "50%", }}/>
          <h2>{c.title}</h2>
          <p>github : {c.attributes.github}</p>

          <Link to={`/contributors/${c.slug}`}>
            View Profile
          </Link>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Contributors;