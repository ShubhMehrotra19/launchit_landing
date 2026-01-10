import * as React from "react";

interface SelectedOption {
  name: string;
  price: number;
  suffix?: string;
}

interface InquiryTemplateProps {
  email: string;
  selectedOptions: SelectedOption[];
  basePrice: number;
  totalPrice: number;
}

export function InquiryTemplate({
  email,
  selectedOptions,
  basePrice,
  totalPrice,
}: InquiryTemplateProps) {
  return (
    <div
      style={{
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        backgroundColor: "#0a0a0a",
        color: "#ffffff",
        padding: "40px 20px",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: "center" as const,
          marginBottom: "40px",
        }}
      >
        <h1
          style={{
            fontSize: "28px",
            fontWeight: "600",
            margin: "0 0 8px 0",
            color: "#ffffff",
          }}
        >
          New Custom Plan Inquiry
        </h1>
        <p
          style={{
            fontSize: "14px",
            color: "rgba(255, 255, 255, 0.5)",
            margin: "0",
          }}
        >
          A potential client has submitted their custom plan
        </p>
      </div>

      {/* Client Email */}
      <div
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          borderRadius: "12px",
          padding: "20px",
          marginBottom: "24px",
        }}
      >
        <p
          style={{
            fontSize: "12px",
            color: "rgba(255, 255, 255, 0.4)",
            margin: "0 0 4px 0",
            textTransform: "uppercase" as const,
            letterSpacing: "0.1em",
          }}
        >
          Client Email
        </p>
        <p
          style={{
            fontSize: "18px",
            fontWeight: "500",
            color: "#60a5fa",
            margin: "0",
          }}
        >
          {email}
        </p>
      </div>

      {/* Plan Details */}
      <div
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          borderRadius: "12px",
          padding: "20px",
          marginBottom: "24px",
        }}
      >
        <p
          style={{
            fontSize: "12px",
            color: "rgba(255, 255, 255, 0.4)",
            margin: "0 0 16px 0",
            textTransform: "uppercase" as const,
            letterSpacing: "0.1em",
          }}
        >
          Selected Plan
        </p>

        {/* Base Price */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "12px 0",
            borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
          }}
        >
          <span
            style={{
              fontSize: "14px",
              color: "rgba(255, 255, 255, 0.7)",
            }}
          >
            MVP Website (Base)
          </span>
          <span
            style={{
              fontSize: "14px",
              fontWeight: "500",
              color: "#ffffff",
            }}
          >
            ${basePrice}
          </span>
        </div>

        {/* Selected Add-ons */}
        {selectedOptions.length > 0 ? (
          selectedOptions.map((option, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 0",
                borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
              }}
            >
              <span
                style={{
                  fontSize: "14px",
                  color: "rgba(255, 255, 255, 0.7)",
                }}
              >
                {option.name}
              </span>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: "500",
                  color: "#60a5fa",
                }}
              >
                +${option.price}
                {option.suffix && (
                  <span style={{ color: "rgba(255, 255, 255, 0.4)" }}>
                    {option.suffix}
                  </span>
                )}
              </span>
            </div>
          ))
        ) : (
          <div
            style={{
              padding: "12px 0",
              borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
            }}
          >
            <span
              style={{
                fontSize: "14px",
                color: "rgba(255, 255, 255, 0.4)",
                fontStyle: "italic" as const,
              }}
            >
              No add-ons selected
            </span>
          </div>
        )}

        {/* Total */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "16px 0 0 0",
            marginTop: "8px",
          }}
        >
          <span
            style={{
              fontSize: "16px",
              fontWeight: "600",
              color: "#ffffff",
            }}
          >
            Total Estimate
          </span>
          <span
            style={{
              fontSize: "24px",
              fontWeight: "600",
              color: "#ffffff",
            }}
          >
            ${totalPrice.toLocaleString()}
          </span>
        </div>
      </div>

      {/* CTA Note */}
      <div
        style={{
          backgroundColor: "rgba(96, 165, 250, 0.1)",
          border: "1px solid rgba(96, 165, 250, 0.2)",
          borderRadius: "12px",
          padding: "16px 20px",
          marginBottom: "32px",
        }}
      >
        <p
          style={{
            fontSize: "14px",
            color: "rgba(255, 255, 255, 0.7)",
            margin: "0",
            lineHeight: "1.6",
          }}
        >
          💡 <strong style={{ color: "#60a5fa" }}>Action Required:</strong>{" "}
          Reach out to this client within 24 hours to discuss their project
          requirements and provide a detailed quote.
        </p>
      </div>

      {/* Footer */}
      <div
        style={{
          textAlign: "center" as const,
          paddingTop: "24px",
          borderTop: "1px solid rgba(255, 255, 255, 0.05)",
        }}
      >
        <p
          style={{
            fontSize: "12px",
            color: "rgba(255, 255, 255, 0.3)",
            margin: "0",
          }}
        >
          This inquiry was submitted via the LaunchIt website pricing builder.
        </p>
      </div>
    </div>
  );
}
