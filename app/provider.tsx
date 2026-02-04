"use client";
import React, { useEffect, createContext, useState } from "react";
import axios from "axios";

export const UserDetailContext = createContext({});

function Provider({ children }: { children: React.ReactNode }) {
  const [userDeatil, setUserDeatil] = useState(null);

  useEffect(() => {
    const createNewUser = async () => {
      try {
        const result = await axios.post("/api/route", {});
        console.log(result.data);
        setUserDeatil(result?.data);
      } catch (error) {
        console.error("createNewUser error:", error);
      }
    };

    createNewUser();
  }, []);

  return (
    <div>
      <UserDetailContext.Provider value={{ userDeatil, setUserDeatil }}>
        {children}
      </UserDetailContext.Provider>
    </div>
  );
}

export default Provider;
