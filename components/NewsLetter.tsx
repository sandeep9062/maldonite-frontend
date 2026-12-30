"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  GoogleReCaptchaProvider,
  useGoogleReCaptcha,
} from "react-google-recaptcha-v3";
import { subscribeToNewsletterAction } from "@/app/actions/newsletter";
import toast from "react-hot-toast";

const NewsletterContent = () => {
  // State to manage the email input value
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { executeRecaptcha } = useGoogleReCaptcha();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Get reCAPTCHA token
      if (!executeRecaptcha) {
        toast.error("reCAPTCHA is not ready yet. Please try again.");
        setIsLoading(false);
        return;
      }

      const recaptchaToken = await executeRecaptcha("subscribe_newsletter");

      // Call the server action with the email and reCAPTCHA token
      const result = await subscribeToNewsletterAction({ email, recaptchaToken });
      
      if (result.success) {
        toast.success(
          "Thank you for subscribing! Check your email for a confirmation.",
        );
        setEmail(""); // Clear the input field on success
      } else {
        toast.error(result.message || "Something went wrong. Please try again.");
        console.error("Subscription failed:", result.message);
      }
    } catch (err: any) {
      toast.error("Something went wrong. Please try again.");
      console.error("Subscription error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="w-full bg-white dark:bg-darkbg1 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 text-center shadow-lg transition-colors duration-300 border-2 border-gray-100 dark:border-gray-800">
          <h2 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
            Stay Ahead in the Digital Gold Rush
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
            Get exclusive insights on building, launching, and scaling digital
            products. Join our newsletter to get ahead of the curve.
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          >
            <Input
              type="email"
              placeholder="Your email address"
              aria-label="Email address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-white dark:bg-white border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-900 focus:ring-2 focus:ring-gold focus:border-transparent transition-colors duration-300"
            />
            <Button
              type="submit"
              disabled={isLoading} // Disable button while loading
              className="bg-gold hover:bg-gold/80 font-semibold text-black dark:bg-gold dark:hover:bg-gold/80 transition-colors rounded duration-300"
            >
              {isLoading ? "Joining..." : "Join the Community"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Newsletter = () => {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  // If site key is not available, don't render the form to avoid errors
  if (!siteKey) {
    console.error(
      "reCAPTCHA site key is missing. Please check your environment variables.",
    );
    return (
      <section className="w-full bg-white dark:bg-darkbg1 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 text-center shadow-lg transition-colors duration-300 border-2 border-gray-100 dark:border-gray-800">
            <h2 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
              Newsletter Temporarily Unavailable
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
              We're experiencing technical issues with our newsletter
              subscription. Please try again later or contact us directly.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <GoogleReCaptchaProvider reCaptchaKey={siteKey}>
      <NewsletterContent />
    </GoogleReCaptchaProvider>
  );
};

export default Newsletter;
