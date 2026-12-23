"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

/**
 * The form (React Hook Form + Yup + Axios + Base UI inputs) is the heaviest client
 * code on the page and sits at the very bottom, so it is only downloaded when
 * the visitor scrolls within ~800px of it. A fixed-height placeholder holds
 * its space so nothing shifts when it mounts.
 */
const ContactForm = dynamic(() => import("@/components/sections/contact/contact-form").then((mod) => mod.ContactForm), {
  ssr: false,
  loading: () => <FormPlaceholder />,
});

function FormPlaceholder() {
  return (
    <div aria-hidden className="min-h-[670px] sm:min-h-[546px]" />
  );
}

export function LazyContactForm({ email, owner }: { email: string | null; owner: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "800px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>{visible ? <ContactForm email={email} owner={owner} /> : <FormPlaceholder />}</div>;
}
