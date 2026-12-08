import emailjs from "@emailjs/browser";
import React, { useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { emailjsConfig, profile } from "../../constants";
import SectionHeader from "../SectionHeader/SectionHeader";
import Reveal from "../Reveal/Reveal";

const Contact = () => {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    setIsSending(true);
    try {
      // sendForm returns a promise — await it so failures are reported honestly.
      await emailjs.sendForm(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        form.current,
        emailjsConfig.publicKey
      );
      form.current.reset();
      toast.success("Message sent successfully!", {
        position: "top-right",
        autoClose: 3000,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "dark",
      });
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Failed to send message. Please try again.", {
        position: "top-right",
        autoClose: 3000,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "dark",
      });
    } finally {
      setIsSending(false);
    }
  };

  const inputClasses =
    "w-full rounded-xl border border-white/10 bg-[#0d0a24] px-4 py-3 text-white placeholder-gray-600 transition-colors duration-300 focus:border-[#8245ec] focus:outline-none";

  return (
    <section id="contact" className="border-t border-white/5 py-24 sm:py-28">
      <ToastContainer />
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Contact"
            title="Get In Touch"
            lede="I'm open to new opportunities and interesting engineering problems — send a message and I'll get back to you."
          />
        </Reveal>

        <Reveal>
          <div className="mx-auto w-full max-w-xl rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-10">
            <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-5">
              <div>
                <label
                  htmlFor="user_name"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Name
                </label>
                <input
                  id="user_name"
                  type="text"
                  name="user_name"
                  placeholder="Your name"
                  required
                  autoComplete="name"
                  className={inputClasses}
                />
              </div>
              <div>
                <label
                  htmlFor="user_email"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Email
                </label>
                <input
                  id="user_email"
                  type="email"
                  name="user_email"
                  placeholder="Your email"
                  required
                  autoComplete="email"
                  className={inputClasses}
                />
              </div>
              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  required
                  className={inputClasses}
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Message"
                  rows={5}
                  required
                  className={inputClasses}
                />
              </div>
              <button
                type="submit"
                disabled={isSending}
                className={`mt-2 rounded-full py-3 text-sm font-semibold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a855f7] ${
                  isSending
                    ? "cursor-not-allowed bg-white/10 text-gray-500"
                    : "bg-[#8245ec] text-white hover:bg-[#9a63f0]"
                }`}
              >
                {isSending ? "Sending…" : "Send Message"}
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-gray-500">
              Prefer email or socials? Find me on{" "}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white"
              >
                GitHub
              </a>{" "}
              or{" "}
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white"
              >
                LinkedIn
              </a>
              .
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
