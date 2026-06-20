"use client";

import { useState } from "react";

export default function EntryGate({
  onEnter,
}: {
  onEnter: (name: string, secret: string) => void;
}) {
  const [name, setName] = useState("");
  const [secret, setSecret] = useState("");
  const [secretVisible, setSecretVisible] = useState(false);
  const [touched, setTouched] = useState(false);

  const canEnter = name.trim().length > 0 && secret.trim().length >= 4;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!canEnter) return;
    onEnter(name.trim(), secret);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm float-up"
      >
        <div className="text-center mb-8">
          <div className="text-rose text-4xl mb-3 pulse-soft">&#10084;</div>
          <h1 className="font-display text-3xl text-white/95 tracking-wide">
            Bizning olam
          </h1>
          <p className="text-white/50 text-sm mt-2">
            Faqat ikkalamizga tegishli, maxfiy joy
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-white/60 text-xs mb-1.5 tracking-wide">
              Ismingiz
            </label>
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Masalan, Diyor"
              className="w-full h-12 rounded-xl bg-white/5 border border-white/10 px-4 text-white placeholder-white/25 outline-none focus:border-rose/60 transition-colors"
            />
          </div>

          <div>
            <label className="block text-white/60 text-xs mb-1.5 tracking-wide">
              Maxfiy kalit so&apos;z
            </label>
            <div className="relative">
              <input
                type={secretVisible ? "text" : "password"}
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                placeholder="Faqat ikkalangiz biladigan so'z"
                className="w-full h-12 rounded-xl bg-white/5 border border-white/10 px-4 pr-12 text-white placeholder-white/25 outline-none focus:border-rose/60 transition-colors"
              />
              <button
                type="button"
                onClick={() => setSecretVisible((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 text-xs hover:text-white/70"
              >
                {secretVisible ? "yashirish" : "ko'rish"}
              </button>
            </div>
            {touched && secret.trim().length < 4 && (
              <p className="text-roseDeep text-xs mt-1.5">
                Kalit so&apos;z kamida 4 belgidan iborat bo&apos;lsin
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={!canEnter}
          className="w-full h-12 mt-7 rounded-xl bg-gradient-to-r from-roseDeep to-rose text-white font-medium tracking-wide disabled:opacity-30 disabled:cursor-not-allowed transition-opacity"
        >
          Kirish
        </button>

        <p className="text-white/30 text-xs text-center mt-5 leading-relaxed">
          Kalit so&apos;z xabarlaringizni shifrlaydi. Uni ikkalangiz oldindan
          kelishib, bir xil kiritishingiz kerak &mdash; aks holda xabarlar
          o&apos;qilmaydi. Kalit so&apos;z hech qayerga yuborilmaydi, faqat shu
          qurilmada saqlanadi.
        </p>
      </form>
    </div>
  );
}
