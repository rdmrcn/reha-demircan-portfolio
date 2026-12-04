import { Database, Layers, Server, ShieldCheck } from 'lucide-react'
import { uiCopy } from '../data/portfolio'
import { useLocale } from '../lib/locale-context'

export function FathomDiagram() {
  const { t } = useLocale()
  const copy = uiCopy.archive.fathomDiagram

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#161615] p-5 text-[#f6f4ef] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.08em] text-white/55 uppercase">
        <span>{t(copy.headerLeft)}</span>
        <span>{t(copy.headerRight)}</span>
      </div>

      <div className="my-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-white/12 bg-white/[0.04] p-3.5">
          <Layers size={15} className="text-[#e87958]" />
          <p className="mt-2.5 font-mono text-[11px] font-medium text-white">apps/web</p>
          <p className="mt-1 text-[11.5px] leading-snug text-white/65">
            {t(copy.webSummary)}
          </p>
        </div>

        <div className="rounded-lg border border-white/12 bg-white/[0.04] p-3.5">
          <Server size={15} className="text-[#e87958]" />
          <p className="mt-2.5 font-mono text-[11px] font-medium text-white">apps/api</p>
          <p className="mt-1 text-[11.5px] leading-snug text-white/65">
            {t(copy.apiSummary)}
          </p>
        </div>

        <div className="rounded-lg border border-white/12 bg-white/[0.04] p-3.5">
          <Database size={15} className="text-[#e87958]" />
          <p className="mt-2.5 font-mono text-[11px] font-medium text-white">SQL Server</p>
          <p className="mt-1 text-[11.5px] leading-snug text-white/65">
            {t(copy.sqlSummary)}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[10.5px] text-white/60">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck size={13} className="text-[#52c480]" />
          {t(copy.sharedFooter)}
        </span>
        <span>{t(copy.testFooter)}</span>
      </div>
    </div>
  )
}
