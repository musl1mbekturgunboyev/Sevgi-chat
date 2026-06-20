"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import EntryGate from "@/components/EntryGate";
import ChatRoom from "@/components/ChatRoom";
import {
  loadNameLocally,
  saveNameLocally,
  clearNameLocally,
  loadSecretLocally,
  saveSecretLocally,
  clearSecretLocally,
} from "@/lib/crypto";

const SceneBackground = dynamic(() => import("@/components/SceneBackground"), {
  ssr: false,
});

export default function Home() {
  const [name, setName] = useState<string | null>(null);
  const [secret, setSecret] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setName(loadNameLocally());
    setSecret(loadSecretLocally());
    setReady(true);
  }, []);

  const handleEnter = (n: string, s: string) => {
    saveNameLocally(n);
    saveSecretLocally(s);
    setName(n);
    setSecret(s);
  };

  const handleLogout = () => {
    clearNameLocally();
    clearSecretLocally();
    setName(null);
    setSecret(null);
  };

  if (!ready) {
    return (
      <>
        <SceneBackground />
        <div className="min-h-screen" />
      </>
    );
  }

  return (
    <>
      <SceneBackground />
      {name && secret ? (
        <ChatRoom name={name} secret={secret} onLogout={handleLogout} />
      ) : (
        <EntryGate onEnter={handleEnter} />
      )}
    </>
  );
}
