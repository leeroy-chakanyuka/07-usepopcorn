import { useEffect, useRef, useState } from "react";

// function WatchedBox() {
//   return (
//     <div className="box">
//       <ToggleButton Action={setIsOpen2}>{isOpen2 ? "–" : "+"}</ToggleButton>
//       {isOpen2 && (
//         <>
//           <WatchedSummary watched={watched} />
//           <WatchedList watched={watched} />
//         </>
//       )}
//     </div>
//   );
// }

/*
 * to handle the user searching for a movie, we have done the following :
 * in the parent component query (which is sent to the backend) is pre set to
 * mars, so we have SOME moviews rendering.
 *
 * In this component, we create placeholder state, which is value and setValue
 * so char the user enters, we update the state, yes at each char (thats what the
 * onChange code does). But thats obviously a problem if its constantly calling the API at every char
 *
 * so what we did is when the user hits enter we use the dummy state to update the value
 * that then triggers the use effect in the main app, therefore updating the code
 */

export function Search({ query, setQuery }) {
  const [value, setValue] = useState(query);
  const inputEl = useRef(null);

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      setQuery(value);
    }
  }

  // on component mount / initial render : request focus from the browser
  useEffect(function () {
    console.log(inputEl);
    inputEl.current.focus();
  }, []);
  
  return (
    <input
      className="search"
      type="text"
      placeholder="Search movies..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onKeyDown={handleKeyDown}
      ref={inputEl}
    />
  );
}
