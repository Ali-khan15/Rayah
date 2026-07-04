'use client'

import { useTransition } from 'react'
import { CheckCircle, XCircle, Star } from 'lucide-react'
import { approveListing, rejectListing, featureListing, approveEvent, rejectEvent } from '@/actions/admin'
import { useRouter } from 'next/navigation'

export function ApproveButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  return (
    <button
      disabled={isPending}
      onClick={() => startTransition(async () => {
        await approveListing(id)
        router.refresh()
      })}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 text-xs font-semibold hover:bg-emerald-500/25 transition-colors disabled:opacity-50"
    >
      <CheckCircle className="w-3.5 h-3.5" />
      {isPending ? '…' : 'Approve'}
    </button>
  )
}

export function RejectButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  return (
    <button
      disabled={isPending}
      onClick={() => startTransition(async () => {
        await rejectListing(id)
        router.refresh()
      })}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/15 border border-red-500/25 text-red-400 text-xs font-semibold hover:bg-red-500/25 transition-colors disabled:opacity-50"
    >
      <XCircle className="w-3.5 h-3.5" />
      {isPending ? '…' : 'Reject'}
    </button>
  )
}

export function ApproveEventButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  return (
    <button
      disabled={isPending}
      onClick={() => startTransition(async () => {
        await approveEvent(id)
        router.refresh()
      })}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 text-xs font-semibold hover:bg-emerald-500/25 transition-colors disabled:opacity-50"
    >
      <CheckCircle className="w-3.5 h-3.5" />
      {isPending ? '…' : 'Approve'}
    </button>
  )
}

export function RejectEventButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  return (
    <button
      disabled={isPending}
      onClick={() => startTransition(async () => {
        await rejectEvent(id)
        router.refresh()
      })}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/15 border border-red-500/25 text-red-400 text-xs font-semibold hover:bg-red-500/25 transition-colors disabled:opacity-50"
    >
      <XCircle className="w-3.5 h-3.5" />
      {isPending ? '…' : 'Reject'}
    </button>
  )
}

export function FeatureButton({ id, isFeatured }: { id: string; isFeatured: boolean }) {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  return (
    <button
      disabled={isPending}
      onClick={() => startTransition(async () => {
        await featureListing(id, !isFeatured)
        router.refresh()
      })}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors disabled:opacity-50 ${
        isFeatured
          ? 'bg-gold/15 border-gold/25 text-gold hover:bg-gold/25'
          : 'bg-white/5 border-white/10 text-white/40 hover:border-white/20'
      }`}
    >
      <Star className="w-3.5 h-3.5" />
      {isPending ? '…' : isFeatured ? 'Featured' : 'Feature'}
    </button>
  )
}
