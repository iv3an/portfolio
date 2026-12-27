"use client";
import { useState, useEffect } from "react";
import { profile } from "../content";

export function Contact() {
  const [message, setMessage] = useState("Copy email");
  useEffect(() => {
    if (message === "Copy email") return;
    const id = setTimeout(() => setMessage("Copy email"), 2600);
    return () => clearTimeout(id);
  }, [message]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setMessage("Copied!");
    } catch {
      setMessage("Select the address to copy");
    }
  }
  return (
    <div className="flex gap-x-6 gap-y-2 flex-wrap items-center">
      <a className="email" href={"mailto:" + profile.email}>
        {profile.email}
      </a>
      <button onClick={copy} className="copy-button" aria-live="polite">
        <span key={message}>{message}</span>
      </button>
    </div>
  );
}
