import { SignedText } from "./signed-text";

export function PageHeader({ title }: { title: string }) {
  return (
    <header className="pt-bar">
      <h1 className="hero-title px-gutter py-[clamp(2rem,6svh,4rem)]">
        <SignedText text={title} />
      </h1>
    </header>
  );
}
