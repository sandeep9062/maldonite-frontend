"use client";

import { getWhatsAppUrl } from "@/lib/utils";
import { Phone, Mail, MessageCircle, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function BusinessStats({ siteSettings }: { siteSettings: any }) {
  const whatsappLink = siteSettings?.whatsAppNo
    ? getWhatsAppUrl(siteSettings.whatsAppNo)
    : "#";

  return (
    <section className="bg-white dark:bg-ink-black text-dark dark:text-text-on-dark py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* --- Main Heading --- */}
        <div className="text-center mb-8 sm:mb-12">
          <p className="text-sm sm:text-base md:text-lg text-muted-warm dark:text-text-on-dark max-w-2xl mx-auto px-2">
            We're here to help! Choose the best way to contact us below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {/* --- Left Column --- */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {/* Card: Visit Our Studio */}
            <Card className="bg-white dark:bg-black hover:border-marigold border border-border-warm dark:border-white/15 p-3 sm:p-5 transition-colors">
              <CardHeader className="p-0 mb-3 flex-row items-center gap-3 sm:gap-4">
                <MapPin className="text-gold h-5 w-5 shrink-0" />
                <CardTitle className="text-sm sm:text-lg md:text-xl font-semibold">
                  Visit Our Studio
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <address className="not-italic text-xs sm:text-sm text-muted-warm dark:text-text-on-dark break-words">
                  {siteSettings?.mainOffice}
                </address>
                <a
                  href={siteSettings?.googleMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 sm:mt-3 inline-block text-xs font-semibold text-gold border-b border-gold hover:border-gold/50 transition-colors"
                >
                  Get Directions →
                </a>
              </CardContent>
            </Card>

            {/* Card: Call Us */}
            <Card className="bg-white dark:bg-black hover:border-marigold border border-border-warm dark:border-white/15 p-3 sm:p-5 transition-colors">
              <CardHeader className="p-0 mb-3 flex-row items-center gap-3 sm:gap-4">
                <Phone className="text-gold h-5 w-5 shrink-0" />
                <CardTitle className="text-sm sm:text-lg md:text-xl font-semibold">
                  Call Us
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-xs sm:text-sm text-muted-warm dark:text-text-on-dark break-words">
                  +91 {siteSettings?.contactNo1}
                </p>
                <p className="text-xs text-muted-warm dark:text-text-on-dark">
                  Mon-Fri: 9AM-6PM EST
                </p>
                <a
                  href={`tel:+91${siteSettings?.contactNo1}`}
                  className="mt-2 sm:mt-3 inline-block text-xs font-semibold text-gold border-b border-gold hover:border-gold/50 transition-colors"
                >
                  Call Now →
                </a>
              </CardContent>
            </Card>

            {/* Card: Email Us */}
            <Card className="bg-white dark:bg-black hover:border-marigold border border-border-warm dark:border-white/15 p-3 sm:p-5 transition-colors">
              <CardHeader className="p-0 mb-3 flex-row items-center gap-3 sm:gap-4">
                <Mail className="text-gold h-5 w-5 shrink-0" />
                <CardTitle className="text-sm sm:text-lg md:text-xl font-semibold">
                  Email Us
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-xs sm:text-sm text-muted-warm dark:text-text-on-dark break-words">
                  {siteSettings?.email}
                </p>
                <p className="text-xs text-muted-warm dark:text-text-on-dark">
                  Support available 24/7
                </p>
                <a
                  href={`mailto:${siteSettings?.email}`}
                  className="mt-2 sm:mt-3 inline-block text-xs font-semibold text-gold border-b border-gold hover:border-gold/50 transition-colors"
                >
                  Send Email →
                </a>
              </CardContent>
            </Card>
          </div>

          {/* --- Right Column --- */}
          <div className="lg:col-span-1 space-y-4 sm:space-y-6">
            {/* Card: Quick Actions */}
            <Card className="bg-white dark:bg-black hover:border-marigold border border-border-warm dark:border-white/15 p-3 sm:p-6 transition-colors">
              <CardHeader className="p-0 mb-3 sm:mb-4 flex-row items-center gap-3 sm:gap-4">
                <CardTitle className="text-base sm:text-xl md:text-2xl font-semibold">
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 space-y-2 sm:space-y-3">
                <a
                  href={`tel:+91${siteSettings?.contactNo1}`}
                  className="flex items-center gap-3 p-2.5 sm:p-3 rounded-input bg-cream dark:bg-ink-black hover:bg-pale-marigold/40 dark:hover:bg-white/10 transition-colors duration-200"
                >
                  <Phone className="h-5 w-5 text-gold shrink-0" />
                  <span className="font-medium text-sm sm:text-base text-dark dark:text-text-on-dark">
                    Schedule a Call
                  </span>
                </a>
                <a
                  href="/quote"
                  className="flex items-center gap-3 p-2.5 sm:p-3 rounded-input bg-cream dark:bg-ink-black hover:bg-pale-marigold/40 dark:hover:bg-white/10 transition-colors duration-200"
                >
                  <Mail className="h-5 w-5 text-gold shrink-0" />
                  <span className="font-medium text-sm sm:text-base text-dark dark:text-text-on-dark">
                    Request Quote
                  </span>
                </a>
                <Button
                  onClick={() => window.open(whatsappLink, "_blank")}
                  className="flex items-center w-full gap-3 p-2.5 sm:p-3 rounded-input bg-cream dark:bg-ink-black hover:bg-pale-marigold/40 dark:hover:bg-white/10 transition-colors duration-200 justify-start h-auto"
                >
                  <MessageCircle className="h-5 w-5 text-gold shrink-0" />
                  <span className="font-medium text-sm sm:text-base text-dark dark:text-text-on-dark">
                    Chat on WhatsApp
                  </span>
                </Button>
              </CardContent>
            </Card>

            {/* Card: Business Hours */}
            <Card className="bg-white dark:bg-black hover:border-marigold border border-border-warm dark:border-white/15 p-3 sm:p-6 transition-colors">
              <CardHeader className="p-0 mb-3 sm:mb-4 flex-row items-center gap-3 sm:gap-4">
                <Clock className="text-gold h-6 w-6 shrink-0" />
                <CardTitle className="text-base sm:text-xl md:text-2xl font-semibold">
                  Business Hours
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="text-xs sm:text-base text-dark dark:text-text-on-dark">
                  <div className="flex justify-between py-1.5 sm:py-1 border-b border-border-warm dark:border-white/15">
                    <span>Mon - Fri</span>
                    <span className="text-right">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between py-1.5 sm:py-1 border-b border-border-warm dark:border-white/15">
                    <span>Sat</span>
                    <span className="text-right">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between py-1.5 sm:py-1">
                    <span>Sun</span>
                    <span className="italic text-muted-warm dark:text-text-on-dark">Closed</span>
                  </div>
                </div>
                <div className="mt-3 sm:mt-4 p-2.5 sm:p-3 rounded-input bg-cream dark:bg-black text-xs sm:text-sm text-muted-warm dark:text-text-on-dark">
                  <p>Emergency support available 24/7 via email</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
