// Static page backdrop: a soft color wash with no character art (flat black design).
export function PageArt({ tone }: { img?: string; tone: string }) {
  return (
    <div className={`absolute inset-0 bg-linear-to-b from-transparent to-background ${tone}`}>
    </div>
  );
}
