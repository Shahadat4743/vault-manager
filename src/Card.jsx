import { useState } from "react";

export default function Card({ cards }) {
  const [showPass, setShowPass] = useState(false);
  function handlePassword() {
    setShowPass(!showPass);
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => (
        <article
          key={card.username}
          className="rounded-3xl border border-neutral-800 bg-neutral-900/70 p-6 shadow-2xl shadow-black/30 transition hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-blue-500/20"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-neutral-800 bg-blue-500/10 text-sm font-semibold uppercase text-blue-400"
                style={{
                  background: `${card.color}1A`,
                  color: `${card.color}`,
                }}
              >
                {card.url.split(".com")[0].split("//")[1].slice(0, 2)}
              </div>
              <div>
                <h3 className="text-lg font-semibold">
                  {card.url.split(".com")[0].split("//")[1]}
                </h3>
                <p className="text-xs uppercase tracking-wide text-neutral-500">
                  {card.category}
                </p>
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm text-neutral-400">{card.url}</p>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900/60 px-4 py-3">
              <dt className="text-xs uppercase tracking-wide text-neutral-500">
                Username
              </dt>
              <dd className="text-neutral-50">{card.username}</dd>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900/60 px-4 py-3">
              <dt className="text-xs uppercase tracking-wide text-neutral-500">
                Password
              </dt>
              <dd className="flex items-center gap-2 text-neutral-50">
                <span>
                  {showPass
                    ? card.password
                    : new Array(card.password.toString().length)
                        .fill(".")
                        .join(" ")}
                </span>
                <button
                  className="text-xs font-semibold text-blue-400"
                  onClick={handlePassword}
                >
                  {showPass ? "hide" : "Reveal"}
                </button>
              </dd>
            </div>
          </dl>
        </article>
      ))}
      <div className={cards.length > 0 ? "hidden" : "block"}>
        <h1>There is no cards! Please add some🙏 </h1>
      </div>
    </div>
  );
}
