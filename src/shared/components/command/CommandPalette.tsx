import { useEffect } from "react";
import { Command } from "cmdk";
import { m, AnimatePresence } from "framer-motion";
import { useCommandStore } from "../../stores/useCommandStore";
import { useThemeStore } from "../../stores/useThemeStore";
import { useTerminalStore } from "../../stores/useTerminalStore";
import { useEasterEggStore } from "../../stores/useEasterEggStore";
import { useContactStore } from "../../stores/useContactStore";
import { useProfileStore } from "../../stores/useProfileStore";
import {
  Briefcase,
  FileText,
  Mail,
  Sun,
  Terminal,
  Play,
  ShieldAlert,
} from "lucide-react";
import { toast } from "sonner";

export function CommandPalette() {
  const { isOpen, close, toggle } = useCommandStore();
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const openTerminal = useTerminalStore((state) => state.open);

  const setHistory = useTerminalStore((state) => state.setHistory);

  const toggleMatrix = useEasterEggStore((state) => state.toggleMatrix);
  const isMatrixActive = useEasterEggStore((state) => state.isMatrixActive);
  const setFormData = useContactStore((state) => state.setFormData);

  const cvUrl = useProfileStore((state) => state.profile?.cvUrl || null);
  const fetchProfile = useProfileStore((state) => state.fetchProfile);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        toggle();
      }
      if (e.key === "Escape" && isOpen) {
        close();
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [toggle, isOpen, close]);

  const runCommand = (action: () => void) => {
    action();
    close();
  };
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-100 flex items-start justify-center pt-[15vh] px-4">
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="absolute inset-0 bg-(--scrim)/65 backdrop-blur-sm cursor-pointer"
          />

          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="Paleta de comandos"
            initial={{ opacity: 0, scale: 0.98, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -8 }}
            transition={{ duration: 0.14, ease: [0.2, 0, 0, 1] }}
            className="relative w-full max-w-xl overflow-hidden rounded-md bg-(--bg-surface) border border-(--border-bright) shadow-2xl"
          >
            <Command
              className="w-full"
              loop
              onKeyDown={(e) => {
                if (e.key === "Escape") close();
              }}
            >
              <div className="flex items-center justify-between border-b border-(--border-subtle) px-4">
                <Command.Input
                  autoFocus
                  placeholder="O que você procura?"
                  className="w-full bg-transparent py-3.5 text-(--text-primary) placeholder:text-(--text-muted) focus:outline-none text-[15px]"
                />
                <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded-xs bg-(--bg-surface-elevated) border border-(--border-subtle) text-(--text-muted) shrink-0">
                  ESC
                </kbd>
              </div>
              <Command.List className="max-h-75 overflow-y-auto p-2">
                <Command.Empty className="py-6 text-center text-sm text-(--text-muted)">
                  Nenhum resultado encontrado.
                </Command.Empty>
                <Command.Group
                  heading="Navegação"
                  className="font-mono text-[11px] uppercase tracking-widest text-(--text-muted) px-2 py-2"
                >
                  <Command.Item
                    onSelect={() =>
                      runCommand(() => {
                        document
                          .getElementById("projects")
                          ?.scrollIntoView({ behavior: "smooth" });
                      })
                    }
                    className="flex items-center gap-3 px-3 py-2.5 mt-1 text-sm text-(--text-secondary) rounded cursor-pointer data-[selected=true]:bg-(--bg-surface-elevated) data-[selected=true]:text-(--text-primary) transition-colors"
                  >
                    <Briefcase size={15} /> Meus Projetos
                  </Command.Item>
                </Command.Group>
                <Command.Group
                  heading="Ações"
                  className="font-mono text-[11px] uppercase tracking-widest text-(--text-muted) px-2 pt-3 mt-2 border-t border-(--border-subtle)"
                >
                  <Command.Item
                    onSelect={() =>
                      runCommand(() =>
                        window.open(
                          cvUrl || "/curriculo.pdf",
                          "_blank",
                          "noopener,noreferrer",
                        ),
                      )
                    }
                    className="flex items-center gap-3 px-3 py-2.5 mt-1 text-sm text-(--text-secondary) rounded cursor-pointer data-[selected=true]:bg-(--bg-surface-elevated) data-[selected=true]:text-(--text-primary) transition-colors"
                  >
                    <FileText size={15} /> Baixar Currículo
                  </Command.Item>
                  <Command.Item
                    onSelect={() =>
                      runCommand(() => {
                        navigator.clipboard.writeText(
                          "marcus_psc@hotmail.com",
                        );
                        toast.success(
                          "Email copiado para área de transferência!",
                        );
                      })
                    }
                    className="flex items-center gap-3 px-3 py-2.5 mt-0.5 text-sm text-(--text-secondary) rounded cursor-pointer data-[selected=true]:bg-(--bg-surface-elevated) data-[selected=true]:text-(--text-primary) transition-colors"
                  >
                    <Mail size={15} /> Copiar E-mail
                  </Command.Item>
                  <Command.Item
                    onSelect={() =>
                      runCommand(() => {
                        toggleTheme();
                      })
                    }
                    className="flex items-center gap-3 px-3 py-2.5 mt-0.5 text-sm text-(--text-secondary) rounded cursor-pointer data-[selected=true]:bg-(--bg-surface-elevated) data-[selected=true]:text-(--text-primary) transition-colors"
                  >
                    <Sun size={15} /> Alternar Tema Escuro/Claro
                  </Command.Item>
                  <Command.Item
                    onSelect={() =>
                      runCommand(() => {
                        openTerminal();
                      })
                    }
                    className="flex items-center gap-3 px-3 py-2.5 mt-0.5 text-sm text-(--text-secondary) rounded cursor-pointer data-[selected=true]:bg-(--bg-surface-elevated) data-[selected=true]:text-(--text-primary) transition-colors"
                  >
                    <Terminal size={15} /> Abrir Terminal Interativo
                  </Command.Item>
                </Command.Group>
                <Command.Group
                  heading="Segredos"
                  className="font-mono text-[11px] uppercase tracking-widest text-(--text-muted) px-2 pt-3 mt-2 border-t border-(--border-subtle)"
                >
                  <Command.Item
                    onSelect={() =>
                      runCommand(() => {
                        toggleMatrix();
                      })
                    }
                    className="flex items-center gap-3 px-3 py-2.5 mt-1 text-sm text-(--text-secondary) rounded cursor-pointer data-[selected=true]:bg-(--bg-surface-elevated) data-[selected=true]:text-(--text-primary) transition-colors"
                  >
                    <Terminal size={15} className="text-(--accent-primary)" />{" "}
                    {isMatrixActive
                      ? "Desativar Modo Hacker"
                      : "Ativar Modo Hacker (Matrix)"}
                  </Command.Item>
                  <Command.Item
                    onSelect={() =>
                      runCommand(() => {
                        openTerminal();
                        setHistory([
                          { type: "input", text: "npm run dev" },
                          {
                            type: "output",
                            text: "> portfolio-frontend@1.0.0 dev\n> vite\n\n  VITE ready in 150 ms\n\n  ➜  Local:   http://localhost:5173/\n  ➜  Network: use --host to expose\n  ➜  press h + enter to show help",
                          },
                        ]);
                      })
                    }
                    className="flex items-center gap-3 px-3 py-2.5 mt-0.5 text-sm text-(--text-secondary) rounded cursor-pointer data-[selected=true]:bg-(--bg-surface-elevated) data-[selected=true]:text-(--text-primary) transition-colors"
                  >
                    <Play size={15} className="text-(--accent-primary)" />{" "}
                    Executar npm run dev
                  </Command.Item>
                  <Command.Item
                    onSelect={() =>
                      runCommand(() => {
                        document
                          .getElementById("contact")
                          ?.scrollIntoView({ behavior: "smooth" });

                        setFormData({
                          name: "Sudo Recrutador",
                          email: "recrutador@empresa.com",
                          message:
                            "Olá Marcus! Digitei 'sudo hire-me' na Command Palette e o acesso de administrador foi concedido. Gostaria de agendar uma conversa para te contratar!",
                        });

                        setTimeout(() => {
                          document.getElementById("name")?.focus();
                        }, 800);
                      })
                    }
                    className="flex items-center gap-3 px-3 py-2.5 mt-0.5 text-sm text-(--text-secondary) rounded cursor-pointer data-[selected=true]:bg-(--bg-surface-elevated) data-[selected=true]:text-(--text-primary) transition-colors"
                  >
                    <ShieldAlert
                      size={15}
                      className="text-(--accent-primary)"
                    />{" "}
                    Executar sudo hire-me
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
