import { useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSEO } from "@/hooks/useSEO";
import { V2Shell } from "@/shell/Shell";
import { ExtendBanner } from "./components/ExtendBanner";
import { ExtendFaq } from "./components/ExtendFaq";
import { ExtendHowItWorks } from "./components/ExtendHowItWorks";
import { ExtendIntro } from "./components/ExtendIntro";
import { ExtendRegistrationForm } from "./components/ExtendRegistrationForm";
import { ExtendSidebar } from "./components/ExtendSidebar";
import { ExtendTestimonials } from "./components/ExtendTestimonials";
import { EXTEND_CONTENT_QUERY_KEY, fetchExtendContent } from "./service";
import type { ExtendPageContent } from "./types";
import "./extend.css";

function ExtendContent({ content }: { content: ExtendPageContent }) {
  const formRef = useRef<HTMLElement>(null);
  const scrollToForm = () => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  useSEO(content.seo);

  // Order: banner → introduce the plan → register → how it works → social proof → questions
  return (
    <main className="page ext-page">
      <ExtendBanner content={content.banner} onCtaClick={scrollToForm} />
      <ExtendIntro content={content.intro} />
      <section ref={formRef} id="register" className="section ext-section ext-body" aria-label={content.form.title}>
        <div className="container">
          <div className="split">
            <div className="main">
              <ExtendRegistrationForm copy={content.form} options={content.options} eligibility={content.eligibility} />
            </div>
            <ExtendSidebar content={content.sidebar} />
          </div>
        </div>
      </section>
      <ExtendHowItWorks content={content.howItWorks} onCtaClick={scrollToForm} />
      <ExtendTestimonials content={content.testimonials} />
      <ExtendFaq content={content.faq} />
    </main>
  );
}

export default function ExtendPage() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: EXTEND_CONTENT_QUERY_KEY,
    queryFn: fetchExtendContent,
    staleTime: Infinity,
  });

  return (
    <V2Shell>
      {data ? (
        <ExtendContent content={data} />
      ) : (
        <main className="page ext-page ext-state" aria-busy={isLoading}>
          {isError ? (
            <div className="container">
              <p>We couldn't load this page.</p>
              <button type="button" className="btn btn-secondary" onClick={() => refetch()}>Try again</button>
            </div>
          ) : (
            <div className="container"><span className="ext-spinner dark" aria-label="Loading" /></div>
          )}
        </main>
      )}
    </V2Shell>
  );
}
