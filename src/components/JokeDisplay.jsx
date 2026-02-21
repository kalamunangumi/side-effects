// Step 1: Accept `joke` and `loading` as props

const JokeDisplay = ({ joke, loading }) => {
      // {/* Step 2: If `loading` is true, display "Loading..." */}
      // {/* Step 3: Otherwise, display the joke */}

    if(loading) {
      return (
        <div className="joke-container">
            <p>Loading ...</p>
        </div>
      )


    }  

    if (!joke) {
      return null;
    }

    return (
      <div className="joke-container">
          <p>{joke.joke}</p>
          <p>{joke.category}</p>
      </div>
    )
}

export default JokeDisplay