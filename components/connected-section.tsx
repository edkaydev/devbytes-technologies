import ConnectedFlow from "@/components/connected-flow";

export default function ConnectedSection() {
  return (
    <section id="connected" className="connected section-shell section-ink" aria-labelledby="connected-heading">
      <div className="section-heading reveal">
        <div>
          <p className="section-kicker">Connected business solutions</p>
          <h2 id="connected-heading" className="section-title">
            One goal. <span className="muted">Several moving parts.</span>
          </h2>
        </div>
        <p className="section-lead">
          A single business goal rarely needs a single service. Here&apos;s how OneShift combines capabilities around
          one objective — instead of handing you isolated services that don&apos;t talk to each other.
        </p>
      </div>

      <ConnectedFlow />

      <p className="section-note section-note-dark reveal">
        <span className="note-mark" aria-hidden="true" />
        The right mix depends on your business. We diagnose before we recommend — and deliver connected systems, not
        isolated services.
      </p>
    </section>
  );
}
