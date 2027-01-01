interface CourseDescriptionProps {
  description?: string | null;
}

export default function CourseDescription({
  description,
}: CourseDescriptionProps) {
  if (!description?.trim()) return null;

  return (
    <section
      aria-labelledby="course-description-title"
      className="space-y-5"
    >
      <h2
        id="course-description-title"
        className="text-2xl font-semibold tracking-tight
        text-foreground md:text-3xl"
      >
        About this course
      </h2>

      <div
        className="whitespace-pre-line break-words
        text-base leading-8 text-muted-foreground"
      >
        {description}
      </div>
    </section>
  );
}