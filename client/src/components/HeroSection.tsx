import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="mb-16 text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">AI Transformation Assessment</h1>
      <p className="max-w-3xl mx-auto text-xl text-gray-600">
        Discover your organization's digital maturity and get personalized AI adoption recommendations for your business processes.
      </p>
      <div className="mt-8 flex justify-center">
        <Link href="/assessment">
          <Button size="lg" className="font-semibold">
            Start Assessment
            <ArrowRight className="h-5 w-5 ml-2" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
