import { findExamplePhotoBySrc, type ExamplePhotoAsset } from "@/lib/example-photos";

export interface ExamplePhotoDiagramProps {
  src: string;
  alt: string;
  cardInset?: ExamplePhotoAsset["cardInset"];
  className?: string;
}

/**
 * Rendert ein Norm-Beispielbild so, dass der weiße Außenbereich nahtlos mit dem
 * Seitenhintergrund verschmilzt, während die innere Porträtkarte auf reinem Weiß
 * in ihren Originalfarben bleibt (ohne Punkte, Rahmen oder Schatten).
 */
export default function ExamplePhotoDiagram({
  src,
  alt,
  cardInset,
  className = "",
}: ExamplePhotoDiagramProps) {
  const resolvedInset = cardInset ?? findExamplePhotoBySrc(src)?.cardInset;

  return (
    <div className={`relative w-full ${className}`}>
      {resolvedInset && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute rounded-xl bg-white"
          style={resolvedInset}
        />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="relative z-10 block h-auto w-full mix-blend-multiply"
      />
    </div>
  );
}
