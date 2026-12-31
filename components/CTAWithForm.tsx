"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import {
  GoogleReCaptchaProvider,
  useGoogleReCaptcha,
} from "react-google-recaptcha-v3";
import { addContactAction } from "@/app/actions/contact";

const ContactForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { executeRecaptcha } = useGoogleReCaptcha();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePhoneChange = (phone: string) => {
    setForm({ ...form, phone });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (!executeRecaptcha) {
        toast.error("reCAPTCHA is not ready yet. Please try again.");
        setIsLoading(false);
        return;
      }

      const token = await executeRecaptcha("submit_contact_form");

      if (!token) {
        toast.error("Failed to generate reCAPTCHA token. Please try again.");
        setIsLoading(false);
        return;
      }

      const result = await addContactAction({
        ...form,
        recaptchaToken: token,
      });

      if (result.success) {
        toast.success(result.message || "Message sent successfully!");
        setSubmitted(true);
        setForm({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        toast.error(result.message || "Something went wrong!");
      }
    } catch (error) {
      console.error("Contact form submission error:", error);
      toast.error("Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="contact-form-section relative py-10 sm:py-16 bg-marigold text-center text-dark">
      <div className="max-w-4xl mx-auto px-3 sm:px-4">
        <h2 className="text-lg sm:text-2xl md:text-4xl font-semibold px-2">
          Let&rsquo;s Build Something Golden
        </h2>
        <p className="mt-1 sm:mt-2 text-xs sm:text-base text-dark px-2">
          Have a project idea? Contact us to start your custom project today.
        </p>

        {submitted ? (
          <div
            key="thanks"
            className="mt-4 sm:mt-6 text-dark bg-white p-3 sm:p-4 rounded-input shadow-md text-sm sm:text-base"
          >
            Thank you! Your message has been sent.
          </div>
        ) : (
          <form
            key="form"
            onSubmit={handleSubmit}
            className="mt-4 sm:mt-8 space-y-2.5 sm:space-y-4 text-left"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-4">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-input bg-white text-dark placeholder:text-muted-warm focus:outline-none focus:ring-2 focus:ring-marigold text-sm sm:text-base"
              />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-input bg-white text-dark placeholder:text-muted-warm focus:outline-none focus:ring-2 focus:ring-marigold text-sm sm:text-base"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-4">
              <div className="overflow-hidden">
                <PhoneInput
                  country={"in"}
                  value={form.phone}
                  onChange={handlePhoneChange}
                  inputStyle={{
                    width: "100%",
                    height: "42px",
                    border: "1px solid var(--color-border-warm)",
                    borderRadius: "6px",
                    paddingLeft: "48px",
                    backgroundColor: "var(--color-white)",
                    color: "var(--color-dark)",
                    fontSize: "14px",
                    maxWidth: "100%",
                  }}
                  containerStyle={{
                    width: "100%",
                    maxWidth: "100%",
                    overflow: "hidden",
                  }}
                  buttonStyle={{
                    border: "1px solid var(--color-border-warm)",
                    borderRight: "none",
                    height: "42px",
                    maxWidth: "48px",
                  }}
                />
              </div>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Subject"
                required
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-input bg-white text-dark placeholder:text-muted-warm focus:outline-none focus:ring-2 focus:ring-marigold text-sm sm:text-base"
              />
            </div>

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your Message"
              required
              rows={4}
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-input bg-white text-dark placeholder:text-muted-warm focus:outline-none focus:ring-2 focus:ring-marigold text-sm sm:text-base"
            ></textarea>

            <div className="flex justify-center">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full sm:w-auto bg-black text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-full hover:bg-black/90 transition disabled:opacity-50 text-sm sm:text-base"
              >
                {isLoading ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

const CTAWithForm = () => {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  // If site key is not available, don't render the form to avoid errors
  if (!siteKey) {
    console.error(
      "reCAPTCHA site key is missing. Please check your environment variables.",
    );
    return (
      <section className="contact-form-section relative py-10 sm:py-16 bg-marigold text-center text-dark">
        <div className="max-w-4xl mx-auto px-3 sm:px-4">
          <h2 className="text-lg sm:text-2xl md:text-4xl font-semibold px-2">
            Contact Form Temporarily Unavailable
          </h2>
          <p className="mt-1 sm:mt-2 text-xs sm:text-base text-dark px-2">
            We're experiencing technical issues with our contact form. Please
            try again later or contact us directly.
          </p>
        </div>
      </section>
    );
  }

  return (
    <GoogleReCaptchaProvider reCaptchaKey={siteKey}>
      <ContactForm />
    </GoogleReCaptchaProvider>
  );
};

export default CTAWithForm;
