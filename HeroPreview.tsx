/**
 * Signature visual for the landing hero: a self-animating snippet of a
 * SlakS conversation, standing in for a product screenshot. Bubbles fade
 * in sequentially to suggest a live, responsive workspace.
 */
const BUBBLES = [
  { from: 'them', text: 'Can you pull the numbers for the Q3 review?', delay: '0.1s' },
  { from: 'me', text: "On it — I'll have it ready in 10.", delay: '0.5s' },
  { from: 'them', text: 'Perfect, thank you!', delay: '0.9s' },
];

export function HeroPreview() {
  return (
    <div className="glass-strong relative w-full max-w-md rounded-2xl p-5 shadow-card">
      <div className="mb-4 flex items-center gap-2 border-b border-white/[0.06] pb-3">
        <span className="h-2.5 w-2.5 rounded-full bg-accent shadow-glow" />
        <span className="text-sm font-medium text-white/70">Q3 Planning</span>
      </div>

      <div className="flex flex-col gap-3">
        {BUBBLES.map((bubble, i) => (
          <div
            key={i}
            className={`animate-fadeIn opacity-0 flex ${bubble.from === 'me' ? 'justify-end' : 'justify-start'}`}
            style={{ animationDelay: bubble.delay }}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                bubble.from === 'me'
                  ? 'bg-accent text-white rounded-br-md'
                  : 'bg-white/[0.06] text-white/80 rounded-bl-md'
              }`}
            >
              {bubble.text}
            </div>
          </div>
        ))}

        <div
          className="flex animate-fadeIn justify-start opacity-0"
          style={{ animationDelay: '1.3s' }}
        >
          <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-white/[0.06] px-4 py-3">
            <span className="h-1.5 w-1.5 animate-pulseSoft rounded-full bg-white/50" />
            <span
              className="h-1.5 w-1.5 animate-pulseSoft rounded-full bg-white/50"
              style={{ animationDelay: '0.2s' }}
            />
            <span
              className="h-1.5 w-1.5 animate-pulseSoft rounded-full bg-white/50"
              style={{ animationDelay: '0.4s' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
