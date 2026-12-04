import { home } from "@/content/home";

export function StackBar() {
  return (
    <div className="stackbar">
      <span className="sl">Our stack</span>
      <div className="sdiv" />
      <div className="sg">
        {home.stack.map((s) => (
          <span key={s.name}>
            <i style={{ background: s.color }} />
            {s.name}
          </span>
        ))}
      </div>
    </div>
  );
}
