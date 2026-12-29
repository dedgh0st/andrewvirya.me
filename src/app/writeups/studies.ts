import type { WriteupSlug } from "@/data/writeups";
import { type Exhibit, exhibits } from "./evidence";

type Study = {
  intro: string;
  methodology: [string, string][];
  findings: {
    title: string;
    risk?: string;
    shots: Exhibit[];
    evidence: string;
    check: string;
  }[];
};

export const studies = {
  "hotel-booking": {
    intro:
      "A checkout total can be wrong on screen while the payment processor still charges the correct rate. I wanted to know which amount the hotel actually accepted.",
    methodology: [
      [
        "Define the booking rules",
        "I used two checks. A paid reservation should match the approved rate, and a failed availability check should leave no new booking.",
      ],
      [
        "Trace the transaction",
        "I compared the checkout total with the provider’s receipt and the final status in my account. For rejected requests, I compared the requested dates with the dates in booking history.",
      ],
      [
        "Rate the impact",
        "The receipt and paid status agreed, so I rated the underpayment High. The conflicting reservation records showed a customer-facing problem, but I had no inventory records to establish a loss of rooms.",
      ],
    ],
    findings: [
      {
        title: "Payment integrity",
        risk: "High",
        shots: [exhibits.pending, exhibits.receipt, exhibits.paid],
        evidence:
          "The payment provider confirmed IDR 1. The reservation then showed “Dibayar” (paid) for the same amount. A customer could pay less than the approved rate and still get a paid booking.",
        check:
          "Calculate the rate on the server. A payment for a different amount must leave the booking unpaid.",
      },
      {
        title: "Reservation history",
        risk: "Medium",
        shots: [exhibits.availability],
        evidence:
          "The site returned “Room Full,” but my account listed bookings for those dates. I couldn’t tie each entry to a rejected request or confirm any change in room inventory.",
        check:
          "Check availability and save the reservation in one transaction. A rejection should leave both history and inventory unchanged. A successful request should create exactly one booking.",
      },
      {
        title: "Debug information",
        risk: "Medium",
        shots: [exhibits.diagnostics],
        evidence:
          "A signed-in customer could see a Laravel stack trace, source excerpts and a panel listing 20 database queries. An ordinary error exposed how the application handled customer requests.",
        check:
          "Show customers a reference ID and keep diagnostics in restricted logs. Support staff should be able to find the error using that ID.",
      },
    ],
  },
  "corporate-access": {
    intro:
      "I found two independent problems on the same portal. One exposed repository data. The other let me create an administrator account. I assessed each separately.",
    methodology: [
      [
        "Identify who should have access",
        "I separated what a public visitor should be able to read from what only an administrator should be allowed to change.",
      ],
      [
        "Compare the evidence",
        "For the deployment issue, I documented which repository material was publicly readable. For the permission issue, I looked at the resulting account record to establish whether the change took effect.",
      ],
      [
        "Limit the conclusion",
        "The record confirmed an unauthorized change. The exposed repository could have contained secrets. I found no evidence of third-party use.",
      ],
    ],
    findings: [
      {
        title: "Exposed Git metadata",
        shots: [exhibits.repository],
        evidence:
          "The server denied access to the directory listing but returned a Git metadata file. Repository history can contain code and configuration that no longer appear in the current release.",
        check:
          "Deploy only the files the application needs. Verify that the public release excludes version control data and review the exposed history for secrets that need rotation.",
      },
      {
        title: "Broken access control",
        shots: [exhibits.authorization],
        evidence:
          "The portal accepted a change that required administrator privileges without verifying the user’s session. The resulting account retained administrative access.",
        check:
          "Enforce permissions on the server. Confirm that a standard account cannot make the change and that a denied action leaves the stored record untouched.",
      },
    ],
  },
  "university-xss": {
    intro:
      "A university page displayed text supplied by a visitor. The question was whether the browser would treat that text as part of the page itself.",
    methodology: [
      [
        "Define expected behavior",
        "I expected the message to appear as plain text, including any punctuation.",
      ],
      [
        "Review the rendered message",
        "I compared the original message with what appeared in the browser. The page rendered an interactive link where the message should have contained only text.",
      ],
      [
        "Distinguish markup from execution",
        "A link alone would establish HTML injection. The browser also ran script during the interaction, which supported the reflected XSS finding.",
      ],
    ],
    findings: [
      {
        title: "Reflected XSS",
        shots: [exhibits.message, exhibits.dialog],
        evidence:
          "The browser dialog displayed session information in the context of the university site. That put visitors’ sessions at risk, though I found no evidence that anyone had lost control of an account.",
        check:
          "Use text rendering for plain content and encode output for its destination. Verify that punctuation such as angle brackets and quotes stays visible as text without changing the page structure.",
      },
    ],
  },
} satisfies Record<WriteupSlug, Study>;
