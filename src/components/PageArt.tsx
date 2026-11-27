// Static page backdrop: a soft color wash with the page's anime LEGO character (no animation).
export function PageArt({ img, tone }: { img: string; tone: string }) {
  return (
    <div className={`absolute inset-0 bg-linear-to-b from-transparent to-background ${tone}`}>
      <img src={img} alt="" className="absolute top-[calc(var(--tg-safe-top,0px)+0.5rem)] right-2 size-20 object-contain" />
    </div>
  );
}
