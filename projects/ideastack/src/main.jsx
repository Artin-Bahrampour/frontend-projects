import { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const starterIdeas = [
  { id: 1, title: "5 tiny CSS details that feel premium", channel: "LinkedIn", status: "Draft" },
  { id: 2, title: "Build a focus timer in 30 minutes", channel: "YouTube", status: "Ready" },
  { id: 3, title: "My frontend learning stack", channel: "Newsletter", status: "Published" }
];
const columns = ["Draft", "Ready", "Published"];

function App() {
  const [ideas, setIdeas] = useState(() => JSON.parse(localStorage.getItem("ideastack-ideas")) || starterIdeas);
  const [title, setTitle] = useState("");
  const [channel, setChannel] = useState("LinkedIn");
  const [filter, setFilter] = useState("All");
  useEffect(() => localStorage.setItem("ideastack-ideas", JSON.stringify(ideas)), [ideas]);
  const visibleIdeas = useMemo(() => filter === "All" ? ideas : ideas.filter((idea) => idea.channel === filter), [ideas, filter]);
  const addIdea = (event) => {
    event.preventDefault();
    if (!title.trim()) return;
    setIdeas([{ id: Date.now(), title: title.trim(), channel, status: "Draft" }, ...ideas]);
    setTitle("");
  };
  const moveIdea = (id) => setIdeas(ideas.map((idea) => {
    if (idea.id !== id) return idea;
    return { ...idea, status: columns[(columns.indexOf(idea.status) + 1) % columns.length] };
  }));
  return <main className="app-shell">
    <header><div><p className="eyebrow">PERSONAL CONTENT SYSTEM</p><h1>idea<span>stack</span></h1></div><p className="count">{ideas.length} ideas captured</p></header>
    <section className="hero"><div><p className="eyebrow">MAKE THE NEXT THING</p><h2>Turn loose thoughts into published work.</h2></div><form onSubmit={addIdea}><input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Add a content idea…"/><select value={channel} onChange={(e) => setChannel(e.target.value)}><option>LinkedIn</option><option>YouTube</option><option>Newsletter</option></select><button>Add idea</button></form></section>
    <nav>{["All", "LinkedIn", "YouTube", "Newsletter"].map((item) => <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item}</button>)}</nav>
    <section className="board">{columns.map((column) => <div className="column" key={column}><div className="column-head"><h3>{column}</h3><span>{visibleIdeas.filter((idea) => idea.status === column).length}</span></div>{visibleIdeas.filter((idea) => idea.status === column).map((idea) => <article className="idea" key={idea.id}><span>{idea.channel}</span><h4>{idea.title}</h4><div><button onClick={() => moveIdea(idea.id)}>Move →</button><button className="delete" onClick={() => setIdeas(ideas.filter((item) => item.id !== idea.id))}>×</button></div></article>)}</div>)}</section>
  </main>;
}
createRoot(document.getElementById("root")).render(<App />);
