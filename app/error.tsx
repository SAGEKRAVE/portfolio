"use client";
import { useEffect } from "react";
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) { useEffect(() => { console.error(error); }, [error]); return <section className="error-page wrap"><span className="eyebrow accent">A TEMPORARY ERROR</span><h1>Something didn’t load <em>as expected.</em></h1><p>Please try again. If the issue continues, return to the home page.</p><button className="button button-primary" onClick={() => reset()}>Try again</button></section>; }
