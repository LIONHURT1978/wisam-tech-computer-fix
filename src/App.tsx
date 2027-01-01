import React from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import { AppShell } from './components/AppShell';
import { OverviewPage } from './components/OverviewPage';
import {
  ComputerTypesView,
  HardwareEncyclopediaView,
  SoftwareEncyclopediaView,
} from './components/EncyclopediaViews';
import { MotherboardLabView } from './components/MotherboardLabView';
import { VirtualMultimeterLab } from './components/VirtualMultimeterLab';
import {
  TroubleshootingCenterView,
  DiagnosticAssistantView,
} from './components/DiagnosticsAndAssistantViews';
import {
  ServiceManualsView,
  WorkshopsLabView,
  LearningPathsView,
} from './components/ManualsWorkshopsAcademyViews';
import { SearchView } from './components/SearchView';
import { AboutView } from './components/AboutView';

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 text-slate-900">
          <div className="max-w-md w-full rounded-xl border border-rose-200 bg-white p-6 space-y-3">
            <h1 className="text-lg font-bold text-rose-700">Unexpected Application Error</h1>
            <p className="text-xs text-slate-600 break-words">{this.state.error.message}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold"
            >
              Reload Academy
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function AcademyRouter() {
  const { activeSection } = useApp();

  switch (activeSection) {
    case 'overview':
      return <OverviewPage />;
    case 'computers':
      return <ComputerTypesView />;
    case 'hardware':
      return <HardwareEncyclopediaView />;
    case 'software':
      return <SoftwareEncyclopediaView />;
    case 'motherboard':
      return <MotherboardLabView />;
    case 'virtual-lab':
      return <VirtualMultimeterLab />;
    case 'troubleshooting':
      return <TroubleshootingCenterView />;
    case 'assistant':
      return <DiagnosticAssistantView />;
    case 'manuals':
      return <ServiceManualsView />;
    case 'workshops':
      return <WorkshopsLabView />;
    case 'academy':
      return <LearningPathsView />;
    case 'search':
      return <SearchView />;
    case 'about':
      return <AboutView />;
    default:
      return <OverviewPage />;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell>
          <AcademyRouter />
        </AppShell>
      </AppProvider>
    </ErrorBoundary>
  );
}
