interface ServiceHoverPreviewProps {
  index: number;
  title: string;
}

const LABELS = ['WEB', 'SYSTEMS', 'EDTECH', 'SCALE'];

/* Crisp studio-lit architectural floating preview cards recreating reference hover choreography */
export function ServiceHoverPreview({ index }: ServiceHoverPreviewProps) {
  const label = LABELS[index % LABELS.length];

  return (
    <div className={`svc-preview svc-preview--${index}`} aria-hidden="true">
      <div className="svc-preview__grid" />
      {index === 0 && (
        <>
          <div className="svc-shape svc-shape--plane" />
          <div className="svc-shape svc-shape--orb" />
          <div className="svc-shape svc-shape--chip" />
        </>
      )}
      {index === 1 && (
        <>
          <div className="svc-shape svc-shape--cube svc-shape--cube-a" />
          <div className="svc-shape svc-shape--cube svc-shape--cube-b" />
          <div className="svc-shape svc-shape--cube svc-shape--cube-c" />
        </>
      )}
      {index === 2 && (
        <>
          <div className="svc-shape svc-shape--prism" />
          <div className="svc-shape svc-shape--disc svc-shape--disc-a" />
          <div className="svc-shape svc-shape--disc svc-shape--disc-b" />
        </>
      )}
      {index === 3 && (
        <>
          <div className="svc-shape svc-shape--ring svc-shape--ring-a" />
          <div className="svc-shape svc-shape--ring svc-shape--ring-b" />
          <div className="svc-shape svc-shape--core" />
        </>
      )}
      <span className="svc-preview__word">{label}</span>
    </div>
  );
}
