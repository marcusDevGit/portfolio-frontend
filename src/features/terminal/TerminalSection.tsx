import { useState, useEffect, useRef } from "react";
import { m, AnimatePresence } from "framer-motion";
import { useTerminalStore } from "../../shared/stores/useTerminalStore";
import { useAuthStore } from "../../shared/stores/useAuthStore";
import { X, Terminal as TerminalIcon } from "lucide-react";
import { PROJECTS } from "../projects/projects.data";

export function TerminalSection() {
  const { isOpen, close, history, setHistory, clearHistory } =
    useTerminalStore();
  const [inputVal, setInputVal] = useState("");

  const openLoginModal = useAuthStore((state) => state.openLoginModal);

  const inputRef = useRef<HTMLInputElement>(null);
  const historyEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    historyEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  useEffect(() => {
    if (!isOpen) return;
    setTimeout(() => inputRef.current?.focus(), 100);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, close]);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  const fetchHealthStatus = async (commandText: string) => {
    const apiUrl = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
    const startedAt = performance.now();

    try {
      const res = await fetch(`${apiUrl}/health`, {
        signal: AbortSignal.timeout(5000),
      });
      const apiLatency = Math.round(performance.now() - startedAt);
      const data = await res.json();

      const db = data.services?.database;
      const redis = data.services?.redis;
      const lines = [
        `Status Geral:   ${String(data.status || "ok").toUpperCase()}`,
        `API (Backend):  OK (${apiLatency}ms)`,
      ];

      if (db) {
        lines.push(
          `PostgreSQL:     ${db.status.toUpperCase()}${db.latencyMs !== null ? ` (${db.latencyMs}ms)` : ""}`,
        );
      }
      if (redis) {
        lines.push(
          `Upstash Redis:  ${redis.status.toUpperCase()}${redis.latencyMs !== null ? ` (${redis.latencyMs}ms)` : ""}`,
        );
      }
      if (data.environment) {
        lines.push(`Ambiente:       ${data.environment}`);
      }

      const output = lines.join("\n");

      const currentHistory = useTerminalStore.getState().history;
      setHistory([
        ...currentHistory,
        { type: "input", text: commandText },
        { type: "output", text: output },
      ]);
    } catch {
      const currentHistory = useTerminalStore.getState().history;
      setHistory([
        ...currentHistory,
        { type: "input", text: commandText },
        {
          type: "output",
          text: "Erro: Não foi possível consultar /health da API no momento.",
        },
      ]);
    }
  };

  const handleCommandSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    const command = inputVal.trim();
    if (!command) return;

    const normalized = command.toLowerCase();
    if (normalized === "status" || normalized === "health") {
      setInputVal("");
      void fetchHealthStatus(command);
      return;
    }

    const output = processCommand(command);

    if (output === "CLEAR_SCREEN") {
      clearHistory();
    } else {
      setHistory([
        ...history,
        { type: "input", text: command },
        { type: "output", text: output },
      ]);
    }

    setInputVal("");
  };

  const handleOpenProject = (index: number): string => {
    const projectIndex = index - 1;
    if (
      isNaN(projectIndex) ||
      projectIndex < 0 ||
      projectIndex >= PROJECTS.length
    ) {
      return `Erro: Índice de projeto inválido (1 a ${PROJECTS.length}). Use 'projects' para listar os índices.`;
    }
    const proj = PROJECTS[projectIndex];
    const urlToOpen = proj.demo || proj.github;
    if (urlToOpen) {
      window.open(urlToOpen, "_blank", "noopener,noreferrer");
      return `Abrindo o projeto "${proj.title}" em uma nova aba...`;
    }
    return `O projeto "${proj.title}" não possui link cadastrado.`;
  };

  const processCommand = (cmd: string): string => {
    const trimmed = cmd.trim().toLowerCase();

    // 1. Atalho UX: se o usuário digitou apenas o número do projeto (ex: "1")
    if (/^\d+$/.test(trimmed)) {
      return handleOpenProject(parseInt(trimmed, 10));
    }

    // 2. Atalho UX: se o usuário digitou "open 1"
    if (trimmed.startsWith("open ")) {
      const numPart = trimmed.replace("open ", "").trim();
      if (/^\d+$/.test(numPart)) {
        return handleOpenProject(parseInt(numPart, 10));
      }
    }

    const parts = cmd.trim().split(" ");
    const mainCommand = parts[0].toLowerCase();
    const args = parts.slice(1);

    switch (mainCommand) {
      case "help":
        return `Comandos disponíveis:
  help      - Exibe esta lista de ajuda.
  about     - Biografia rápida do Marcus.
  projects  - Lista de projetos em destaque.
  skills    - Tecnologias e barra de domínio técnico.
  contact   - Links e informações de e-mail.
  neofetch  - Informações completas do sistema de dev.
  status    - Verifica a saúde da API, banco e cache.
  clear     - Limpa o histórico da tela.
  exit      - Fecha a janela do terminal.
  
`;

      case "about":
        return `Marcus Phellypp - Desenvolvedor Full Stack
------------------------------------------------
Focado no desenvolvimento de interfaces modernas e APIs robustas.
Especializado no ecossistema JavaScript/TypeScript (React, Node, Prisma, PostgreSQL).
Interessado em arquitetura de software limpa, segurança, e boas práticas de UX/UI.`;

      case "projects": {
        // Se o usuário digitou "projects open 1"
        if (args[0] === "open") {
          const projectIndex = parseInt(args[1], 10);
          return handleOpenProject(projectIndex);
        }

        // Atalho UX: se o usuário digitou "projects 1"
        const potentialNum = parseInt(args[0], 10);
        if (!isNaN(potentialNum)) {
          return handleOpenProject(potentialNum);
        }

        const list = PROJECTS.map(
          (p, i) =>
            `[${i + 1}] ${p.title} - ${p.description.substring(0, 80)}...`,
        ).join("\n");

        return `Projetos em Destaque:
---------------------
${list}

👉 Digite o número do projeto (ex: '1'), 'open 1' ou 'projects open 1' para abrir o link!`;
      }

      case "skills":
        return `Main Stack:
-----------------
- React.js      [██████░░░░░]
- Node.js       [████░░░░░░░]
- PostgreSQL    [████░░░░░░░]
- TypeScript    [███░░░░░░░░]
- Prisma ORM    [███░░░░░░░░]

Architecture Focus
- Clean Architecture
- REST APIs
- Component Design
- Scalable Frontend

Currently Learning
- Docker
- DevOps
- Cloud Infrastructure`;

      case "contact":
        return `Informações de Contato:
-----------------------
E-mail:   marcus_psc@hotmail.com
GitHub:   https://github.com/marcusDevGit
LinkedIn: https://www.linkedin.com/in/marcus25-dev/`;

      case "neofetch":
        return `   .---.          visitor@phelyp.dev
  /     \\         ---------------------
  \\.---./          OS: phelyp.dev Editorial v4.0
  |  💻 |          Host: portfolio-frontend
  |     |          Shell: react-terminal-sh
  '---'            Fonts: Geist + Geist Mono
                   Theme: Editorial Dark / Light
                   Projects: ${PROJECTS.length} em produção/portfólio
                   Zustand: Active
                   Prisma Client: Connected
                   Engine: React v19 + Express v5`;

      case "clear":
        return "CLEAR_SCREEN";
      case "exit":
        setTimeout(() => close(), 500);
        return "Fechando terminal...  Bye!";
      case "login":
        openLoginModal();
        return "Iniciando sessão de autenticação... Insira suas credenciais";

      case "sudo":
        if (args[0] === "login" && args[1] === "admin") {
          openLoginModal();
          return "Modo Administrador solicitado. Insira suas credenciais no painel";
        }
        return "Error: privilégios de superusuário negados.";

      default:
        return `Comando não reconhecido: '${mainCommand}'. Digite 'help' para ver a lista de comandos.`;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
          {/* Backdrop */}
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="absolute inset-0 bg-(--scrim)/90 cursor-pointer"
          />
          {/* Janela do Terminal */}
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="Terminal Interativo"
            initial={{ opacity: 0, scale: 0.98, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 12 }}
            transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
            onClick={focusInput}
            className="relative w-full max-w-3xl h-[75vh] sm:h-120 flex flex-col rounded-md overflow-hidden bg-(--bg-surface-elevated) border border-(--border-bright) shadow-2xl text-(--accent-primary) font-mono text-[13px]"
          >
            {/* Barra superior de Cabeçalho */}
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-(--bg-surface) border-b border-(--border-subtle) select-none">
              <div className="flex items-center gap-2">
                <TerminalIcon size={14} className="text-(--accent-primary)" />
                <span className="text-xs text-(--text-secondary) font-medium">
                  visitor@phelyp.dev: ~
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline font-mono text-[11px] text-(--text-muted)">
                  Ctrl+` · Esc para fechar
                </span>
                <button
                  type="button"
                  aria-label="Fechar Terminal"
                  onClick={(e) => {
                    e.stopPropagation();
                    close();
                  }}
                  className="p-1 rounded border border-(--border-subtle) text-(--text-muted) hover:text-(--text-primary) hover:border-(--border-bright) transition-colors cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>
            </div>
            {/* Corpo do Terminal (Logs) */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {history.map((line, idx) => (
                <div key={idx} className="whitespace-pre-wrap leading-relaxed">
                  {line.type === "input" ? (
                    <p className="text-(--text-secondary)">
                      <span className="text-(--accent-primary)">
                        visitor@phelyp
                      </span>
                      :<span className="text-(--text-muted)">~</span>${" "}
                      {line.text}
                    </p>
                  ) : (
                    <pre className="font-mono text-(--text-primary) whitespace-pre-wrap">
                      {line.text}
                    </pre>
                  )}
                </div>
              ))}
              <div ref={historyEndRef} />
            </div>
            {/* Linha de Prompt Ativo */}
            <form
              onSubmit={handleCommandSubmit}
              className="flex items-center gap-2 px-4 py-3 bg-(--bg-surface) border-t border-(--border-subtle)"
            >
              <span className="text-(--accent-primary) select-none shrink-0">
                <span className="hidden sm:inline">visitor@phelyp:</span>~$
              </span>
              <input
                ref={inputRef}
                id="terminal-command"
                name="command"
                type="text"
                aria-label="Comando do terminal"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="help, projects, status..."
                className="flex-1 min-w-0 bg-transparent border-none text-(--text-primary) placeholder:text-(--text-muted) focus:outline-hidden font-mono"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
              />
            </form>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
