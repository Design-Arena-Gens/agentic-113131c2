"use client";

import { useMemo, useState } from "react";
import { VOIP_SERVICES, type VoipService } from "@/data/voip";

function matchesQuery(service: VoipService, q: string): boolean {
  if (!q) return true;
  const hay = (
    service.name +
    " " +
    service.pricing +
    " " +
    service.bestFor +
    " " +
    service.pros.join(" ") +
    " " +
    service.cons.join(" ") +
    " " +
    service.features.join(" ")
  ).toLowerCase();
  return hay.includes(q.toLowerCase());
}

export default function VoipList() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () => VOIP_SERVICES.filter((s) => matchesQuery(s, query)),
    [query]
  );

  return (
    <div className="w-full">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="????? ?? ????????, ????????, ??????????..."
          className="w-full rounded-md border border-zinc-300 bg-white px-4 py-2 text-zinc-900 placeholder-zinc-400 shadow-sm outline-none focus:border-zinc-400 focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder-zinc-500"
          aria-label="?????"
        />
        <span className="text-sm text-zinc-500 dark:text-zinc-400">
          ???????: {filtered.length}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((s) => (
          <article
            key={s.id}
            className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                  {s.name}
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {s.bestFor}
                </p>
              </div>
              <a
                href={s.website}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-zinc-200 px-3 py-1 text-sm text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                ????
              </a>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <div className="text-xs uppercase text-zinc-500">????</div>
                <div className="text-sm text-zinc-800 dark:text-zinc-200">{s.pricing}</div>
              </div>
              <div className="sm:col-span-2">
                <div className="text-xs uppercase text-zinc-500">???????? ???????</div>
                <div className="text-sm text-zinc-800 dark:text-zinc-200">
                  {s.features.join(", ")}
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <div className="text-xs uppercase text-emerald-600">?????</div>
                <ul className="mt-1 list-disc pl-5 text-sm text-zinc-800 dark:text-zinc-200">
                  {s.pros.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-xs uppercase text-rose-600">??????</div>
                <ul className="mt-1 list-disc pl-5 text-sm text-zinc-800 dark:text-zinc-200">
                  {s.cons.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
        <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-800">
          <thead className="bg-zinc-50 dark:bg-zinc-900">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                ??????
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                ??? ????
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                ????
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                ???????
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 bg-white dark:divide-zinc-800 dark:bg-zinc-950">
            {filtered.map((s) => (
              <tr key={s.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
                <td className="whitespace-nowrap px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100">
                  <a
                    href={s.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-dotted underline-offset-4"
                  >
                    {s.name}
                  </a>
                </td>
                <td className="px-4 py-3 text-sm text-zinc-700 dark:text-zinc-200">{s.bestFor}</td>
                <td className="px-4 py-3 text-sm text-zinc-700 dark:text-zinc-200">{s.pricing}</td>
                <td className="px-4 py-3 text-sm text-zinc-700 dark:text-zinc-200">
                  {s.features.join(", ")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
