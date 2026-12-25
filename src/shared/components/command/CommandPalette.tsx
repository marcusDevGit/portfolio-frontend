import { useEffect, useState } from "react";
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
  Search,
  Home,
  User,
  Layers,
  Code2,
  History,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";

export function CommandPalette() {
  const { isOpen, close, toggle } = useCommandStore();
  const [search, setSearch] = useState("");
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

  const handleClose = () => {
    setSearch("");
    close();
  };

  const runCommand = (action: () => void) => {
    action();
    handleClose();
  };
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-100 flex items-start justify-center pt-[10vh] sm:pt-[14vh] px-4">
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-(--scrim)/90 cursor-pointer"
          />

          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="Paleta de comandos"
            initial={{ opacity: 0, scale: 0.98, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -8 }}
            transition={{ duration: 0.14, ease: [0.2, 0, 0, 1] }}
            className="relative w-full max-w-2xl overflow-hidden rounded-md bg-(--bg-surface) border border-(--border-bright) shadow-2xl"
          >
            <Command
              className="w-full"
              loop
              onKeyDown={(e) => {
                if (e.key === "Escape") handleClose();
              }}
            >
              <div className="flex items-center gap-3 border-b border-(--border-subtle) px-4">
                <Search
                  size={18}
                  aria-hidden="true"
                  className="text-(--accent-primary) shrink-0"
                />
                <Command.Input
                  autoFocus
                  value={search}
                  onValueChange={setSearch}
                  placeholder="Digite um comando, seção (ex: sobre) ou número (1–6)..."
                  className="w-full bg-transparent py-3.5 text-(--text-primary) placeholder:text-(--text-muted) focus:outline-none text-[15px]"
                />
                <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded-xs bg-(--bg-surface-elevated) border border-(--border-subtle) text-(--text-muted) shrink-0">
                  ESC
                </kbd>
              </div>
              <Command.List className="max-h-[55vh] sm:max-h-[420px] overflow-y-auto p-2">
                <Command.Empty className="py-6 text-center text-sm text-(--text-muted)">
                  Nenhum resultado encontrado.
                </Command.Empty>
                {search.trim().length > 0 && (
                  <Command.Group
                    heading="Navegação"
                    className="font-mono text-[11px] uppercase tracking-widest text-(--text-muted) px-2 py-2"
                  >
                    {[
                      { label: "Início", id: "top", icon: Home, keywords: ["0", "inicio", "home", "topo"] },
                      { label: "Sobre", id: "about", icon: User, keywords: ["1", "01", "sobre", "about", "bio"] },
                      { label: "Projetos", id: "projects", icon: Briefcase, keywords: ["2", "02", "projetos", "projects", "portfolio"] },
                      { label: "Stack", id: "skills", icon: Layers, keywords: ["3", "03", "stack", "skills", "habilidades", "ferramentas"] },
                      { label: "GitHub", id: "github", icon: Code2, keywords: ["4", "04", "github", "repos", "open source"] },
                      { label: "Evolução", id: "timeline", icon: History, keywords: ["5", "05", "evolucao", "evolução", "linha do tempo", "timeline", "historico"] },
                      { label: "Contato", id: "contact", icon: Mail, keywords: ["6", "06", "contato", "contact", "email", "whatsapp"] },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <Command.Item
                          key={item.id}
                          value={item.label}
                          keywords={item.keywords}
                          onSelect={() =>
                            runCommand(() => {
                              if (item.id === "top") {
                                window.scrollTo({ top: 0, behavior: "smooth" });
                                return;
                              }
                              document
                                .getElementById(item.id)
                                ?.scrollIntoView({ behavior: "smooth" });
                            })
                          }
                          className="group flex items-center justify-between gap-3 px-3 py-2 mt-0.5 text-sm text-(--text-secondary) rounded cursor-pointer data-[selected=true]:bg-(--bg-surface-elevated) data-[selected=true]:text-(--text-primary) transition-colors"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <Icon size={15} />
                            <span>Ir para {item.label}</span>
                          </span>
                          <span className="font-mono text-[11px] text-(--text-muted) opacity-0 group-data-[selected=true]:opacity-100 transition-opacity">
                            ↵
                          </span>
                        </Command.Item>
                      );
                    })}
                  </Command.Group>
                )}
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
                    className="flex items-center justify-between gap-3 px-3 py-2 mt-1 text-sm text-(--text-secondary) rounded cursor-pointer data-[selected=true]:bg-(--bg-surface-elevated) data-[selected=true]:text-(--text-primary) transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <FileText size={15} />
                      <span>Baixar Currículo</span>
                    </span>
                    <span className="font-mono text-[11px] text-(--text-muted)">
                      PDF
                    </span>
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
                    className="flex items-center justify-between gap-3 px-3 py-2 mt-0.5 text-sm text-(--text-secondary) rounded cursor-pointer data-[selected=true]:bg-(--bg-surface-elevated) data-[selected=true]:text-(--text-primary) transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Mail size={15} />
                      <span>Copiar E-mail</span>
                    </span>
                    <span className="font-mono text-[11px] text-(--text-muted)">
                      Copiar
                    </span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() =>
                      runCommand(() => {
                        toggleTheme();
                      })
                    }
                    className="flex items-center justify-between gap-3 px-3 py-2 mt-0.5 text-sm text-(--text-secondary) rounded cursor-pointer data-[selected=true]:bg-(--bg-surface-elevated) data-[selected=true]:text-(--text-primary) transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Sun size={15} />
                      <span>Alternar Tema Escuro/Claro</span>
                    </span>
                    <span className="font-mono text-[11px] text-(--text-muted)">
                      Dark / Light
                    </span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() =>
                      runCommand(() => {
                        openTerminal();
                      })
                    }
                    className="flex items-center justify-between gap-3 px-3 py-2 mt-0.5 text-sm text-(--text-secondary) rounded cursor-pointer data-[selected=true]:bg-(--bg-surface-elevated) data-[selected=true]:text-(--text-primary) transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Terminal size={15} />
                      <span>Abrir Terminal Interativo</span>
                    </span>
                    <kbd className="font-mono text-[11px] text-(--text-muted)">
                      Ctrl+`
                    </kbd>
                  </Command.Item>
                  <Command.Item
                    onSelect={() =>
                      runCommand(() =>
                        window.open(
                          "https://github.com/marcusDevGit",
                          "_blank",
                          "noopener,noreferrer",
                        ),
                      )
                    }
                    className="flex items-center justify-between gap-3 px-3 py-2 mt-0.5 text-sm text-(--text-secondary) rounded cursor-pointer data-[selected=true]:bg-(--bg-surface-elevated) data-[selected=true]:text-(--text-primary) transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <ExternalLink size={15} />
                      <span>Abrir GitHub</span>
                    </span>
                    <span className="font-mono text-[11px] text-(--text-muted)">
                      ↗
                    </span>
                  </Command.Item>
                </Command.Group>
                <Command.Group
                  heading="Segredos"
                  className="font-mono text-[11px] uppercase tracking-widest text-(--accent-primary) px-2 pt-3 mt-2 border-t border-(--border-subtle)"
                >
                  <Command.Item
                    onSelect={() =>
                      runCommand(() => {
                        toggleMatrix();
                      })
                    }
                    className="flex items-center justify-between gap-3 px-3 py-2 mt-1 text-sm text-(--text-secondary) rounded cursor-pointer data-[selected=true]:bg-(--bg-surface-elevated) data-[selected=true]:text-(--text-primary) transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Terminal size={15} className="text-(--accent-primary)" />
                      <span>
                        {isMatrixActive
                          ? "Desativar Modo Hacker"
                          : "Ativar Modo Hacker (Matrix)"}
                      </span>
                    </span>
                    <span className="font-mono text-[11px] text-(--text-muted)">
                      Konami
                    </span>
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
                    className="flex items-center justify-between gap-3 px-3 py-2 mt-0.5 text-sm text-(--text-secondary) rounded cursor-pointer data-[selected=true]:bg-(--bg-surface-elevated) data-[selected=true]:text-(--text-primary) transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Play size={15} className="text-(--accent-primary)" />
                      <span>Executar npm run dev</span>
                    </span>
                    <span className="font-mono text-[11px] text-(--text-muted)">
                      CLI
                    </span>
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
                    className="flex items-center justify-between gap-3 px-3 py-2 mt-0.5 text-sm text-(--text-secondary) rounded cursor-pointer data-[selected=true]:bg-(--bg-surface-elevated) data-[selected=true]:text-(--text-primary) transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <ShieldAlert
                        size={15}
                        className="text-(--accent-primary)"
                      />
                      <span>Executar sudo hire-me</span>
                    </span>
                    <span className="font-mono text-[11px] text-(--text-muted)">
                      Root
                    </span>
                  </Command.Item>
                </Command.Group>
              </Command.List>
              <div className="px-4 py-2.5 border-t border-(--border-subtle) bg-(--bg-surface-elevated) flex items-center justify-between font-mono text-[11px] text-(--text-muted)">
                <span>↑↓ Navegar · ↵ Selecionar · Esc Fechar</span>
                <span className="hidden sm:inline">phelyp.dev</span>
              </div>
            </Command>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
