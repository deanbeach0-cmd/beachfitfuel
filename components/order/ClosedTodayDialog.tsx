'use client'

import { useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { isClosedDate } from '@/lib/business-hours'

/** Pops up on the order page when today is in CLOSED_DATES (holidays).
 *  Checked in the browser on mount, since the order page is statically built. */
export function ClosedTodayDialog({ timezone }: { timezone: string }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (isClosedDate(new Date(), timezone)) setOpen(true)
  }, [timezone])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="p-6 text-center bg-white">
        <DialogTitle className="font-display text-3xl tracking-wide" style={{ color: '#FF7B9D' }}>
          Sorry, we are closed.
        </DialogTitle>
        <DialogDescription className="font-body text-dark/70">
          You can still order ahead for pickup on our next open day.
        </DialogDescription>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="w-full font-display tracking-widest text-sm py-3 rounded-full text-white transition-transform hover:scale-[1.02]"
          style={{ backgroundColor: '#FF7B9D' }}
        >
          GOT IT
        </button>
      </DialogContent>
    </Dialog>
  )
}
