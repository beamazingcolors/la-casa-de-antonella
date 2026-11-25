import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RefreshCw } from 'lucide-react';
import { BrandEmblem } from './BrandEmblem';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Error capturado de forma segura sin exponer trazas técnicas al usuario final
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF7F2] px-6 text-center text-[#2E2620] dark:bg-[#1A1512] dark:text-[#F4EDE4]">
          <BrandEmblem className="mb-8" />
          <h1 className="font-editorial text-4xl font-light sm:text-5xl">
            Ocurrió un inconveniente inesperado
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed font-light text-[#6C5E53] dark:text-[#BFB1A4]">
            Lamentamos la interrupción. Puedes recargar la página o volver al inicio para continuar
            explorando La Casa de Antonella.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-editorial inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#5D4D41] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF7F2] hover:bg-[#43372E]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Recargar página
            </button>
            <a
              href={import.meta.env.BASE_URL}
              className="btn-editorial rounded-full border border-[#D4C3AE] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#5D4D41] hover:border-[#5D4D41]"
            >
              Volver al inicio
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
