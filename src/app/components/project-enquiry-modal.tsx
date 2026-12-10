import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
    X,
    ArrowRight,
    Sparkles,
    User,
    Mail,
    Phone,
    Building2,
    BriefcaseBusiness,
    ShieldCheck,
} from "lucide-react";
import * as Select from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import Logo from "../../../assets/logo/Name logo.svg"

interface ProjectInquiryModalProps {
    onClose: () => void;
}

const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "rgba(90,86,194,0.07)",
    border: "1px solid rgba(90,86,194,0.25)",
    borderRadius: "10px",
    padding: "12px 14px",
    color: "#FFFFFF",
    outline: "none",
    fontSize: "14px",
    fontFamily: "Inter, sans-serif",
};

const labelStyle: React.CSSProperties = {
    display: "block",
    color: "#B8B8D4",
    fontSize: "13px",
    fontWeight: 500,
    marginBottom: "8px",
};

const selectStyle: React.CSSProperties = {
    ...inputStyle,
    color: "#FFFFFF",
    colorScheme: "dark",
    backgroundColor: "#191A30",
};

const optionStyle: React.CSSProperties = {
    backgroundColor: "#191A30",
    color: "#FFFFFF",
};

const PROJECT_INQUIRY_EMAIL = "hariharan12671@gmail.com";

export default function ProjectInquiryModal({
    onClose,
}: ProjectInquiryModalProps) {

    const [status, setStatus] = useState<
        "idle" | "submitting" | "success" | "error"
    >("idle");


    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleEscape);

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleEscape);
        };
    }, [onClose]);


    
const handleSubmit = async (
  event: React.FormEvent<HTMLFormElement>
) => {
  event.preventDefault();

  // Save the form reference before the async operation
  const form = event.currentTarget;

  setStatus("submitting");

  const formData = new FormData(form);

  formData.append(
    "_subject",
    "New Project Inquiry - NexShine"
  );

  try {
    const response = await fetch(
      "https://formspree.io/f/xoewvzve",
      {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to submit inquiry");
    }

    // Reset using the saved form reference
    form.reset();

    // Display success screen
    setStatus("success");

  } catch (error) {
    console.error("Form submission error:", error);
    setStatus("error");
  }
};



    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5"
            style={{
                background: "rgba(5,6,18,0.82)",
                backdropFilter: "blur(14px)",
            }}
        >
            <motion.div
                initial={{ opacity: 0, y: 35, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.97 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                className="relative w-full max-w-[680px] max-h-[92vh] overflow-y-auto rounded-3xl"
                style={{
                    background: "linear-gradient(145deg, #17182F, #101122 75%)",
                    border: "1px solid rgba(143,139,255,0.3)",
                    boxShadow:
                        "0 30px 100px rgba(0,0,0,0.65), 0 0 50px rgba(90,86,194,0.12)",
                }}
            >
                {/* Top glow */}
                <div
                    className="absolute top-0 left-0 right-0 h-40 pointer-events-none"
                    style={{
                        background:
                            "radial-gradient(ellipse at top, rgba(90,86,194,0.22), transparent 70%)",
                    }}
                />

                {/* Header */}
                <div className="relative px-5 sm:px-8 pt-7 pb-6"
                    style={{ borderBottom: "1px solid rgba(90,86,194,0.17)" }}
                >
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close project inquiry"
                        className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center rounded-xl text-[#B8B8D4] hover:text-white hover:bg-white/10 transition"
                        style={{ border: "1px solid rgba(90,86,194,0.2)" }}
                    >
                        <X size={18} />
                    </button>

                    <div
                        className="inline-flex items-center gap-2  rounded-full text-[10px] sm:text-xs  mb-5"
                    >
                       <img src={Logo} width={200}/>
                    </div>

                    <h2
                        id="project-modal-title"
                        className="font-display font-bold text-white text-3xl sm:text-4xl leading-tight mb-3"
                    >
                        Let's Build Something{" "}
                        <span className="gradient-text">Great.</span>
                    </h2>

                    <p className="text-sm sm:text-base leading-relaxed max-w-lg"
                        style={{ color: "#B8B8D4" }}
                    >
                        Tell us about your idea. Share a few details and let's explore
                        how NexShine can bring it to life.
                    </p>
                </div>
                {status === "success" ? (
                    <div className="relative px-6 py-16 text-center">

                        <div className="mx-auto mb-6 w-16 h-16 rounded-full
      flex items-center justify-center"
                            style={{
                                background: "rgba(90,86,194,0.18)",
                                border: "1px solid rgba(143,139,255,0.4)",
                            }}
                        >
                            <ShieldCheck size={32} color="#8F8BFF" />
                        </div>

                        <h3 className="text-2xl font-bold text-white mb-3">
                            Inquiry Received!
                        </h3>

                        <p className="text-sm leading-relaxed mb-8"
                            style={{ color: "#B8B8D4" }}
                        >
                            Thank you for considering NexShine.
                            We've received your project details and will
                            get back to you soon.
                        </p>

                        <button
                            onClick={onClose}
                            className="btn-primary px-8 py-3 rounded-xl font-semibold"
                        >
                            Back to Website
                        </button>

                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="relative px-5 sm:px-8 py-7">

                        <div className="flex items-center gap-2 mb-5">
                            <User size={16} style={{ color: "#8F8BFF" }} />
                            <h3 className="font-display font-semibold text-white text-base">
                                Your Information
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">

                            <div>
                                <label style={labelStyle}>Full Name *</label>
                                <input
                                    name="name"
                                    required
                                    autoComplete="name"
                                    placeholder="Enter your full name"
                                    style={inputStyle}
                                    className="focus:border-[#8F8BFF] transition-colors"
                                />
                            </div>

                            <div>
                                <label style={labelStyle}>Email Address *</label>
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    placeholder="you@example.com"
                                    style={inputStyle}
                                    className="focus:border-[#8F8BFF] transition-colors"
                                />
                            </div>

                            <div>
                                <label style={labelStyle}>Phone Number *</label>
                                <input
                                    name="phone"
                                    type="tel"
                                    required
                                    autoComplete="tel"
                                    placeholder="+91 XXXXX XXXXX"
                                    style={inputStyle}
                                    className="focus:border-[#8F8BFF] transition-colors"
                                />
                            </div>

                            <div>
                                <label style={labelStyle}>Company Name</label>
                                <input
                                    name="company"
                                    autoComplete="organization"
                                    placeholder="Your company (optional)"
                                    style={inputStyle}
                                    className="focus:border-[#8F8BFF] transition-colors"
                                />
                            </div>

                        </div>

                        <div className="flex items-center gap-2 mb-5">
                            <BriefcaseBusiness size={16} style={{ color: "#8F8BFF" }} />
                            <h3 className="font-display font-semibold text-white text-base">
                                Project Details
                            </h3>
                        </div>

                        <div className="space-y-5">


                            <div>
                                <label style={labelStyle}>
                                    What service do you need? *
                                </label>

                                <Select.Root name="service" required>
                                    <Select.Trigger
                                        className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm text-white outline-none transition-all duration-300 focus:border-[#8F8BFF]"
                                        style={{
                                            background: "rgba(90,86,194,0.07)",
                                            border: "1px solid rgba(90,86,194,0.25)",
                                        }}
                                    >
                                        <Select.Value placeholder="Select a service" />
                                        <Select.Icon>
                                            <ChevronDown size={17} className="text-[#B8B8D4]" />
                                        </Select.Icon>
                                    </Select.Trigger>

                                    <Select.Portal>
                                        <Select.Content
                                            position="popper"
                                            sideOffset={8}
                                            align="start"
                                            className="z-[200] w-[var(--radix-select-trigger-width)] overflow-hidden rounded-2xl p-1.5"
                                            style={{
                                                background: "rgba(23,24,47,0.98)",
                                                border: "1px solid rgba(143,139,255,0.3)",
                                                boxShadow:
                                                    "0 20px 50px rgba(0,0,0,0.55), 0 0 25px rgba(90,86,194,0.12)",
                                                backdropFilter: "blur(20px)",
                                            }}
                                        >
                                            <Select.Viewport className="max-h-64 overflow-y-auto">

                                                {[
                                                    "AI Chatbots & Assistants",
                                                    "AI-Powered Web Applications",
                                                    "Custom Web Development",
                                                    "SaaS & Digital Products",
                                                    "Mobile App Development",
                                                    "UI/UX & Graphic Design",
                                                    "AI Automation & Business Solutions",
                                                    "Digital Marketing",
                                                    "Social Media Management",
                                                    "Multiple Services",
                                                    "Other",
                                                ].map((service) => (
                                                    <Select.Item
                                                        key={service}
                                                        value={service}
                                                        className="relative flex items-center justify-between cursor-pointer select-none rounded-xl px-3 py-3 text-sm text-[#B8B8D4] outline-none transition-all duration-200 data-[highlighted]:bg-[#5A56C2]/25 data-[highlighted]:text-white data-[state=checked]:bg-[#5A56C2]/20 data-[state=checked]:text-white"
                                                    >
                                                        <Select.ItemText>{service}</Select.ItemText>

                                                        <Select.ItemIndicator>
                                                            <Check size={15} className="text-[#8F8BFF]" />
                                                        </Select.ItemIndicator>
                                                    </Select.Item>
                                                ))}

                                            </Select.Viewport>
                                        </Select.Content>
                                    </Select.Portal>
                                </Select.Root>
                            </div>



                            <div>
                                <label style={labelStyle}>Tell us about your project *</label>
                                <textarea
                                    name="message"
                                    required
                                    rows={4}
                                    minLength={10}
                                    placeholder="Describe your idea, requirements, challenges or what you want to achieve..."
                                    style={{
                                        ...inputStyle,
                                        resize: "vertical",
                                        minHeight: 110,
                                    }}
                                    className="focus:border-[#8F8BFF] transition-colors"
                                />
                            </div>

                        </div>

                        {/* Submit */}
                        <div className="mt-7">
                            <button
                                type="submit"
                                className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-sm btn-primary"
                            >
                                Submit Project Inquiry
                                <ArrowRight size={17} />
                            </button>

                            <div className="flex items-center justify-center gap-2 mt-4">
                                <ShieldCheck size={14} style={{ color: "#8F8BFF" }} />
                                <p className="text-xs" style={{ color: "#8585A5" }}>
                                    Your project details are treated confidentially.
                                </p>
                            </div>
                        </div>

                    </form>
                )}
            </motion.div>
        </motion.div>
    );
}
