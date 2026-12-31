import { Link } from "react-router-dom";
import type { Metadata } from "./types";
export function Label({ entry: e }: { entry: Metadata }) {
  return (
    <div className="label">
      {e.topics.join(" / ")} <span>{e.status}</span>
    </div>
  );
}
export function Entries({ items }: { items: Metadata[] }) {
  return (
    <ul>
      {items.map((e) => (
        <li key={e.slug}>
          <Link className="row" to={"/investigations/" + e.slug}>
            <Label entry={e} />
            <div>
              <h3>{e.title}</h3>
              <p>{e.description}</p>
            </div>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
