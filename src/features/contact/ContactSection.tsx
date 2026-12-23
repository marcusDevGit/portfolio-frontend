import { useContactStore } from "../../shared/stores/useContactStore";
import { useProfileStore } from "../../shared/stores/useProfileStore";
import React, { useState } from "react";
import { ScrollReveal } from "../../shared/components/motion/ScrollReveal";
import { toast } from "sonner";

export function ContactSection() {
  const { formData, setFormData, resetForm } = useContactStore();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  const whatsapp = useProfileStore((state) => state.profile?.whatsapp || null);
  const fetchProfile = useProfileStore((state) => state.fetchProfile);

  // Busca as informações do WhatsApp cadastrado
  React.useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;
    setFormData({ [name]: value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/contact`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Erro ao enviar mensagem");
        setStatus("idle");
        return;
      }
      toast.success("Mensagem enviada com sucesso!");
      resetForm();
      setStatus("sent");
      setTimeout(() => setStatus("idle"), 3000);
    } catch {
      toast.error("Não foi possível enviar a mensagem. Tente novamente!");
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  }

  return (
    <section
      id="contact"
      className="relative z-10 max-w-[1200px] mx-auto px-6 py-16 md:py-20"
    >
      <ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-widest text-(--accent-primary) mb-3 block">
              Contato
            </span>
            <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-[-0.04em] text-(--text-primary) mb-4">
              Vamos conversar
            </h2>
            <p className="text-[15px] text-(--text-secondary) leading-relaxed max-w-[42ch]">
              Aberto a oportunidades, freelas e colaborações. Me manda uma
              mensagem.
            </p>
            {whatsapp && (
              <div className="mt-6">
                <a
                  href={`https://wa.me/${(() => {
                    const digits = whatsapp.replace(/\D/g, "");
                    return digits.length === 10 || digits.length === 11
                      ? `55${digits}`
                      : digits;
                  })()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded border border-(--border-subtle) bg-(--bg-surface) hover:border-(--border-bright) font-mono text-xs text-(--accent-primary) transition-colors duration-120"
                >
                  Conversar direto no WhatsApp →
                </a>
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 flex flex-col gap-4 bg-(--bg-surface) border border-(--border-subtle) rounded-md p-6 md:p-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="name"
                  className="font-mono text-xs uppercase tracking-wider text-(--text-muted)"
                >
                  Nome
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Seu nome"
                  className="bg-(--bg-surface-elevated) border border-(--border-subtle) rounded px-3.5 py-2.5 text-sm text-(--text-primary) placeholder:text-(--text-muted) focus:outline-none focus:border-(--border-bright) transition-colors duration-120"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="email"
                  className="font-mono text-xs uppercase tracking-wider text-(--text-muted)"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                  className="bg-(--bg-surface-elevated) border border-(--border-subtle) rounded px-3.5 py-2.5 text-sm text-(--text-primary) placeholder:text-(--text-muted) focus:outline-none focus:border-(--border-bright) transition-colors duration-120"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="message"
                className="font-mono text-xs uppercase tracking-wider text-(--text-muted)"
              >
                Mensagem
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Olá Marcus, gostaria de..."
                className="bg-(--bg-surface-elevated) border border-(--border-subtle) rounded px-3.5 py-2.5 text-sm text-(--text-primary) placeholder:text-(--text-muted) focus:outline-none focus:border-(--border-bright) transition-colors duration-120 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending" || status === "sent"}
              className="mt-2 self-start px-5 py-2.5 rounded bg-(--accent-primary) text-(--on-primary) font-medium text-sm hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed transition-opacity duration-120 cursor-pointer"
            >
              {status === "sent"
                ? "✓ Enviado!"
                : status === "sending"
                  ? "Enviando..."
                  : status === "error"
                    ? "✗ Erro — tente novamente"
                    : "Enviar mensagem"}
            </button>
          </form>
        </div>
      </ScrollReveal>
    </section>
  );
}
