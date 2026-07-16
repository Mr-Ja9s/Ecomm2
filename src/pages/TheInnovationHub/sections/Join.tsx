"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Loader } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { FormProvider, useWvcForm } from "@/integrations/forms/FormProvider";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const serviceOptions = ["New Arrivals", "Streetwear", "Luxury Basics", "Accessories"];

function NewsletterForm() {
  const {
    isSubmitting,
    isSubmitted,
    submitError,
    successMessage,
    handleSubmit,
    resetForm,
    control,
  } = useWvcForm();

  if (isSubmitted && !submitError) {
    return (
      <div className="mt-12 border border-[hsl(30_10%_40%)] p-8 text-center">
        <p className="font-serif text-2xl font-light text-foreground">{successMessage}</p>
        <Button
          type="button"
          onClick={resetForm}
          variant="outline"
          className="mt-6 border-foreground bg-transparent text-foreground hover:bg-foreground hover:text-background tracking-[0.14em] uppercase text-xs font-medium h-auto px-8 py-4"
        >
          {"Try another email"}
        </Button>
      </div>
    );
  }

  return (
    <Form onSubmit={handleSubmit} className="mt-12 space-y-6">
      <div className="flex flex-col md:flex-row gap-3 md:gap-4 md:items-end">
        <FormField
          control={control}
          name="email"
          rules={{
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Please enter a valid email",
            },
          }}
          render={({ field }) => (
            <FormItem className="flex-1">
              <FormLabel className="sr-only">{"Email Address"}</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="your email"
                  {...field}
                  className="h-12 w-full border-0 border-b border-[hsl(30_10%_40%)] bg-transparent px-3 py-3 text-foreground placeholder:text-foreground/60 focus-visible:ring-0 focus-visible:border-primary transition-colors duration-200"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-12 bg-primary text-primary-foreground px-8 py-4 tracking-[0.14em] uppercase text-xs font-medium hover:bg-primary/90 transition-all duration-250 w-full md:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader className="mr-2 size-4 animate-spin" />
              {"Joining..."}
            </>
          ) : (
            "Join the Vendi"
          )}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          control={control}
          name="first_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium tracking-[0.22em] uppercase text-foreground/70">
                {"First Name"}
              </FormLabel>
              <FormControl>
                <Input
                  type="text"
                  placeholder="Alex"
                  {...field}
                  className="h-11 w-full border-0 border-b border-[hsl(30_10%_40%)] bg-transparent px-3 py-3 text-foreground placeholder:text-foreground/50 focus-visible:ring-0 focus-visible:border-primary transition-colors duration-200"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="last_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium tracking-[0.22em] uppercase text-foreground/70">
                {"Last Name"}
              </FormLabel>
              <FormControl>
                <Input
                  type="text"
                  placeholder="Smith"
                  {...field}
                  className="h-11 w-full border-0 border-b border-[hsl(30_10%_40%)] bg-transparent px-3 py-3 text-foreground placeholder:text-foreground/50 focus-visible:ring-0 focus-visible:border-primary transition-colors duration-200"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={control}
        name="preferences"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-xs font-medium tracking-[0.22em] uppercase text-foreground/70">
              {"Style Interests"}
            </FormLabel>
            <FormControl>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
                {serviceOptions.map((option, i) => {
                  const currentValues: string[] = Array.isArray(field.value) ? field.value : [];
                  const checked = currentValues.includes(option);
                  return (
                    <label
                      key={option}
                      data-index={i}
                      className="flex items-center gap-2 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => {
                          if (e.target.checked) {
                            field.onChange([...currentValues, option]);
                          } else {
                            field.onChange(currentValues.filter((v) => v !== option));
                          }
                        }}
                        className="size-4 border border-[hsl(30_10%_40%)] bg-transparent accent-primary cursor-pointer"
                      />
                      <span className="text-sm text-foreground/85 group-hover:text-foreground transition-colors">
                        {option}
                      </span>
                    </label>
                  );
                })}
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="consent"
        rules={{ required: "Please agree to receive our updates" }}
        render={({ field }) => (
          <FormItem>
            <div className="flex items-start gap-3">
              <FormControl>
                <input
                  type="checkbox"
                  checked={!!field.value}
                  onChange={(e) => field.onChange(e.target.checked)}
                  className="mt-1 size-4 border border-[hsl(30_10%_40%)] bg-transparent accent-primary cursor-pointer shrink-0"
                />
              </FormControl>
              <FormLabel className="text-sm text-foreground/75 font-normal tracking-normal cursor-pointer leading-relaxed">
                {"I agree to receive style updates and exclusive offers"}
              </FormLabel>
            </div>
            <FormMessage />
          </FormItem>
        )}
      />

      {submitError && (
        <div className="border border-destructive/60 p-4">
          <p className="text-sm text-destructive">{submitError}</p>
        </div>
      )}

      <p className="text-sm text-foreground/60 tracking-[0.01em] text-center md:text-left pt-2">
        {"We value your privacy. Opt-out at any time."}
      </p>
    </Form>
  );
}

export default function Join() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(".sr-eyebrow", { y: 12 });
        gsap.set(".sr-flourish", { scaleX: 0, transformOrigin: "left center" });
        gsap.set(".sr-headline", { y: 20 });
        gsap.set(".sr-body", { y: 12 });
        gsap.set(".sr-form", { y: 12 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container.current,
            start: "top 80%",
            once: true,
          },
          defaults: { ease: "power3.out" },
        });

        tl.to(".sr-eyebrow", { opacity: 1, y: 0, duration: 0.5 })
          .to(".sr-flourish", { opacity: 1, scaleX: 1, duration: 0.6 }, "-=0.3")
          .to(".sr-headline", { opacity: 1, y: 0, duration: 0.8 }, "-=0.4")
          .to(".sr-body", { opacity: 1, y: 0, duration: 0.6 }, "-=0.5")
          .to(".sr-form", { opacity: 1, y: 0, duration: 0.6 }, "-=0.4");

        const refresh = () => ScrollTrigger.refresh();
        requestAnimationFrame(refresh);
        if (document.readyState === "complete") refresh();
        else window.addEventListener("load", refresh, { once: true });
        document.fonts?.ready.then(refresh);
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([".sr-eyebrow", ".sr-headline", ".sr-body", ".sr-form"], { opacity: 1, y: 0 });
        gsap.set(".sr-flourish", { opacity: 1, scaleX: 1 });
      });
    },
    { scope: container }
  );

  return (
    <section data-section-id="33577"
      id="join-the-vendi-movement"
      className="bg-background text-foreground py-28 md:py-40 px-6 md:px-12"
    >
      <div ref={container} className="mx-auto w-full max-w-[820px]">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <p
            className="sr-eyebrow font-sans text-xs md:text-[13px] font-medium uppercase tracking-[0.22em] text-primary"
            style={{ opacity: 0 }}
          >
            {"The Vendi Collective"}
          </p>

          <span
            className="sr-flourish mt-4 block h-px w-10 bg-primary"
            style={{ opacity: 0 }}
            aria-hidden="true"
          />

          <h2
            className="sr-headline mt-8 font-serif font-light text-foreground text-[clamp(2rem,4.4vw,4.25rem)] leading-[1.08] tracking-[-0.005em]"
            style={{ opacity: 0 }}
          >
            {"Stay "}
            <em className="italic font-light">{"ahead"}</em>
            {" of the trend."}
          </h2>

          <p
            className="sr-body mt-8 font-sans text-[clamp(1.0625rem,1.15vw,1.1875rem)] font-normal leading-[1.65] text-foreground/85 max-w-140"
            style={{ opacity: 0 }}
          >
            {"Exclusive drops, early access, and curated style guides delivered to your inbox. Join our community of fashion innovators."}
          </p>
        </div>

        <div className="sr-form" style={{ opacity: 0 }}>
          <FormProvider formKey="join_vendi_movement_the_innovation_hub" formId="join_vendi_movement_the_innovation_hub"
            
            sectionName="join-the-vendi-movement"
            defaultValues={{
              email: "",
              first_name: "",
              last_name: "",
              preferences: [],
              consent: false,
            }}
            validationRules={{
              email: { required: true, pattern: "email" },
              consent: { required: true },
            }}
            submitText="Join the Vendi"
            successMessage="Welcome to the Vendi Collective. Look for our first update soon."
            errorMessage="Subscription failed. Please try again in a moment."
          >
            <NewsletterForm />
          </FormProvider>
        </div>
      </div>
    </section>
  );
}