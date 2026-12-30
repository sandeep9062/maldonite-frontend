"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import toast from "react-hot-toast";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { addContactAction } from "@/app/actions/contact";
import {
  GoogleReCaptchaProvider,
  useGoogleReCaptcha,
} from "react-google-recaptcha-v3";

const PopupFormContent = ({ onClose }: { onClose: () => void }) => {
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

      const token = await executeRecaptcha("submit_popup_form");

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
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        toast.error(result.message || "Something went wrong!");
      }
    } catch (error) {
      console.error("Popup form submission error:", error);
      toast.error("Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center p-8">
        <h3 className="text-xl font-semibold">Thank you!</h3>
        <p className="mt-2">Your message has been sent.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <input
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Your Name"
        required
        className="w-full px-4 py-2 rounded-md bg-white text-black placeholder-gray-500 focus:outline-none"
      />
      <input
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Your Email"
        required
        className="w-full px-4 py-2 rounded-md bg-white text-black placeholder-gray-500 focus:outline-none"
      />
      <div className="overflow-hidden">
        <PhoneInput
          country={"in"}
          value={form.phone}
          onChange={handlePhoneChange}
          inputStyle={{
            width: "100%",
            height: "40px",
            color: "black",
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
        className="w-full px-4 py-2 rounded-md bg-white text-black placeholder-gray-500 focus:outline-none"
      />
      <textarea
        name="message"
        value={form.message}
        onChange={handleChange}
        placeholder="Your Message"
        required
        rows={3}
        className="w-full px-4 py-2 rounded-md bg-white text-black placeholder-gray-500 focus:outline-none"
      ></textarea>
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-darkbg1 text-white py-2 rounded hover:bg-darkbg2 transition disabled:opacity-50"
      >
        {isLoading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
};

export default function PopupFormModal() {
  const [show, setShow] = useState(false);
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  useEffect(() => {
    const hasShown = localStorage.getItem("popupShown");
    if (!hasShown) {
      const timer = setTimeout(() => {
        setShow(true);
        localStorage.setItem("popupShown", "true");
      }, 3000); // delay
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setShow(false);
  };

  if (!show || !siteKey) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-opacity-50 backdrop-blur-sm z-(--z-modal) flex items-center justify-center p-4">
      <div className="relative w-full max-w-lg bg-darkbg2 text-white rounded-xl shadow-2xl p-4 sm:p-8 mx-2 sm:mx-0">
        <button
          className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white hover:text-gray-400 transition p-1"
          onClick={handleClose}
        >
          <X className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
        <GoogleReCaptchaProvider reCaptchaKey={siteKey}>
          <PopupFormContent onClose={handleClose} />
        </GoogleReCaptchaProvider>
      </div>
    </div>
  );
}

