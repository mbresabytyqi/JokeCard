import { useState } from "react";

function JokeCard(joke) {
  const { setup, punchline, onSave, isSaved } = joke;

  //useState  na ndimon me rujt vleren e varablen brenda komponentave
  const [likes, setLikes] = useState(0);
  const [showPunchlines, setShowPunchline] = useState(false);
  // const [show]

  //likes=> vlera aktuale -> 0

  //setLikes e ndryshon vleren
  // useState(0)-> vlera fillerstare eshte 0

  const handleLike = () => {
    setLikes(likes + 1);
  };

  const handeTogglePunchline = () => {
    setShowPunchline(!showPunchlines);
  };

  return (
    <div className="joke-card">
      <h2>{setup}</h2>
      {/* {showPunchlines ? <p>{punchlines}</p> : ""} */}
      {/* condition rendering */}
      {showPunchlines && <p>{punchline}</p>}
      <button onClick={handleLike}>Like</button>

      <button onClick={handeTogglePunchline}>
        {showPunchlines ? "Hide punchlines" : "Show punchlines"}
      </button>

      <button disabled={isSaved} onClick={onSave}>
        {isSaved ? "Saved Jokes" : "Save Joke"}
      </button>
      <p>Likes: {likes} </p>
    </div>
  );
}
export default JokeCard;
