import {
  ArrowRight,
  BellRing,
  Blocks,
  Boxes,
  CheckCircle2,
  CopyCheck,
  Database,
  MessageSquareText,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Youtube,
} from 'lucide-react';
import type { ProjectVisualType } from '../data/portfolio';

interface ProjectVisualProps {
  type: ProjectVisualType;
}

export function ProjectVisual({ type }: ProjectVisualProps) {
  switch (type) {
    case 'nexops':
      return <NexOpsVisual />;
    case 'youtubeiq':
      return <YouTubeIQVisual />;
    case 'crm':
      return <CrmWorkflowVisual />;
    case 'defi':
      return <SmartDefiVisual />;
  }
}

function NexOpsVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-xl border border-[#B69AFF]/15 bg-gradient-to-br from-[#131124] via-[#0D0C18] to-[#090811] p-4"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <Boxes className="h-4 w-4 shrink-0 text-[#B69AFF]" />
          <span className="truncate font-mono text-[11px] font-medium text-[#E5DFFF]">
            NexOps AI • Operations Workspace
          </span>
        </div>
        <span className="shrink-0 rounded border border-[#8957E5]/40 bg-[#8957E5]/15 px-2 py-0.5 font-mono text-[10px] text-[#C8B5FF]">
          Prediction &amp; Inventory
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
        {/* Forecast Trajectory Panel */}
        <div className="min-w-0 rounded-lg border border-white/8 bg-[#0A0914] p-3 sm:col-span-8">
          <div className="mb-2 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#A19DB5]">
              <TrendingUp className="h-3 w-3 text-[#B69AFF]" />
              Demand Forecast Model
            </span>
            <span className="font-mono text-[10px] text-[#8957E5]">AI Sync</span>
          </div>
          <svg
            viewBox="0 0 220 74"
            className="h-16 w-full overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient id="nexopsFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8957E5" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#8957E5" stopOpacity="0" />
              </linearGradient>
            </defs>
            <line x1="0" y1="20" x2="220" y2="20" stroke="rgba(182,154,255,0.08)" strokeDasharray="3 3" />
            <line x1="0" y1="46" x2="220" y2="46" stroke="rgba(182,154,255,0.08)" strokeDasharray="3 3" />
            <path
              d="M4 58 C 36 52, 54 38, 86 41 C 118 44, 140 19, 174 22 C 194 24, 206 14, 216 10 L 216 70 L 4 70 Z"
              fill="url(#nexopsFill)"
            />
            <path
              d="M4 58 C 36 52, 54 38, 86 41 C 118 44, 140 19, 174 22 C 194 24, 206 14, 216 10"
              stroke="#B69AFF"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="86" cy="41" r="3" fill="#090811" stroke="#B69AFF" strokeWidth="1.5" />
            <circle cx="174" cy="22" r="3" fill="#090811" stroke="#B69AFF" strokeWidth="1.5" />
            <circle cx="216" cy="10" r="3.5" fill="#8957E5" stroke="#FFFFFF" strokeWidth="1.2" />
          </svg>
        </div>

        {/* Optimization Nodes */}
        <div className="grid grid-cols-2 gap-2 sm:col-span-4 sm:flex sm:flex-col sm:justify-between">
          <div className="rounded-lg border border-white/8 bg-[#0A0914] p-2.5">
            <span className="block font-mono text-[10px] text-[#9E99B5]">Stock State</span>
            <span className="mt-1 inline-block rounded bg-[#8957E5]/20 px-1.5 py-0.5 font-mono text-[10px] text-[#D8CAFF]">
              Optimized
            </span>
          </div>
          <div className="rounded-lg border border-white/8 bg-[#0A0914] p-2.5">
            <span className="block font-mono text-[10px] text-[#9E99B5]">Data Layer</span>
            <span className="mt-1 block font-mono text-[10px] text-white">Supabase</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function YouTubeIQVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-xl border border-[#B69AFF]/15 bg-gradient-to-br from-[#131124] via-[#0D0C18] to-[#090811] p-4"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <Youtube className="h-4 w-4 shrink-0 text-[#B69AFF]" />
          <span className="truncate font-mono text-[11px] font-medium text-[#E5DFFF]">
            YouTubeIQ • RAG Pipeline
          </span>
        </div>
        <span className="shrink-0 rounded border border-[#8957E5]/40 bg-[#8957E5]/15 px-2 py-0.5 font-mono text-[10px] text-[#C8B5FF]">
          Transcript QA
        </span>
      </div>

      {/* RAG Flow */}
      <div className="flex items-center justify-between gap-1.5 rounded-lg border border-white/8 bg-[#0A0914] p-2 sm:p-2.5">
        <div className="min-w-0 flex-1 rounded border border-[#B69AFF]/15 bg-[#121022] px-1.5 py-1.5 text-center sm:px-2">
          <span className="block truncate font-mono text-[10px] text-[#D8CAFF]">Transcript</span>
          <span className="block font-mono text-[9px] text-[#8D88A3]">Chunked</span>
        </div>
        <ArrowRight className="h-3 w-3 shrink-0 text-[#8957E5]" />
        <div className="min-w-0 flex-1 rounded border border-[#B69AFF]/15 bg-[#121022] px-1.5 py-1.5 text-center sm:px-2">
          <span className="flex items-center justify-center gap-1 font-mono text-[10px] text-[#D8CAFF]">
            <Database className="h-2.5 w-2.5 shrink-0 text-[#B69AFF]" />
            FAISS
          </span>
          <span className="block font-mono text-[9px] text-[#8D88A3]">Vectors</span>
        </div>
        <ArrowRight className="h-3 w-3 shrink-0 text-[#8957E5]" />
        <div className="min-w-0 flex-1 rounded border border-[#8957E5]/40 bg-[#8957E5]/18 px-1.5 py-1.5 text-center sm:px-2">
          <span className="flex items-center justify-center gap-1 font-mono text-[10px] text-white">
            <Sparkles className="h-2.5 w-2.5 shrink-0 text-[#B69AFF]" />
            Gemini
          </span>
          <span className="block font-mono text-[9px] text-[#C8B5FF]">Grounded</span>
        </div>
      </div>

      <div className="mt-2.5 flex min-w-0 items-center gap-2 rounded-lg border border-white/8 bg-[#0A0914] px-3 py-2">
        <MessageSquareText className="h-3.5 w-3.5 shrink-0 text-[#B69AFF]" />
        <span className="min-w-0 flex-1 truncate font-mono text-[10px] text-[#B6B2C9]">
          Context-aware answers retrieved via LangChain + FastAPI
        </span>
      </div>
    </div>
  );
}

function CrmWorkflowVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-xl border border-[#B69AFF]/18 bg-gradient-to-br from-[#141226] via-[#0D0C18] to-[#090811] p-4"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <Sparkles className="h-4 w-4 shrink-0 text-[#B69AFF]" />
          <span className="truncate font-mono text-[11px] font-medium text-[#E5DFFF]">
            CRM Workflow Console
          </span>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
          <ShieldCheck className="h-3 w-3" />
          Retry Guard Active
        </span>
      </div>

      {/* Lead Scoring Rows */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/8 bg-[#0A0914] px-3 py-2">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#B69AFF]" />
            <span className="font-mono text-[11px] text-white">Inbound Lead #A1</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="rounded bg-[#8957E5]/25 px-1.5 py-0.5 font-mono text-[9px] text-[#E5DFFF]">
              High Priority
            </span>
            <span className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[9px] text-[#A19DB5]">
              Intent: Strong
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/8 bg-[#0A0914] px-3 py-2">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#8957E5]" />
            <span className="font-mono text-[11px] text-[#D8D4E8]">Inbound Lead #B4</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="rounded bg-white/8 px-1.5 py-0.5 font-mono text-[9px] text-[#C8B5FF]">
              Medium
            </span>
            <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[9px] text-[#9E99B5]">
              Low
            </span>
          </div>
        </div>
      </div>

      {/* Automation Status Bar */}
      <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-3 sm:gap-2">
        <div className="flex min-w-0 items-center gap-1.5 rounded-md border border-white/8 bg-[#0A0914] px-2 py-1.5">
          <CopyCheck className="h-3 w-3 shrink-0 text-[#B69AFF]" />
          <span className="truncate font-mono text-[9px] text-[#B6B2C9]">Dedup Check</span>
        </div>
        <div className="flex min-w-0 items-center gap-1.5 rounded-md border border-white/8 bg-[#0A0914] px-2 py-1.5">
          <BellRing className="h-3 w-3 shrink-0 text-[#B69AFF]" />
          <span className="truncate font-mono text-[9px] text-[#B6B2C9]">Follow-ups</span>
        </div>
        <div className="flex min-w-0 items-center gap-1.5 rounded-md border border-white/8 bg-[#0A0914] px-2 py-1.5">
          <RefreshCw className="h-3 w-3 shrink-0 text-[#B69AFF]" />
          <span className="truncate font-mono text-[9px] text-[#B6B2C9]">API Retries</span>
        </div>
      </div>
    </div>
  );
}

function SmartDefiVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-xl border border-[#B69AFF]/15 bg-gradient-to-br from-[#131124] via-[#0D0C18] to-[#090811] p-4"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <Blocks className="h-4 w-4 shrink-0 text-[#B69AFF]" />
          <span className="truncate font-mono text-[11px] font-medium text-[#E5DFFF]">
            Smart DeFi Router • Arc
          </span>
        </div>
        <span className="shrink-0 rounded border border-[#8957E5]/40 bg-[#8957E5]/15 px-2 py-0.5 font-mono text-[10px] text-[#C8B5FF]">
          Web3 + AI
        </span>
      </div>

      {/* Routing Graph Schematic */}
      <div className="rounded-lg border border-white/8 bg-[#0A0914] p-2.5 sm:p-3">
        <div className="flex flex-col items-stretch justify-between gap-2 sm:flex-row sm:items-center">
          <div className="rounded-md border border-white/10 bg-[#131122] px-2.5 py-1.5 text-center sm:py-2">
            <span className="block font-mono text-[10px] text-white">Tx Intent</span>
            <span className="block font-mono text-[9px] text-[#8D88A3]">Input</span>
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <div className="flex items-center gap-1.5 rounded border border-[#8957E5]/45 bg-[#8957E5]/15 px-2 py-1">
              <CheckCircle2 className="h-3 w-3 shrink-0 text-[#B69AFF]" />
              <span className="truncate font-mono text-[9px] text-[#E5DFFF]">
                Optimal Route Selected
              </span>
            </div>
            <div className="flex items-center gap-1.5 rounded border border-white/8 bg-white/[0.02] px-2 py-1">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#6E6A85]" />
              <span className="truncate font-mono text-[9px] text-[#8D88A3]">
                Fallback Liquidity Path
              </span>
            </div>
          </div>

          <div className="rounded-md border border-[#B69AFF]/25 bg-[#131122] px-2.5 py-1.5 text-center sm:py-2">
            <span className="block font-mono text-[10px] text-[#D8CAFF]">Arc Chain</span>
            <span className="block font-mono text-[9px] text-[#8D88A3]">Settle</span>
          </div>
        </div>
      </div>
    </div>
  );
}
