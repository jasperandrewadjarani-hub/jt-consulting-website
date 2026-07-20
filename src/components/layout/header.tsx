"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { Container } from "@/components/layout/container";
import { nav } from "@/lib/site-config";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-hairline bg-paper/95 backdrop-blur supports-backdrop-filter:bg-paper/80">
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center" aria-label="JT Consulting & Analytics — Home">
          <Image
            src="/images/logo-transparent.png"
            alt="JT Consulting & Analytics"
            width={160}
            height={50}
            priority
            className="h-8 w-auto md:h-9"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
          <Button
            render={<Link href="/contact" />}
            className="rounded-full bg-cobalt px-6 text-white hover:bg-cobalt/90"
          >
            Start a conversation
          </Button>
        </nav>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" aria-label="Open menu" />
              }
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                {nav.map((item) => (
                  <SheetClose
                    key={item.href}
                    render={<Link href={item.href} />}
                    className="rounded-lg px-2 py-3 text-base font-medium text-ink hover:bg-mist"
                  >
                    {item.label}
                  </SheetClose>
                ))}
                <SheetClose
                  render={<Link href="/contact" />}
                  className="mt-2 rounded-full bg-cobalt px-4 py-3 text-center text-base font-medium text-white"
                >
                  Start a conversation
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}
