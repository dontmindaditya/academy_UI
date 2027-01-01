"use client"

interface GlobalErrorProps {
  error: Error & {
    digest?: string
  }

  reset: () => void
}

export default function GlobalError({
  error,
  reset,
}: GlobalErrorProps) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F8FAFB",
          color: "#09090B",
          fontFamily:
            "Arial, Helvetica, sans-serif",
        }}
      >
        <main
          style={{
            width: "100%",
            maxWidth: "460px",
            margin: "24px",
            padding: "40px 28px",
            boxSizing: "border-box",
            textAlign: "center",
            backgroundColor: "#FFFFFF",
            border: "1px solid #E2E8F0",
            borderRadius: "14px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              margin: "0 auto",
              borderRadius: "50%",
              backgroundColor: "#F4F4F5",
              color: "#09090B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "25px",
              fontWeight: 600,
            }}
          >
            !
          </div>

          <h1
            style={{
              marginTop: "24px",
              marginBottom: "12px",
              fontSize: "24px",
              fontWeight: 600,
              letterSpacing: "-0.5px",
              color: "#0F172A",
            }}
          >
            Something went wrong
          </h1>

          <p
            style={{
              margin: "0 auto",
              maxWidth: "340px",
              color: "#64748B",
              fontSize: "14px",
              lineHeight: "24px",
            }}
          >
            The application encountered an unexpected problem.
            Please reload the page and try again.
          </p>

          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "28px",
              padding: "12px 24px",
              backgroundColor: "#09090B",
              color: "#FFFFFF",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: 500,
            }}
          >
            Try again
          </button>

          <div style={{ marginTop: "18px" }}>
            <a
              href="/"
              style={{
                color: "#09090B",
                fontSize: "14px",
                textDecoration: "underline",
                textUnderlineOffset: "4px",
              }}
            >
              Return home
            </a>
          </div>

          {error.digest && (
            <p
              style={{
                marginTop: "28px",
                paddingTop: "20px",
                borderTop: "1px solid #E2E8F0",
                color: "#64748B",
                fontFamily: "monospace",
                fontSize: "11px",
                overflowWrap: "anywhere",
              }}
            >
              Reference {error.digest}
            </p>
          )}
        </main>
      </body>
    </html>
  )
}