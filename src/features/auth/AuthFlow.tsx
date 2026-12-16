"use client";
import { useState } from "react";
import { AuthFrame } from "./AuthFrame";
import { Entry } from "./Entry";

export function AuthFlow() {
  const [email,setEmail]=useState("");
  return <AuthFrame step="entry">{email ? <button onClick={()=>setEmail("")}>{email} · Edit</button> : <Entry onContinue={setEmail}/>}</AuthFrame>;
}
