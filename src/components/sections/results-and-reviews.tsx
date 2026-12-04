import { ProvenResults } from "./proven-results";
import { StackBar } from "./stack-bar";
import { Testimonials } from "./testimonials";

export function ResultsAndReviews() {
  return (
    <ProvenResults>
      <div className="wrap" id="reviews">
        <h2 className="center rt">What Clients Say</h2>
        <Testimonials />
        <StackBar />
      </div>
    </ProvenResults>
  );
}
