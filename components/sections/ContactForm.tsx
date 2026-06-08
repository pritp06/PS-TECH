"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ArrowRight, Loader2 } from "lucide-react";

export const ContactForm = () => {
  const [formState, setFormState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setFormState("loading");
    setErrorMessage("");
    
    const formData = new FormData(form);
    
    formData.append("access_key", "6e7dce59-7354-485e-b232-a553ee8528f6");
    formData.append("subject", `New Project Inquiry from ${formData.get("firstName")} ${formData.get("lastName")}`);
    formData.append("from_name", "PS-Tech Contact Form");

    try {
      console.log('Submitting form to Web3Forms...');
      
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to send message");
      }

      console.log('Web3Forms Success:', result);
      
      setFormState("success");
      form.reset();
    } catch (error: any) {
      console.error('Form Submission Error:', error);
      
      setErrorMessage(error.message || "Something went wrong. Please try again.");
      setFormState("error");
      
      setTimeout(() => setFormState("idle"), 5000);
    }
  };

  return (
    <div className="relative group">
      {/* Glass container */}
      <div className="absolute inset-0 bg-accent/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      
      <div className="relative p-8 md:p-12 rounded-[2.5rem] bg-white/[0.02] border border-white/10 backdrop-blur-sm shadow-2xl">
        <AnimatePresence mode="wait">
          {formState === "success" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 className="w-10 h-10 text-accent" />
              </div>
              <p className="text-white text-xl font-medium mb-10 max-w-sm mx-auto">
                Your project inquiry has been sent successfully.
              </p>
              <button 
                onClick={() => setFormState("idle")}
                className="text-accent text-[10px] font-bold uppercase tracking-[0.2em] hover:text-white transition-colors"
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <motion.form 
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              onSubmit={handleSubmit} 
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1">First Name</label>
                  <input 
                    required
                    name="firstName"
                    type="text" 
                    placeholder="John"
                    className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-accent/60 focus:bg-white/[0.05] focus:ring-4 focus:ring-accent/5 transition-all duration-300"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1">Last Name</label>
                  <input 
                    required
                    name="lastName"
                    type="text" 
                    placeholder="Doe"
                    className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-accent/60 focus:bg-white/[0.05] focus:ring-4 focus:ring-accent/5 transition-all duration-300"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1">Email Address</label>
                <input 
                  required
                  name="email"
                  type="email" 
                  placeholder="john@company.com"
                  className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-accent/60 focus:bg-white/[0.05] focus:ring-4 focus:ring-accent/5 transition-all duration-300"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1">Describe Your Project</label>
                <textarea 
                  required
                  name="description"
                  rows={5}
                  placeholder="Tell us about what you're looking to build..."
                  className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-accent/60 focus:bg-white/[0.05] focus:ring-4 focus:ring-accent/5 transition-all duration-300 resize-none"
                />
              </div>

              {formState === "error" && (
                <motion.p 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-xs font-medium ml-1"
                >
                  {errorMessage}
                </motion.p>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={formState === "loading"}
                className="w-full py-5 bg-accent hover:bg-accent-hover text-white font-bold rounded-2xl flex items-center justify-center gap-3 transition-all duration-300 shadow-xl shadow-accent/20 disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                {formState === "loading" ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <span className="text-[10px] uppercase tracking-[0.2em]">Start Project</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
