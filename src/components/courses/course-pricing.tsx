interface CoursePricingProps {
  price?: string | null;
  openJoining: boolean;
  hasAccess: boolean;
  paymentsEnabled?: boolean;
}

export default function CoursePricing({
  price,
  openJoining,
  hasAccess,
  paymentsEnabled = false,
}: CoursePricingProps) {
  if (hasAccess) {
    return (
      <div>
        <p className="text-sm font-medium text-foreground">
          You have access to this course
        </p>
      </div>
    );
  }

  if (openJoining) {
    return (
      <div className="space-y-1">
        <p className="text-3xl font-bold tracking-tight text-foreground">
          Free
        </p>

        <p className="text-sm text-muted-foreground">
          Open enrollment
        </p>
      </div>
    );
  }

  if (price) {
    return (
      <div className="space-y-2">
        <p
          className="break-words text-3xl font-bold
          tracking-tight text-foreground"
        >
          {price}
        </p>

        <p className="text-sm text-muted-foreground">
          {paymentsEnabled
            ? "Course price"
            : "Online payments are currently unavailable."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <h3 className="text-xl font-semibold text-foreground">
        Enrollment by request
      </h3>

      <p className="text-sm leading-6 text-muted-foreground">
        Submit an access request to join this course.
      </p>
    </div>
  );
}