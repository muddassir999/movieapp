import React, { useState, useEffect } from "react";
import loader from "./loader.gif";
const API_KEY = process.env.REACT_APP_MOVIES_KEY;

export default function Login() {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const approved = urlParams.get("approved");
    const request_token = urlParams.get("request_token");

    if (approved === "true" && request_token) {
      setLoading(true);
      fetch(
        `https://api.themoviedb.org/3/authentication/session/new?api_key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ request_token }),
        }
      )
        .then((res) => res.json())
        .then((data) => {
          console.log("session", data);
          if (data.success) {
            localStorage.setItem("session_id", data.session_id);

            fetch(
              `https://api.themoviedb.org/3/account?api_key=${API_KEY}&session_id=${data.session_id}`
            )
              .then((res) => res.json())
              .then((account) => {
                console.log("account:", account);
                localStorage.setItem("account_id", account.id);
                console.log("Login success ", {
                  session_id: data.session_id,
                  account_id: account.id,
                });
                setLoading(false);
              });
          } else {
            console.error(" Failed to create session", data);
            setLoading(false);
          }
        });
    }
  }, []);

  const handleLogin = async () => {
    const res = await fetch(
      `https://api.themoviedb.org/3/authentication/token/new?api_key=${API_KEY}`
    );
    const data = await res.json();

    if (data.success) {
  
      window.location.href = `https://www.themoviedb.org/authenticate/${data.request_token}?redirect_to=http://localhost:3000/login`;
    } else {
      console.error("❌ Failed to get request_token", data);
    }
  };

  return (
    <div>
      {loading ? (
        <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",zIndex:"999"}}>
      <img src={loader} alt="title"></img>
      </div>
      ) : (
        <button onClick={handleLogin}>Login with TMDb</button>
      )}
    </div>
  );
}
