import { Component, type ErrorInfo, type ReactNode } from "react";
import { getString } from "../lib/i18n/index";
import { reportFatalError } from "../lib/diagnostics";
import { Button } from "./ui/Button";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string | null;
  copiedEmail: boolean;
}

/**
 * Top-level boundary so an uncaught render error shows a recoverable state
 * instead of a blank window. Includes direct email error reporting to
 * pangeranpramukadev@gmail.com via mailto protocol.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: null, copiedEmail: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || null, copiedEmail: false };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    reportFatalError(error, info.componentStack ?? undefined);
    console.error("Uncaught render error:", error, info.componentStack);
  }

  private handleReload = (): void => {
    window.location.reload();
  };

  private handleReset = (): void => {
    try {
      sessionStorage.clear();
      localStorage.clear();
    } catch {
      // ignore
    }
    window.location.reload();
  };

  private handleEmailReport = (): void => {
    const email = "pangeranpramukadev@gmail.com";
    const subject = encodeURIComponent("KingTube Desktop - Laporan Kendala Error");
    const body = encodeURIComponent(
      `Pesan Error:\n${this.state.message || "Unknown Error"}\n\nPerangkat: Windows 10/11\nVersi: KingTube Desktop v0.1.0-beta4\nPengembang: Pangeran Pramuka Dev`
    );
    const mailUrl = `mailto:${email}?subject=${subject}&body=${body}`;
    try {
      void navigator.clipboard.writeText(email);
      this.setState({ copiedEmail: true });
    } catch {
      // ignore
    }
    window.location.href = mailUrl;
  };

  render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-background p-6">
        <div className="w-full max-w-md rounded-2xl border border-outline-soft bg-surface-container p-8 text-center shadow-2xl space-y-4">
          <h1 className="text-xl font-bold text-chrome-neutral-100">
            {getString("error_boundary_title")}
          </h1>
          <p className="text-sm text-chrome-neutral-400">
            {getString("error_boundary_subtitle")}
          </p>
          {this.state.message ? (
            <p className="break-words rounded-lg border border-chrome-neutral-800 bg-surface-container-high px-3 py-2 text-start text-xs font-mono text-chrome-neutral-400">
              {this.state.message}
            </p>
          ) : null}
          <div className="flex flex-col gap-2.5 pt-2">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
              <Button variant="primary" onClick={this.handleReload} className="w-full sm:w-auto">
                {getString("error_boundary_reload")}
              </Button>
              <Button variant="secondary" onClick={this.handleReset} className="w-full sm:w-auto">
                Bersihkan Cache & Reload
              </Button>
            </div>
            <button
              type="button"
              onClick={this.handleEmailReport}
              className="w-full rounded-full py-2.5 px-4 text-xs font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <span>✉️</span>
              <span>
                {this.state.copiedEmail
                  ? "Email Disalin! Membuka Email Client..."
                  : "Laporkan Error ke Email (pangeranpramukadev@gmail.com)"}
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }
}
