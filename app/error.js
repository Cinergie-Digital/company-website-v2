"use client";

/* Shown when content cannot be loaded (for example the content API is briefly unavailable). Distinct from "not found". */
export default function ErrorPage({ reset }) {
  return (
    <main id="app" data-tr="0" data-bar="0">
      <section className="phead" style={{ minHeight: "60vh" }}>
        <div className="wrap">
          <div className="eb"><span className="brk" />Temporarily unavailable</div>
          <h1>Something went wrong<span className="dot">.</span></h1>
          <p className="lead">We could not load this page just now. This is on our side, and it is usually over in a minute. Please try again.</p>
          <div className="btns">
            <button className="btn" type="button" onClick={() => reset()}>Try again</button>
            <a className="btn gh" href="/">Home</a>
          </div>
        </div>
      </section>
    </main>
  );
}
