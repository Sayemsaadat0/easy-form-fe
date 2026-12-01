type AuthHeadingProps = {
  title: string;
  description: string;
};

export default function AuthHeading({ title, description }: AuthHeadingProps) {
  return (
    <div className="mb-6 flex flex-col gap-1.5">
      <h1 className="text-3xl leading-tight font-medium tracking-tight md:text-4xl">{title}</h1>
      <p className="text-base text-muted-foreground">{description}</p>
    </div>
  );
}
