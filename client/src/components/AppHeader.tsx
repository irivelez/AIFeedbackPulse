import { Link } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

export function AppHeader() {
  const [open, setOpen] = useState(false);
  
  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-accent-600 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <Link href="/">
            <h1 className="ml-3 text-xl font-semibold text-gray-900 cursor-pointer">TechTransform</h1>
          </Link>
        </div>
        
        <nav className="hidden md:flex space-x-8">
          <Link href="/assessment">
            <span className="text-primary-600 font-medium cursor-pointer">Assessment</span>
          </Link>
          <Link href="#">
            <span className="text-gray-500 hover:text-gray-900 font-medium cursor-pointer">Resources</span>
          </Link>
          <Link href="#">
            <span className="text-gray-500 hover:text-gray-900 font-medium cursor-pointer">About</span>
          </Link>
          <Link href="#">
            <span className="text-gray-500 hover:text-gray-900 font-medium cursor-pointer">Contact</span>
          </Link>
        </nav>
        
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <nav className="flex flex-col space-y-4 mt-8">
              <Link href="/assessment" onClick={() => setOpen(false)}>
                <span className="text-primary-600 font-medium text-lg">Assessment</span>
              </Link>
              <Link href="#" onClick={() => setOpen(false)}>
                <span className="text-gray-500 hover:text-gray-900 font-medium text-lg">Resources</span>
              </Link>
              <Link href="#" onClick={() => setOpen(false)}>
                <span className="text-gray-500 hover:text-gray-900 font-medium text-lg">About</span>
              </Link>
              <Link href="#" onClick={() => setOpen(false)}>
                <span className="text-gray-500 hover:text-gray-900 font-medium text-lg">Contact</span>
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
