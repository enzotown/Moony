import { Check, Clock3, ExternalLink, LoaderCircle, RotateCcw, Users, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { GamePreview } from "./GamePreview";
import type { Game } from "@/lib/games";

export type CloudPhase = "preview" | "waiting" | "connecting" | "unavailable";
export interface PreviewSession { game: Game; phase: CloudPhase; elapsed: number }
export function CloudSession({ session, onClose, onJoin }: { session: PreviewSession | null; onClose: () => void; onJoin: () => void }) {
  const waiting = session?.phase === "waiting";
  const connecting = session?.phase === "connecting";
  const unavailable = session?.phase === "unavailable";
  return <Dialog open={Boolean(session)} onOpenChange={(open) => { if (!open) onClose(); }}>
    <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto p-0">
      <DialogTitle className="sr-only">{session?.game.title} cloud session</DialogTitle>
      <DialogDescription className="sr-only">Game preview and demonstration waiting queue. No live streaming provider is connected.</DialogDescription>
      {session && (session.phase === "preview" ? <GamePreview compact game={session.game} onPlay={onJoin} /> : <div className="px-6 py-10 text-center sm:px-12">
        <div className="mb-6 flex items-center justify-center gap-3"><img src={session.game.cover} alt="" width={48} height={48} className="h-12 w-12 rounded-lg object-cover" /><div className="text-left"><p className="font-semibold">{session.game.title}</p><p className="text-xs text-muted-foreground">Cloud session preview</p></div></div>
        <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-primary/10 text-primary">{unavailable ? <Clock3 className="h-7 w-7" /> : <LoaderCircle className="h-7 w-7 motion-safe:animate-spin" />}</div>
        <h2 className="text-2xl font-bold">{waiting ? "You're in the queue" : connecting ? "Preparing your session" : "Preview complete"}</h2>
        <p className="mt-3 text-sm text-muted-foreground">{waiting ? "Waiting for the next available gaming slot." : connecting ? "Checking the streaming connection…" : "Live cloud gaming isn't connected yet. No game session was started."}</p>
        {!unavailable && <>
          <div className="my-7 grid grid-cols-2 divide-x divide-border"><div><p className="mb-2 flex justify-center gap-2 text-xs text-muted-foreground"><Users className="h-4 w-4" />Queue position</p><p className="text-3xl font-bold tabular-nums">{waiting ? Math.max(1, 4 - Math.floor(session.elapsed / 3)) : "—"}</p></div><div><p className="mb-2 flex justify-center gap-2 text-xs text-muted-foreground"><Clock3 className="h-4 w-4" />Estimated wait</p><p className="text-3xl font-bold tabular-nums">{Math.max(0, 12 - session.elapsed)}<span className="ml-1 text-sm font-normal">sec</span></p></div></div>
          <div role="progressbar" aria-label="Queue progress" aria-valuemin={0} aria-valuemax={12} aria-valuenow={Math.min(12, session.elapsed)} className="h-1.5 overflow-hidden rounded-full bg-secondary"><div className="h-full bg-primary transition-all duration-1000 motion-reduce:transition-none" style={{ width: `${Math.min(100, session.elapsed / 12 * 100)}%` }} /></div>
        </>}
        <ol className="my-6 flex justify-center gap-4 text-xs text-muted-foreground"><li className="flex items-center gap-1 text-primary"><Check className="h-3 w-3" />Queue</li><li className={`flex items-center gap-1 ${connecting || unavailable ? "text-primary" : ""}`}>2. Prepare</li><li>3. Play</li></ol>
        <p role="status" aria-live="polite" className="mb-6 text-xs text-muted-foreground">Demo queue · Times and positions are simulated.</p>
        <div className="flex flex-wrap justify-center gap-3">{unavailable ? <>
          {session.game.id === "roblox" && <Button asChild><a href="https://www.roblox.com/download" target="_blank" rel="noopener noreferrer"><ExternalLink />Get official Roblox</a></Button>}
          <Button variant="outline" onClick={onJoin}><RotateCcw />Try preview again</Button>
        </> : <Button variant="outline" onClick={onClose}><X />Leave queue</Button>}</div>
      </div>)}
    </DialogContent>
  </Dialog>;
}