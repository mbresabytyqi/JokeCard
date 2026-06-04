// import Greet from "./components/Greet";
import Header from "./components/Header";
import "./App.css";
import JokeCard from "./components/JokeCard";
import { useState, useEffect } from "react";
// import StudentForm from "./components/StudentForm";
import SaveJokes from "./components/SaveJokes";
// 1) Components  duhet me u shkru   me shkronje te madhe  Gret htlml

// 2) komponenta duhet  me return vveq nje parent element
const title = "Joke classrom";
const API_URL = "https://official-joke-api.appspot.com";
function App() {
  // const [studentName, setStudentName] = useState("");
  const [savedJokes, setSavedJokes] = useState([]);
  const [randomJoke, setRandomjoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // const handleNameChange = (event) => {
  //   setStudentName(event.target.value);
  // };

  const handleSaveJoke = (joke) => {
    // console.log(joke);
    setSavedJokes([...savedJokes, joke]);
    // console.log(savedJokes);
  };

  const handleDeleteJoke = (jokeFromDelete) => {
    const filteredJokes = savedJokes.filter((savedJoke) => {
      return savedJoke.id !== jokeFromDelete.id;
    });
    setSavedJokes(filteredJokes);
    // console.log(filteredJokes);
  };

  // kur punojm mw API duhet  me i pas parasysh 3 gjendje
  // 1)loading  2)error 3)succes

  useEffect(() => {
    const handleGetRandomJoke = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(`${API_URL}/random_joke`);

        const data = await response.json();

        console.log(data);

        setRandomjoke(data);
      } catch (error) {
        setError("Something went wrong", error);
      } finally {
        setLoading(false);
      }
    };
    handleGetRandomJoke();
  }, []);
  return (
    <div>
      {/* <Greet /> */}
      {/* <greet> sepse react e njeh si HTML e jo si funksion/component   */}
      <Header title={title} subtitle="Learn React with funny jokes" />
      {/* <Header title="New title" subtitle="Hello World" /> */}
      {/* <StudentForm
        studentName={studentName}
        handleNameChange={handleNameChange}
      /> */}
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {randomJoke && (
        <JokeCard
          setup={randomJoke.setup}
          punchline={randomJoke.punchline}
          onSave={() => handleSaveJoke(randomJoke)}
        />
      )}
      {/*
      {jokes.map((joke) => {
        const isSaved = savedJokes.some(
          (savedJoke) => savedJoke.id === joke.id,
        );
        return (
          <JokeCard
            key={joke.id}
            setup={joke.setup}
            punchlines={joke.punchline}
            onSave={() => handleSaveJoke(joke)}
            isSaved={isSaved}
          />
        );
      })}
      */}
      {savedJokes.length !== 0 && <h1>Saved Jokes</h1>}
      {savedJokes.map((savedJoke) => {
        return (
          <SaveJokes
            key={savedJoke.id}
            savedJoke={savedJoke}
            handleDeleteJoke={handleDeleteJoke}
          />
        );
      })}
    </div>
  );
  // 1)te dhena reale zakonihst vijn si array; const joke = [];
  // 2).map() per me kalu  ne secilin element
  // 3)Per cdo joke(element i array-it) krijohet nje JokeCar Component
  // 4)"key" i  ndihmon reactit  me identifiku secilin  elemet
}

export default App;
