import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FaqSection() {
  return (
    <section className="mb-16">
      <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="space-y-4">
          <AccordionItem value="item-1" className="border border-gray-200 rounded-lg">
            <AccordionTrigger className="px-4 py-3 hover:no-underline">
              <span className="font-medium text-gray-900 text-left">What is AI-powered digital onboarding?</span>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-3 text-gray-600">
              AI-powered digital onboarding uses artificial intelligence to streamline the process of adopting new technologies in your business. It helps identify the right solutions for your needs, automates implementation steps, and provides personalized guidance throughout the transformation journey.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-2" className="border border-gray-200 rounded-lg">
            <AccordionTrigger className="px-4 py-3 hover:no-underline">
              <span className="font-medium text-gray-900 text-left">Is my data secure when completing this assessment?</span>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-3 text-gray-600">
              Yes, we take data security very seriously. All information is encrypted and stored securely. We only use your data to provide personalized recommendations and never share it with third parties without your explicit consent.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-3" className="border border-gray-200 rounded-lg">
            <AccordionTrigger className="px-4 py-3 hover:no-underline">
              <span className="font-medium text-gray-900 text-left">Do I need technical expertise to complete the assessment?</span>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-3 text-gray-600">
              No technical expertise is required. The assessment is designed to be accessible to business leaders and IT professionals alike. We use plain language and provide explanations for technical terms where necessary.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-4" className="border border-gray-200 rounded-lg">
            <AccordionTrigger className="px-4 py-3 hover:no-underline">
              <span className="font-medium text-gray-900 text-left">How long does it take to implement AI solutions after the assessment?</span>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-3 text-gray-600">
              Implementation timelines vary based on your organization's readiness and the complexity of the solutions. Simple AI implementations can be completed in a few weeks, while more comprehensive transformations may take several months. Our team provides detailed timelines as part of your personalized plan.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}
