import React, { useState } from "react";
import { useEffect } from "react";

export function useLocalStorageState(initState, key) {
  // get the data from local storage on mount / init
  const [value, setValue] = useState(function () {
    const storedValue = localStorage.getItem(key);
    return JSON.parse(storedValue) ?? [];
  });

  // this is what refreshes that local storage to act like state,
  useEffect(
    function () {
      localStorage.setItem(key, JSON.stringify(value));
    },
    [value, key]
  );

  const x = localStorage.getItem("watched");
  return JSON.parse(x) ?? [];
}
