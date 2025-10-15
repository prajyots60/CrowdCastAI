"use client";
import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

type Testimonial = {
  id: number;
  name: string;
  role?: string;
  avatar?: string;
  quote: string;
  rating?: number;
};

export default function Testimonials() {
  const [items, setItems] = useState<Testimonial[]>([]);

  useEffect(() => {
    fetch("/testimonials.json")
      .then((r) => r.ok ? r.json() : Promise.reject())
      .then((data) => setItems(data))
      .catch(() => setItems([]));
  }, []);

  if (!items.length) return null;

  return (
    <section className="w-full py-12 md:py-20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-4 mb-8">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">What people say</h2>
          <p className="max-w-[700px] text-muted-foreground md:text-lg">
            Real users sharing how CrowdCastAI helped them plan and launch better campaigns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((t) => (
            <Card key={t.id} className="transition-all hover:shadow-lg">
              <CardContent>
                <p className="text-sm italic text-muted-foreground mb-4">“{t.quote}”</p>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-muted flex-shrink-0">
                    {t.avatar ? (
                      // Next/Image not used here so public path works directly
                      // If you prefer next/image you can swap this <img /> later.
                      <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-sm text-muted-foreground">
                        {t.name?.split(" ").map(n => n[0]).slice(0,2).join("")}
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="font-semibold">{t.name}</div>
                    {t.role ? <div className="text-xs text-muted-foreground">{t.role}</div> : null}
                    {t.rating ? (
                      <div className="flex items-center gap-1 mt-1 text-yellow-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i} className={i < (t.rating ?? 0) ? "opacity-100" : "opacity-30"}>★</span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}