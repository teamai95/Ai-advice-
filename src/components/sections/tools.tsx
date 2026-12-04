import { toolLogos } from "@/content/icons";
import { home } from "@/content/home";

export function Tools() {
  return (
    <div className="logos">
      <div className="wrap">
        <p>Built on tools you already trust</p>
        <div className="marq">
          <div className="track" id="logos">
            {home.tools.map((name) => (
              <span key={name}>
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  {toolLogos[name]}
                </svg>
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
