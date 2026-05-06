import { motion } from "framer-motion";
import { useState } from "react";
import { CheckCircle2, Mail, Phone, MapPin, Send } from "lucide-react";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";

const availability = [
  "Freelance Projects",
  "Full-time Opportunities",
  "Product Development",
  "Collaborations",
];

export const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // ✅ Send ALL fields properly
      const templateParams = {
        title: "New Contact Form Message", // ✅ Add title for your template
        name: form.name, // ✅ Name field
        email: form.email, // ✅ Email field
        mobileNo: "Not provided", 
        message: form.message, // ✅ Message field
        subject: form.subject, // ✅ Subject field
      };

      const result = await emailjs.send(
        "service_xrnytr7", // Replace with your Service ID
        "template_e5g7n7l", // Replace with your Template ID
        templateParams,
        "wVaU7LCge6xEIHuqH", // Replace with your Public Key
      );

      if (result.status === 200) {
        toast.success("Message sent successfully! 📬");
        setForm({ name: "", email: "", subject: "", message: "" });
      }
    } catch (error) {
      console.error("Email error:", error);
      toast.error("Failed to send. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      <div
        className="glow-orb w-[500px] h-[500px] bottom-0 left-1/4"
        style={{ background: "hsl(258 91% 67% / 0.25)" }}
      />
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-primary text-xs font-bold tracking-widest mb-3">
            • GET IN TOUCH
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-5">
            Let's Build Something <br /> Exceptional Together <span>🚀</span>
          </h2>
          <p className="text-muted-foreground mb-8 max-w-md">
            I'm always open to discussing new opportunities, interesting
            projects or partnerships.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="glass-card rounded-2xl p-5">
              <div className="text-sm font-bold mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" /> Currently
                Available For
              </div>
              <ul className="space-y-2">
                {availability.map((a) => (
                  <li key={a} className="text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-3 h-3 text-primary" /> {a}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <div className="text-sm font-bold mb-3">Let's Connect</div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs">
                  <Mail className="w-4 h-4 text-primary" />{" "}
                  kalaiyarasanks248@gmail.com
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <Phone className="w-4 h-4 text-primary" /> 9944363016
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <MapPin className="w-4 h-4 text-primary" /> Mallur, Salem,
                  Tamil Nadu, India
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="glass-card rounded-3xl p-6 md:p-8 space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <Field
              label="Your Name"
              placeholder="Enter your name"
              value={form.name}
              onChange={(v) => setForm({ ...form, name: v })}
            />
            <Field
              label="Your Email"
              placeholder="Enter your email"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
              type="email"
            />
          </div>
          <Field
            label="Subject"
            placeholder="What is this regarding?"
            value={form.subject}
            onChange={(v) => setForm({ ...form, subject: v })}
          />
          <div>
            <label className="text-xs font-semibold text-muted-foreground">
              Your Message
            </label>
            <textarea
              required
              rows={5}
              placeholder="Tell me about your project..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="mt-1 w-full rounded-xl border border-border bg-white/70 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
            />
          </div>
          <button
            type="submit"
            className="btn-primary w-full flex items-center justify-center gap-2"
            data-cursor="hover"
            disabled={loading}
          >
            {loading ? (
              <>
                Sending...{" "}
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              </>
            ) : (
              <>
                Send Message <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </motion.form>
      </div>
    </section>
  );
};

const Field = ({ label, value, onChange, placeholder, type = "text" }: any) => (
  <div>
    <label className="text-xs font-semibold text-muted-foreground">
      {label}
    </label>
    <input
      required
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="mt-1 w-full rounded-xl border border-border bg-white/70 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
    />
  </div>
);
