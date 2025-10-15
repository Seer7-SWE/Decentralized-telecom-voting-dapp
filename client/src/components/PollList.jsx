import React from "react";
import Poll from "./Poll";

export default function PollList({ polls, token, onVoted }) {
  if (!polls || polls.length === 0) return <div>No polls yet</div>;
  return (
    <div>
      {polls.map(p => <Poll key={p.id} poll={p} token={token} onVoted={onVoted} />)}
    </div>
  );
}
