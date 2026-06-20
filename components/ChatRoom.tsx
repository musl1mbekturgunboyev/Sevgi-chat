"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { supabase } from "@/lib/supabaseClient";
import { encryptText, decryptText } from "@/lib/crypto";

type ChatMessage = {
  id: string;
  sender_name: string;
  content: string;
  created_at: string;
};

type DecryptedMessage = ChatMessage & { plain: string };

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" });
}

function formatDayLabel(iso: string) {
  const d = new Date(iso);
  const today = new Date();
  const yest = new Date();
  yest.setDate(today.getDate() - 1);
  const sameDay = (a: Date, b: Date) =>
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear();
  if (sameDay(d, today)) return "Bugun";
  if (sameDay(d, yest)) return "Kecha";
  return d.toLocaleDateString("uz-UZ", { day: "numeric", month: "long" });
}

export default function ChatRoom({
  name,
  secret,
  onLogout,
}: {
  name: string;
  secret: string;
  onLogout: () => void;
}) {
  const [messages, setMessages] = useState<DecryptedMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const decryptAll = useCallback(
    (rows: ChatMessage[]): DecryptedMessage[] =>
      rows.map((r) => ({ ...r, plain: decryptText(r.content, secret) })),
    [secret]
  );

  const loadMessages = useCallback(async () => {
    const { data, error: fetchErr } = await supabase
      .from("messages")
      .select("*")
      .order("created_at", { ascending: true })
      .limit(500);

    if (fetchErr) {
      setError("Xabarlarni yuklab bo'lmadi. Internetni tekshiring.");
      return;
    }
    setError(null);
    setMessages(decryptAll((data as ChatMessage[]) ?? []));
  }, [decryptAll]);

  useEffect(() => {
    setLoading(true);
    loadMessages().finally(() => setLoading(false));

    const channel = supabase
      .channel("messages-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "messages" },
        (payload) => {
          const row = payload.new as ChatMessage;
          setMessages((prev) => {
            if (prev.some((m) => m.id === row.id)) return prev;
            return [...prev, { ...row, plain: decryptText(row.content, secret) }];
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [loadMessages, secret]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const sendMessage = async () => {
    const text = draft.trim();
    if (!text || sending) return;
    setSending(true);
    setDraft("");
    const encrypted = encryptText(text, secret);
    const { error: insertErr } = await supabase.from("messages").insert({
      sender_name: name,
      content: encrypted,
    });
    if (insertErr) {
      setError("Xabar yuborilmadi. Qayta urinib ko'ring.");
      setDraft(text);
    }
    setSending(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const grouped: Array<
    { type: "day"; label: string; id: string } | (DecryptedMessage & { type: "msg" })
  > = [];
  let lastDay: string | null = null;
  for (const m of messages) {
    const dayLabel = formatDayLabel(m.created_at);
    if (dayLabel !== lastDay) {
      grouped.push({ type: "day", label: dayLabel, id: "day-" + m.id });
      lastDay = dayLabel;
    }
    grouped.push({ ...m, type: "msg" });
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-5 py-4 border-b border-white/10 backdrop-blur-sm bg-midnight/40">
        <div>
          <h1 className="font-display text-xl text-white/95 tracking-wide">
            Bizning olam
          </h1>
          <p className="text-white/40 text-xs mt-0.5">
            {name} sifatida kirilgan &middot; shifrlangan
          </p>
        </div>
        <button
          onClick={onLogout}
          className="text-white/40 text-xs hover:text-white/80 border border-white/10 rounded-lg px-3 py-1.5 transition-colors"
        >
          Chiqish
        </button>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-5 max-w-2xl w-full mx-auto">
        {loading && (
          <p className="text-white/30 text-sm text-center mt-10">
            Yuklanmoqda&hellip;
          </p>
        )}
        {!loading && grouped.length === 0 && (
          <p className="text-white/30 text-sm text-center mt-10">
            Hali xabar yo&apos;q. Birinchi bo&apos;lib yozing.
          </p>
        )}
        <div className="space-y-1.5">
          {grouped.map((item) => {
            if (item.type === "day") {
              return (
                <div key={item.id} className="flex justify-center my-4">
                  <span className="text-white/35 text-xs bg-white/5 px-3 py-1 rounded-full">
                    {item.label}
                  </span>
                </div>
              );
            }
            const mine = item.sender_name === name;
            return (
              <div
                key={item.id}
                className={`flex float-up ${mine ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[78%] rounded-2xl px-4 py-2.5 ${
                    mine
                      ? "bg-gradient-to-br from-roseDeep/80 to-rose/70 rounded-br-sm"
                      : "bg-white/8 border border-white/10 rounded-bl-sm"
                  }`}
                >
                  {!mine && (
                    <p className="text-gold text-xs font-medium mb-0.5">
                      {item.sender_name}
                    </p>
                  )}
                  <p className="text-white/95 text-[15px] leading-relaxed break-words whitespace-pre-wrap">
                    {item.plain}
                  </p>
                  <p className="text-white/40 text-[10px] text-right mt-1">
                    {formatTime(item.created_at)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        <div ref={bottomRef} />
      </main>

      {error && (
        <div className="px-4 py-2 text-center text-roseDeep text-xs bg-roseDeep/10">
          {error}
        </div>
      )}

      <footer className="px-4 py-3 border-t border-white/10 bg-midnight/40 backdrop-blur-sm">
        <div className="max-w-2xl mx-auto flex items-center gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Xabar yozing..."
            className="flex-1 h-11 rounded-full bg-white/5 border border-white/10 px-4 text-white placeholder-white/25 outline-none focus:border-rose/50 transition-colors text-sm"
          />
          <button
            onClick={sendMessage}
            disabled={!draft.trim() || sending}
            className="w-11 h-11 flex-shrink-0 rounded-full bg-gradient-to-br from-roseDeep to-rose disabled:opacity-30 flex items-center justify-center text-white transition-opacity"
            aria-label="Yuborish"
          >
            &#10148;
          </button>
        </div>
      </footer>
    </div>
  );
}
