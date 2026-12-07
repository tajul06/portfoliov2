import Link from "next/link";
import { prisma } from "@/lib/db";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Reveal } from "@/components/reveal";
import { SITE_NAME } from "@/lib/constants";
import { ContactForm } from "@/components/contact-form";
import { ArrowLeft, Github, Linkedin, MapPin, MessageCircle } from "lucide-react";

export const revalidate = 3600;

export default async function ContactPage() {
  const profile = await prisma.profile.findFirst().catch(() => null);

  return (
    <main className="min-h-screen bg-background flex flex-col justify-between">
      <div>
        <Navbar name={profile?.name || SITE_NAME} />

        <div className="container mx-auto px-6 py-6 max-w-5xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Hero */}
        <Reveal>
          <section className="container mx-auto px-6 py-12 max-w-5xl">
            <h1 className="hero-headline mb-4">Contact</h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Open to collaborations, machine learning projects, and engineering opportunities.
            </p>
          </section>
        </Reveal>

        {/* Contact Form & Details */}
        <Reveal delay={0.1}>
          <section className="container mx-auto px-6 pb-20 max-w-5xl">
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 p-8 rounded-3xl border border-border bg-card space-y-6">
                <h2 className="text-2xl font-heading font-bold uppercase tracking-tight">Send a Message</h2>
                <ContactForm />
              </div>

              <div className="lg:col-span-5 p-8 rounded-3xl border border-border bg-card space-y-6">
                <h2 className="text-xl font-heading font-bold uppercase tracking-tight">Direct Channels</h2>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center text-foreground flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground block uppercase tracking-wider">Location</span>
                    <span className="text-foreground font-medium">
                      {profile?.location || "Dhaka, Bangladesh"}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
                  {profile?.githubUrl && (
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary inline-flex items-center gap-2"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {profile?.linkedinUrl && (
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary inline-flex items-center gap-2"
                    >
                      <Linkedin className="w-4 h-4" />
                      <span>LinkedIn</span>
                    </a>
                  )}
                  <a
                    href="https://wa.me/8801535209226"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary inline-flex items-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </Reveal>
      </div>

      <Footer name={profile?.name || SITE_NAME} />
    </main>
  );
}
