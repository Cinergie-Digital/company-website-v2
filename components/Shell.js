"use client";
/* Client behaviour ported from the original single-file site: mega menu, drawer, scroll reveal,
   copy/toast, filter chips, and per-page interactive modules (estate map, proof search, POC showcase, forms). */
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import * as S from "@/lib/site";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Shell() {
  const pathname = usePathname();
  const router = useRouter();
  const first = useRef(true);
  const TR = useRef(0);

  const nav = () => $("#nav");
  const drawer = () => $("#drawer");
  const closeMega = () =>
    $$(".nl.open").forEach((n) => {
      n.classList.remove("open");
      $("button", n).setAttribute("aria-expanded", "false");
    });
  const setDrawer = (o) => {
    const d = drawer();
    d.classList.toggle("open", o);
    d.setAttribute("aria-hidden", !o);
    document.body.style.overflow = o ? "hidden" : "";
  };
  const navState = () => {
    const n = nav();
    n.classList.toggle("tr", !!TR.current && scrollY < 40);
    n.classList.toggle("scrolled", scrollY >= 40);
  };

  /* global listeners, once */
  useEffect(() => {
    window.phSrc = S.phSrc;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const offs = [];
    const on = (t, ev, fn, o) => {
      t.addEventListener(ev, fn, o);
      offs.push(() => t.removeEventListener(ev, fn, o));
    };

    $$(".nl").forEach((n) => {
      const b = $("button", n);
      if (!b) return;
      on(n, "mouseenter", () => {
        if (matchMedia("(hover:hover)").matches) {
          closeMega();
          n.classList.add("open");
          b.setAttribute("aria-expanded", "true");
        }
      });
      on(n, "mouseleave", () => {
        if (matchMedia("(hover:hover)").matches) closeMega();
      });
      on(b, "click", (e) => {
        e.stopPropagation();
        const o = n.classList.contains("open");
        closeMega();
        if (!o) {
          n.classList.add("open");
          b.setAttribute("aria-expanded", "true");
        }
      });
    });
    on($("#burger"), "click", () => setDrawer(true));
    on($("#dx"), "click", () => setDrawer(false));

    on(document, "click", (e) => {
      /* client-side navigation for internal links */
      const a = e.target.closest("a[href]");
      if (a && !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
        const href = a.getAttribute("href");
        if (href && href[0] === "/" && href[1] !== "/" && !a.target && !a.hasAttribute("download")) {
          e.preventDefault();
          router.push(href);
          return;
        }
      }
      const t = e.target.closest("[data-to],[data-act],[data-copy],[data-chip],tr.rl");
      if (!t) {
        closeMega();
        return;
      }
      if (t.dataset.to) {
        const el = document.getElementById(t.dataset.to);
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 100, behavior: RM() ? "auto" : "smooth" });
      } else if (t.dataset.act === "toform") {
        const f = $("#applyform");
        if (f) {
          window.scrollTo({ top: f.getBoundingClientRect().top + scrollY - 96, behavior: RM() ? "auto" : "smooth" });
          setTimeout(() => {
            const i = $("input,select", f);
            i && i.focus({ preventScroll: true });
          }, RM() ? 0 : 500);
        }
      } else if (t.dataset.act === "share") S.copy(location.href);
      else if (t.dataset.act === "clear") {
        $$("[data-chip]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === "" ? "true" : "false"));
        window.__f && window.__f();
      } else if (t.dataset.copy) S.copy(t.dataset.copy);
      else if (t.dataset.chip) {
        $$(`[data-chip="${t.dataset.chip}"]`).forEach((b) => b.setAttribute("aria-pressed", b === t ? "true" : "false"));
        window.__f && window.__f();
      } else if (t.matches("tr.rl") && !e.target.closest("a")) router.push(t.dataset.href);
    });
    on(document, "keydown", (e) => {
      if (e.key === "Escape") {
        closeMega();
        setDrawer(false);
      }
    });
    on(
      window,
      "scroll",
      () => {
        navState();
        /* Parallax drift of the estate map. Only while it sits beside the text (two-column hero, wider than 1040px):
           when the hero stacks on tablets the map is directly under the buttons and drifting up would cover them. */
        const est = $("#estate");
        if (est) {
          const sideBySide = window.matchMedia("(min-width: 1041px)").matches;
          est.style.transform = !RM() && sideBySide && scrollY < 1400 ? `translateY(${-scrollY * 0.2}px)` : "";
        }
      },
      { passive: true }
    );
    return () => offs.forEach((f) => f());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* per-route setup (the original route()) */
  useEffect(() => {
    S.bumpGen();
    window.__f = null;
    const out = S.resolve(pathname);
    TR.current = out.tr || 0;
    navState();
    closeMega();
    setDrawer(false);
    const bar = $("#mbar");
    bar.classList.toggle("on", !!out.bar);
    document.body.classList.toggle("hasbar", !!out.bar);
    if (!first.current) window.scrollTo(0, 0);
    first.current = false;
    if (out.init) out.init();
    S.reveal();
    const est = $("#estate");
    if (est) est.style.transform = "";
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
}
