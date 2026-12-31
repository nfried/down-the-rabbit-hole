import { Suspense, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  HashRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
  useSearchParams,
} from "react-router-dom";
import catalog from "virtual:catalog";
import { Entries, Label } from "./Entries";
import rabbit from "./rabbit.svg";
import "@fontsource-variable/source-serif-4";
import "@fontsource-variable/source-sans-3";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./style.css";

const name = "Down the Rabbit Hole";
const topics = [...new Set(catalog.flatMap((e) => e.topics))].sort();
const navigation = ["Home", "Investigations", "Topics", "About"];
function Nav() {
  return (
    <nav>
      {navigation.map((n) => (
        <NavLink key={n} to={n === "Home" ? "/" : "/" + n.toLowerCase()}>
          {n}
        </NavLink>
      ))}
    </nav>
  );
}
function Home() {
  const active = catalog.filter((e) => e.status !== "Archived");
  const featured = active.find((e) => e.featured);
  const rest = active.filter((e) => e !== featured).slice(0, 5);
  return (
    <>
      <div className="intro">
        <h1>{name}</h1>
        <p>
          An ongoing collection of questions, investigations, and interesting
          things I stumbled upon.
        </p>
      </div>
      {featured && (
        <Link className="feature" to={"/investigations/" + featured.slug}>
          {featured.coverImage && <img alt="" src={featured.coverImage} />}
          <div>
            <Label entry={featured} />
            <h2>{featured.title}</h2>
            <p>{featured.description}</p>
            <strong>Explore investigation &nbsp;&rarr;</strong>
          </div>
        </Link>
      )}
      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2>Investigations</h2>
          <Link className="more" to="/investigations">
            View all &nbsp;&rarr;
          </Link>
        </div>
        {rest.length ? (
          <Entries items={rest} />
        ) : (
          <p>
            {featured
              ? "More investigations will appear here."
              : "New investigations will appear here as they are published."}
          </p>
        )}
      </section>
    </>
  );
}
function Archive() {
  const [params, setParams] = useSearchParams();
  const topic = params.get("topic") ?? "";
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState("Newest first");
  const items = catalog
    .filter(
      (e) =>
        (!topic || e.topics.includes(topic)) &&
        (e.title + " " + e.description)
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) => {
      const x = a.publicationDate ?? a.lastUpdated,
        y = b.publicationDate ?? b.lastUpdated;
      if (!x || !y) return x ? -1 : y ? 1 : a.title.localeCompare(b.title);
      return x.localeCompare(y) * (order === "Newest first" ? -1 : 1);
    });
  return (
    <>
      <h1>Investigations</h1>
      {catalog.length ? (
        <>
          <div className="filters grid gap-5 md:grid-cols-[2fr_1fr_1fr]">
            <label>
              Search
              <input
                type="search"
                value={query}
                placeholder="Search titles and descriptions"
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <label>
              Topic
              <select
                value={topic}
                onChange={(e) =>
                  setParams(e.target.value ? { topic: e.target.value } : {})
                }
              >
                <option value="">All topics</option>
                {topics.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label>
              Sort by date
              <select value={order} onChange={(e) => setOrder(e.target.value)}>
                <option>Newest first</option>
                <option>Oldest first</option>
              </select>
            </label>
          </div>
          <div aria-live="polite">
            {items.length ? (
              <Entries items={items} />
            ) : (
              <p>
                No matching investigations.{" "}
                <button
                  onClick={() => {
                    setQuery("");
                    setParams({});
                  }}
                >
                  Clear filters
                </button>
              </p>
            )}
          </div>
        </>
      ) : (
        <p>No investigations have been published yet.</p>
      )}
    </>
  );
}
function Topics() {
  return (
    <>
      <h1>Topics</h1>
      {topics.length ? (
        topics.map((t) => (
          <Link
            key={t}
            className="flex items-center justify-between border-t border-black/20 py-5"
            to={"/investigations?topic=" + encodeURIComponent(t)}
          >
            <h3>{t}</h3>
            <span>
              {catalog.filter((e) => e.topics.includes(t)).length} &rarr;
            </span>
          </Link>
        ))
      ) : (
        <p>Topics will appear with the first published investigation.</p>
      )}
    </>
  );
}
function About() {
  return (
    <article>
      <h1>About</h1>
      <p className="lead">
        I started Down the Rabbit Hole to give my passing questions a place to
        go.
      </p>
      <p>
        Sometimes it starts with a detail on a basketball court. Other times
        it&rsquo;s a name on an old map. I follow the question through whatever
        records, numbers, or stories I can find.
      </p>
      <p>
        Some entries are quick detours. Others take months of digging. I share
        how I looked, what I learned, and what I still can&rsquo;t explain.
      </p>
    </article>
  );
}
function Site() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.querySelector("main")?.focus({ preventScroll: true });
  }, [pathname]);
  return (
    <>
      <header>
        <Link className="brand" to="/">
          <img src={rabbit} alt="" />
          {name}
        </Link>
        <Nav />
      </header>
      <main tabIndex={-1}>
        <Suspense fallback={<p>Loading investigation...</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/investigations" element={<Archive />} />
            <Route path="/topics" element={<Topics />} />
            <Route path="/about" element={<About />} />
            {catalog.map(({ slug, Article }) => (
              <Route
                key={slug}
                path={"/investigations/" + slug}
                element={<Article />}
              />
            ))}
            <Route
              path="*"
              element={
                <>
                  <h1>Page not found</h1>
                  <Link className="more" to="/investigations">
                    Browse investigations
                  </Link>
                </>
              }
            />
          </Routes>
        </Suspense>
      </main>
      <footer>
        <span>
          &copy; {new Date().getFullYear()} {name}
        </span>
        <Nav />
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <Site />
  </HashRouter>,
);
