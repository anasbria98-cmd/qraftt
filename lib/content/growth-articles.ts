import type { BlogArticle } from "./articles";

/** Original use-case guides. Keep each aligned with actual Qraftt tool capabilities. */
export const growthArticles = {
  "how-to-create-an-event-qr-code-for-invitations-and-rsvp": {
    "slug": "how-to-create-an-event-qr-code-for-invitations-and-rsvp",
    "title": "How to Create an Event QR Code for Invitations and RSVP",
    "description": "Make an event QR code for calendar invitations, RSVP pages or event registration. Learn how to choose the right format, test the scan and print reliably.",
    "excerpt": "A calendar QR, RSVP link and registration form solve different problems. This step-by-step guide helps you choose and test the right one.",
    "image": {
      "src": "/images/blog/how-to-create-a-qr-code-for-a-google-form.svg",
      "alt": "QR code opening a public Google Form for event responses",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-11-29",
    "updatedAt": "2026-11-29",
    "readingMinutes": 8,
    "generators": [
      {
        "href": "/event-qr-code-generator",
        "label": "Create an event calendar QR",
        "description": "Encode event dates, venue and title for calendar import."
      },
      {
        "href": "/rsvp-qr-code-generator",
        "label": "Create an RSVP QR code",
        "description": "Point invitations to an existing RSVP or wedding website."
      },
      {
        "href": "/google-forms-qr-code-generator",
        "label": "Link event registration to a Google Form",
        "description": "Use a published responder link, not an editor URL."
      },
      {
        "href": "/calendar-qr-code-generator",
        "label": "Open the calendar QR generator",
        "description": "Build a single calendar event code without hosted registration."
      }
    ],
    "sections": [
      {
        "id": "quick-choice",
        "heading": "Choose what your guest needs to do",
        "paragraphs": [
          "To make a QR code for wedding invitations or event registration, choose an existing public RSVP page for responses or a calendar event for saving the date.",
          "To make an event QR code, first choose the action after scanning. A calendar-event QR helps guests review and save the date. An RSVP QR sends guests to an existing response page. A registration QR opens an external signup form or ticketing page. These are different experiences: a calendar import does not collect attendance and a form does not automatically add a calendar entry.",
          "For wedding cards, a clearly labeled RSVP link is often more useful than an embedded calendar event. For an open community meeting, saving the date may be enough. A conference that takes bookings needs a real registration provider. Tell guests what happens with a label like “Scan to RSVP” or “Scan to save the date.”"
        ],
        "table": {
          "caption": "Choose one QR outcome for each invitation",
          "headers": [
            "Guest action",
            "Qraftt tool",
            "What it stores"
          ],
          "rows": [
            [
              "Save an event",
              "Event or Calendar QR",
              "A single calendar-event payload"
            ],
            [
              "Reply to an invitation",
              "RSVP QR",
              "An existing public RSVP page URL"
            ],
            [
              "Register for a place",
              "Google Forms or URL QR",
              "A published signup or booking URL"
            ],
            [
              "View an event website",
              "URL QR",
              "A public HTTPS website address"
            ]
          ]
        }
      },
      {
        "id": "calendar-setup",
        "heading": "Step 1: Make a QR code that adds an event to a calendar",
        "paragraphs": [
          "Open Qraftt's Event QR Code Generator. Enter the event name, local start and end times, location and notes. The downloaded static QR contains the structured event information; a compatible phone may offer an import preview. It does not create a hosted event page, send invitations or collect names.",
          "Scan the preview on representative iPhone and Android devices. Confirm the time, date and venue as the calendar app displays them. Calendar scanners can interpret time zones and import actions differently. The visitor usually chooses whether to save the event; do not promise a one-scan automatic addition."
        ],
        "bullets": [
          "Use one clear title and confirm the complete local date and time.",
          "Show the venue address as human-readable invitation text too.",
          "Test the final exported PNG or SVG on a phone other than your own.",
          "If the schedule changes after printing, recreate the embedded static QR."
        ],
        "contextualLinks": [
          {
            "href": "/event-qr-code-generator",
            "label": "Make a free event calendar QR",
            "description": "Encode event details without a registration service."
          }
        ]
      },
      {
        "id": "rsvp-setup",
        "heading": "Step 2: Make a QR code for RSVP or event registration",
        "paragraphs": [
          "If you need attendance answers, first publish a form or event page using a service that collects responses. For Google Forms, make the form available to the intended audience and copy the responder link rather than the private editor URL. The form owner sets permissions, whether sign-in is required and where answers are saved.",
          "Open Qraftt's RSVP generator for a general public response page, or the Google Forms generator for an official published Google responder link. Paste the destination, generate the QR and open it from a signed-out phone. Qraftt does not collect guest replies or issue tickets; the external page does that. A response form needs internet access when scanned."
        ],
        "bullets": [
          "Confirm the form is published and accessible outside your account.",
          "Avoid asking for unnecessary personal information.",
          "Test a full trial response where appropriate.",
          "Offer a plain URL as a fallback for guests who cannot scan."
        ],
        "contextualLinks": [
          {
            "href": "/rsvp-qr-code-generator",
            "label": "Open the RSVP QR tool",
            "description": "Link a wedding card or invitation to your public RSVP page."
          },
          {
            "href": "/google-forms-qr-code-generator",
            "label": "Create a Google Forms registration QR",
            "description": "Use the published responder link."
          }
        ]
      },
      {
        "id": "examples",
        "heading": "Event QR ideas: wedding, conference, workshop or meetup",
        "paragraphs": [
          "On a wedding invitation, use an RSVP QR code for the reply and include a short fallback address. For an event registration form QR code, have a guest open the link from a fresh browser and check that they can reach the submission confirmation.",
          "For weddings, print “Scan to RSVP” beside a public wedding website or response form. Keep the date and venue visible without requiring a scan. For a conference, use the official registration or ticket-booking URL. For a school workshop, a published signup form may be enough.",
          "For an open meetup or presentation that only needs a time and place, use a calendar QR. If guests need both registration and a calendar button, link to a public event website offering both actions; a single embedded Qraftt calendar event cannot perform both."
        ],
        "table": {
          "caption": "Recommended scan action for common events",
          "headers": [
            "Situation",
            "Destination",
            "Invitation label"
          ],
          "rows": [
            [
              "Wedding reply",
              "RSVP form",
              "Scan to RSVP"
            ],
            [
              "Conference",
              "External registration URL",
              "Scan to register"
            ],
            [
              "Community meetup",
              "Calendar event payload",
              "Scan to save the date"
            ],
            [
              "Workshop headcount",
              "Public responder form",
              "Scan to confirm attendance"
            ]
          ]
        }
      },
      {
        "id": "printing",
        "heading": "Step 3: Design and test the QR on a real invitation",
        "paragraphs": [
          "Use strong dark-on-light contrast, keep the empty margin around the QR and avoid folds, shiny overlays or busy backgrounds. Use an SVG for scalable print artwork or a sufficiently sized PNG. Keep a short instruction and a readable fallback destination near the QR.",
          "A QR that scans on a large desktop preview may still fail on a small printed card. Test a real-size print under everyday lighting. Verify the outcome, not just QR detection: confirm the correct calendar time or successful form access."
        ],
        "contextualLinks": [
          {
            "href": "/blog/how-to-test-a-qr-code",
            "label": "Follow the QR scan-testing checklist",
            "description": "Confirm the final QR works at print size."
          },
          {
            "href": "/blog/qr-code-size-guide",
            "label": "See QR print-size guidance",
            "description": "Plan readable module dimensions and quiet zones."
          }
        ]
      },
      {
        "id": "changes",
        "heading": "What happens when event details change?",
        "paragraphs": [
          "Static QR data cannot be edited after export. A calendar code contains the original event details, so it must be regenerated if the time changes. A QR pointing to a public event or RSVP page can continue working when the provider updates the content at the same stable URL.",
          "Do not use a basic static QR as a ticket-verification, fraud prevention or check-in system. Those functions need a separate attendance and identity service. Qraftt's free QR tools do not provide automated check-ins or scan statistics."
        ],
        "contextualLinks": [
          {
            "href": "/blog/do-qr-codes-expire",
            "label": "Do QR codes expire?",
            "description": "Learn why a link or printed code can stop being useful."
          }
        ]
      },
      {
        "id": "event-questions",
        "heading": "FAQ: Event and RSVP QR codes",
        "paragraphs": [
          "These answers help you avoid the most common invitation and registration mistakes."
        ],
        "faqs": [
          {
            "question": "Does an Event QR automatically collect RSVPs?",
            "answer": "No. Qraftt's Event QR stores a calendar event. Use an RSVP or registration QR that points to an existing form to collect responses through your form provider."
          },
          {
            "question": "Can one QR both register guests and save the event?",
            "answer": "You can link a QR to an external event page that offers both actions. The static calendar-event payload alone does not register attendees."
          },
          {
            "question": "Can an event QR work without an internet connection?",
            "answer": "A compatible scanner can decode an embedded calendar event offline. QR codes linking to response forms and websites need internet to open the destination."
          },
          {
            "question": "Can I update an event date after printing?",
            "answer": "Not inside an embedded static calendar QR. Create a replacement code. A QR linked to an event website may continue working if its URL stays unchanged."
          },
          {
            "question": "Does Qraftt collect guest names or issue tickets?",
            "answer": "No. Qraftt encodes the provided URL or event details. An external registration service must handle submissions and ticket or attendance features."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://support.google.com/docs/answer/2839588",
        "label": "Google Docs Editors Help — Publish and share a form"
      },
      {
        "href": "https://www.qrcode.com/en/howto/generate.html",
        "label": "DENSO WAVE — Generating a QR Code"
      },
      {
        "href": "https://www.qr-code-generator.com/qr-codes-on/invitations/",
        "label": "QR Code Generator — QR codes on invitations (industry reference)"
      }
    ]
  },
  "qr-codes-for-product-packaging-and-manuals": {
    "slug": "qr-codes-for-product-packaging-and-manuals",
    "title": "QR Codes for Product Packaging: Manuals, Support and Print Tests",
    "description": "Create useful QR codes for product packaging, manuals, product support and warranty forms. Choose a stable destination, print legibly and test the package.",
    "excerpt": "Use a product QR to open manuals, help pages or registration forms—and avoid broken links, glossy label problems and misleading scan claims.",
    "image": {
      "src": "/images/blog/how-to-create-a-qr-code-for-a-pdf.svg",
      "alt": "QR code on a printed document opening a public PDF on a phone",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-11-29",
    "updatedAt": "2026-11-29",
    "readingMinutes": 8,
    "generators": [
      {
        "href": "/url-qr-code-generator",
        "label": "Make a product-support QR",
        "description": "Link the product to a stable public support or instructions page."
      },
      {
        "href": "/pdf-qr-code-generator",
        "label": "Make a QR for a PDF manual",
        "description": "Encode an already-hosted direct public .pdf file URL."
      },
      {
        "href": "/google-forms-qr-code-generator",
        "label": "Create a warranty-form QR",
        "description": "Point to an external published response form."
      },
      {
        "href": "/text-qr-code-generator",
        "label": "Make an offline text QR",
        "description": "Share concise, non-sensitive instructions directly in the code."
      }
    ],
    "sections": [
      {
        "id": "product-action",
        "heading": "Start with the one action the buyer needs",
        "paragraphs": [
          "To put a QR code on product packaging or an instruction manual, use a stable public product or document URL and test a printed proof before mass production.",
          "The best QR code on a product package solves a specific problem: find assembly instructions, read a safety guide, open the support page, or register a purchase. Decide which action belongs closest to the QR; don't make buyers guess what “Scan me” means.",
          "A public product page gives you flexibility to offer manuals, translations and updated instructions at one stable URL. A direct PDF link is useful for a document download. A published response form is suitable for warranty registration, but the form provider—not Qraftt—collects customer details."
        ],
        "table": {
          "caption": "Match product packaging needs to the right QR tool",
          "headers": [
            "Customer task",
            "What to link",
            "Qraftt QR tool"
          ],
          "rows": [
            [
              "Assembly instructions",
              "Public product help page",
              "URL"
            ],
            [
              "Download a manual",
              "Direct public .pdf URL",
              "PDF"
            ],
            [
              "Warranty registration",
              "Published response form",
              "Google Forms or URL"
            ],
            [
              "Short offline information",
              "Small non-sensitive text payload",
              "Text"
            ],
            [
              "Customer service",
              "Public support URL or WhatsApp link",
              "URL or WhatsApp"
            ]
          ]
        }
      },
      {
        "id": "pdf-manual",
        "heading": "How to create a QR code for a product manual",
        "paragraphs": [
          "Publish the manual on a reliable HTTPS host and check it from a private browsing window. If the URL opens the public PDF directly and ends in .pdf, paste it into Qraftt's PDF QR Code Generator. For a web page with several instructions, languages or download buttons, use the URL generator instead.",
          "The QR symbol stores the link—not the PDF bytes. Qraftt processes the link for rendering but does not upload or host the document. The scanning phone needs internet access to retrieve it. Avoid temporary share links or documents that require your private account."
        ],
        "contextualLinks": [
          {
            "href": "/pdf-qr-code-generator",
            "label": "Create a public PDF manual QR",
            "description": "Generate a static QR from a direct .pdf link."
          },
          {
            "href": "/blog/how-to-create-a-qr-code-for-a-pdf",
            "label": "Read the PDF QR how-to",
            "description": "Check sharing permissions and PDF destination behavior."
          }
        ]
      },
      {
        "id": "other-services",
        "heading": "Use packaging QR codes for support and forms",
        "paragraphs": [
          "If a product label offers both support and warranty registration, link the QR code to a model-specific support page with clearly labeled buttons. Print the model number beside the code so customers can find the same instruction manual if they cannot scan.",
          "A product-support page can present installation instructions, troubleshooting, compatible parts and contact channels. A published Google Form can collect optional feedback or warranty details if the publisher has configured it for customers. Link to that responder URL rather than its private editor screen.",
          "A static QR does not independently track scans, activate warranties, prove product authenticity or verify ownership. Those features require a separate service behind the link. Do not promise traceability, inventory management or compliance just because a product label carries a QR."
        ],
        "contextualLinks": [
          {
            "href": "/url-qr-code-generator",
            "label": "Create a support-page QR",
            "description": "Send customers to a stable help URL."
          },
          {
            "href": "/google-forms-qr-code-generator",
            "label": "Link a public warranty form",
            "description": "Use your form provider to collect responses."
          }
        ]
      },
      {
        "id": "design-on-material",
        "heading": "Print the QR for the real packaging surface",
        "paragraphs": [
          "When making space for a QR code in packaging design, give the printer a separate vector layer for the artwork. Keep the code clear of the dieline and visual effects, then scan a folded sample from the angle a customer would hold it.",
          "Curved bottles, folded cartons, glossy lamination and tiny labels can make a correct QR hard to scan. Give the dark modules a light background, leave the clear quiet zone undisturbed, and keep the pattern away from tear strips and seams. Prefer scalable SVG when creating label artwork.",
          "Print an actual-size proof with the same material, ink and finish as the production run. Scan it with more than one phone at a realistic distance and under ordinary lighting. The correct size depends on encoded data length, printing resolution and the surface; a universal print-size promise is unreliable."
        ],
        "bullets": [
          "Label it “Scan for instructions,” “Scan for support” or another specific outcome.",
          "Avoid reflective foil, folds and sharply curved portions of the package.",
          "Keep white space around the QR free of logos, borders and typography.",
          "Check the physical proof, not only the computer preview."
        ],
        "contextualLinks": [
          {
            "href": "/blog/qr-code-size-guide",
            "label": "Check QR print-size guidance",
            "description": "Understand module density and scan distance."
          },
          {
            "href": "/blog/qr-code-color-contrast-guide",
            "label": "Review contrast best practices",
            "description": "Keep the printed symbol readable."
          }
        ]
      },
      {
        "id": "long-term-links",
        "heading": "Plan for product manuals and links to stay online",
        "paragraphs": [
          "Customers may scan packaging long after purchase. Use a stable domain and URL that your business can maintain. Record the destination in the product specification, include the correct model or manual revision, and periodically recheck important products' links.",
          "A static QR code cannot be edited later. If a PDF or webpage is updated at the same URL, the printed QR can keep pointing to it. If the URL changes or the public file disappears, the printed symbol still points to the old location. Preserve a working redirect where possible or replace the printed QR in a future production run."
        ],
        "table": {
          "caption": "Simple pre-production checklist",
          "headers": [
            "Risk",
            "Check before printing"
          ],
          "rows": [
            [
              "Private document",
              "Open the final URL signed out"
            ],
            [
              "Wrong manual",
              "Verify the exact product model and revision"
            ],
            [
              "Unstable domain",
              "Use a maintained HTTPS destination"
            ],
            [
              "QR distortion",
              "Scan the final printed packaging proof"
            ],
            [
              "Moved page",
              "Plan URL ownership and reliable redirects"
            ]
          ]
        }
      },
      {
        "id": "traceability",
        "heading": "A website QR is not automatically a product tracking code",
        "paragraphs": [
          "A standard URL QR on product packaging opens a web address. It does not automatically become a GS1 Digital Link identifier, perform serialization, detect counterfeits or satisfy product-labeling regulations. Those uses require the appropriate data systems, standards and validation for your industry.",
          "Use QR access as a helpful supplement, not a replacement for legally required text, safety warnings or accessible physical information. Requirements differ by product and market."
        ]
      },
      {
        "id": "real-test",
        "heading": "Final scan test before ordering a large print run",
        "paragraphs": [
          "Make a final label or box proof with the exact QR file, physical size and destination. Scan on multiple phones, check that the expected model and manual appear, and confirm the destination works on mobile data without an account. If the linked file lives on another service, verify its sharing permissions.",
          "Save both the final exported QR image and the destination URL in the packaging project. That makes it easier to repeat the test months later instead of guessing which file or QR was printed."
        ],
        "contextualLinks": [
          {
            "href": "/blog/how-to-test-a-qr-code",
            "label": "Follow the QR testing checklist",
            "description": "Verify the scan and destination with final printed artwork."
          }
        ]
      },
      {
        "id": "package-faq",
        "heading": "Product packaging QR code questions",
        "paragraphs": [
          "These checks are especially useful when the printed QR will remain in use for a long time."
        ],
        "faqs": [
          {
            "question": "Can Qraftt embed a PDF manual inside a QR code?",
            "answer": "No. Its PDF QR tool stores a public direct PDF link. The document must be hosted on another service or website."
          },
          {
            "question": "Can I update product instructions without changing the printed QR?",
            "answer": "Yes, if the linked page or file stays at the same address. The static QR data itself cannot be changed after export."
          },
          {
            "question": "Should I print a QR over a curved or glossy area?",
            "answer": "Avoid it if possible. Curvature and glare can reduce readability; test a physical proof under realistic lighting."
          },
          {
            "question": "Does a packaging QR track scans or prove that a product is genuine?",
            "answer": "No. Standard Qraftt static QR codes do not provide scan analytics or authentication. You need a separate system for those capabilities."
          },
          {
            "question": "Can I link a warranty registration form?",
            "answer": "Yes. Publish a response form, verify its access settings, then create a QR for its public URL. The external provider handles submissions."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://www.qrcode.com/en/howto/generate.html",
        "label": "DENSO WAVE — Generating a QR Code"
      },
      {
        "href": "https://www.qrcode.com/en/howto/trouble.html",
        "label": "DENSO WAVE — Troubleshooting QR Code reading"
      },
      {
        "href": "https://support.google.com/docs/answer/2839588",
        "label": "Google Docs Editors Help — Publish and share a form"
      }
    ]
  },
  "are-qr-codes-safe": {
    "slug": "are-qr-codes-safe",
    "title": "Are QR Codes Safe? How to Spot Fake QR Codes and Scan Securely",
    "description": "A QR code is only a link or text. Learn how QR scams work, how to check a link before opening it, and how to make safer codes for your own business.",
    "excerpt": "QR codes are not dangerous by themselves, but the destination can be. Use this checklist before you scan, and before you print your own.",
    "image": {
      "src": "/images/blog/are-qr-codes-safe.svg",
      "alt": "Illustration of a phone previewing a link before opening a scanned QR code",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-19",
    "readingMinutes": 6,
    "generators": [
      {
        "href": "/url-qr-code-generator",
        "label": "URL QR Code Generator",
        "description": "Encode a public HTTPS address you control."
      },
      {
        "href": "/qr-code-generator",
        "label": "Free QR Code Generator",
        "description": "Create and test a static QR code."
      },
      {
        "href": "/menu-qr-code-generator",
        "label": "Menu QR Code Generator",
        "description": "Link a restaurant menu you host yourself."
      }
    ],
    "sections": [
      {
        "id": "short-answer",
        "heading": "Are QR codes safe to scan?",
        "paragraphs": [
          "A QR code is just a way to store text, most often a web address. Scanning it does not by itself harm your phone: the code is read by the camera, and the phone normally shows you the link or asks before opening it. The risk comes from where the code sends you. A fake page can imitate a bank, a parking payment screen or a delivery service and ask for passwords or card details.",
          "So the useful question is not whether QR codes are safe, but whether this particular code comes from a source you trust and leads to the place you expect. Treat a QR code the way you treat a link in a message: fine when it comes from a known source, worth checking when it arrives unexpectedly."
        ]
      },
      {
        "id": "how-scams-work",
        "heading": "How QR code scams work",
        "paragraphs": [
          "Most scams fall into a few patterns. Someone sticks a different code over a real one, for example on a parking sign or a poster. Someone sends a code by text or email and pushes you to act quickly. Someone puts a code on an unexpected package or letter. In each case the aim is to get you to a look-alike site where you type a password, card number or personal details. This is often called quishing, short for QR phishing.",
          "The US Federal Trade Commission has warned about codes placed over real ones at parking payment points, and advises caution with codes you did not ask for. The common thread is urgency and surprise: a code that asks you to pay now, verify your account or claim a prize should make you slow down rather than speed up."
        ]
      },
      {
        "id": "before-you-scan",
        "heading": "A checklist before you open a scanned link",
        "paragraphs": [
          "Look at the preview. Most phone cameras show the web address before opening it. Read it, and watch for misspelled brand names, extra words, odd endings or a completely different domain from the business you expected. If the address is long or hidden behind a shortener, treat it with more care.",
          "Check the physical code. If it is a sticker on a sign, a meter or a menu, see whether it looks stuck on top of something else or has been peeled. When you can, use the business's own website or app instead of a code in a public place.",
          "Be careful with anything that asks for sensitive details. Do not enter a password, card number or one-time code on a page you reached from an unexpected code. Go to the official site by typing its address yourself, and keep your phone's operating system and browser updated."
        ]
      },
      {
        "id": "making-safe-codes",
        "heading": "How to make QR codes your customers can trust",
        "paragraphs": [
          "If you print QR codes for a business, you can make them easier to trust. Link to a page on your own website, on a domain customers already know, rather than to a long unfamiliar address. Add a short line of text next to the code that says what it opens, such as the menu, the WiFi guide or the review page.",
          "Choose a static code that stores your destination directly. Qraftt static codes do not send people through a Qraftt redirect, so the address in the code is the address people reach. Inspect your printed codes now and then, especially in public places, and replace any that look damaged or tampered with. Always scan a final proof before printing, and keep the destination page working for as long as the code is in use."
        ]
      },
      {
        "id": "if-you-scanned-a-bad-code",
        "heading": "What to do if you scanned a suspicious code",
        "paragraphs": [
          "If you only opened the page and did not type anything, close it. If you entered a password, change it on the real site and on any other site where you reuse it, and turn on two-step verification. If you entered card details, contact your bank or card provider and report the attempt. If an app was installed, remove it and check your phone's security settings.",
          "Report the fake code to the business that owns the location and, where available, to your national consumer-fraud agency. A quick report helps others avoid the same code."
        ]
      },
      {
        "id": "faq",
        "heading": "Quick answers",
        "paragraphs": [
          "Short answers to common concerns about scanning and creating QR codes."
        ],
        "faqs": [
          {
            "question": "Can a QR code hack my phone just by scanning it?",
            "answer": "Scanning only reads the stored text. Harm usually needs a further step, such as opening a malicious page, entering information or installing something. Keep your phone updated and review the link before you open it."
          },
          {
            "question": "Can I tell if a QR code is fake by looking at it?",
            "answer": "Not from the pattern alone. Check the web address in the preview, look for stickers placed over another code, and consider whether you expected the code at all."
          },
          {
            "question": "Are codes I create with Qraftt safe for my customers?",
            "answer": "Qraftt creates static codes that contain exactly the destination you enter. Their safety depends on that destination, so link only to pages you control and test the printed result."
          },
          {
            "question": "Should I avoid QR codes that arrive by email or text?",
            "answer": "Be cautious with unexpected ones, especially when they create urgency. Open the official website or app yourself instead."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://www.consumer.ftc.gov/consumer-alerts/2026/09/see-qr-code-parked-somewhere-dont-scan-ityet",
        "label": "FTC — See a QR code parked somewhere? Don't scan it…yet!"
      },
      {
        "href": "https://www.qrcode.com/en/about/index.html",
        "label": "DENSO WAVE — About the QR Code"
      }
    ]
  },
  "wifi-qr-code-for-airbnb-and-guest-rooms": {
    "slug": "wifi-qr-code-for-airbnb-and-guest-rooms",
    "title": "WiFi QR Code for Airbnb and Guest Rooms: Setup, Placement and Safety",
    "description": "Put a WiFi QR code in your Airbnb, rental or guest room so visitors can connect without typing a password. Setup, printing, placement and safety tips.",
    "excerpt": "A printed WiFi QR code saves hosts the same question every check-in. Here is how to set it up, where to place it and how to keep your network safe.",
    "image": {
      "src": "/images/blog/wifi-qr-code-for-airbnb-and-guest-rooms.svg",
      "alt": "Illustration of a guest room card with a WiFi QR code beside a welcome note",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-19",
    "readingMinutes": 6,
    "generators": [
      {
        "href": "/wifi-qr-code-generator",
        "label": "WiFi QR Code Generator",
        "description": "Create a static code for your guest network."
      },
      {
        "href": "/qr-code-generator",
        "label": "Free QR Code Generator",
        "description": "Create other codes for your guidebook."
      },
      {
        "href": "/pdf-qr-code-generator",
        "label": "PDF QR Code Generator",
        "description": "Link a house manual hosted at a public address."
      }
    ],
    "sections": [
      {
        "id": "why",
        "heading": "Why hosts use a WiFi QR code",
        "paragraphs": [
          "Almost every guest asks for the WiFi name and password within minutes of arriving. Long passwords are easy to mistype, and a card on the wall that only needs a scan removes the question. A WiFi QR code stores the network name, the security type and the password, so a compatible phone camera can offer to join the network without typing.",
          "The code is static. It contains the details directly, so it works without an internet connection and does not depend on any website staying online. The trade-off is that it cannot be edited after printing: if you change the password, you print a new card."
        ]
      },
      {
        "id": "set-up",
        "heading": "How to create the code",
        "paragraphs": [
          "Open your router settings and copy the exact network name (SSID) and password. Case, spaces and symbols all matter, and one wrong character is the most common reason a code fails. Choose the same security type as your router, usually WPA/WPA2, and mark the network as hidden only if it really does not broadcast its name.",
          "Create the code in the Qraftt WiFi generator, download it as SVG for printing or PNG for a message, and scan the file with a phone that has never joined your network. Check that it connects to the right network before printing anything."
        ]
      },
      {
        "id": "guest-network",
        "heading": "Use a separate guest network",
        "paragraphs": [
          "Anyone who scans or decodes the code can read the password, so share only a network meant for guests. Most modern routers offer a guest network that is separate from your own devices, cameras and smart-home equipment. Turn it on, give it its own password, and put that one in the code.",
          "Change the password between longer stays or if you suspect it has been shared widely, then replace the printed card. Keeping the code on a guest network limits the damage if the password spreads."
        ]
      },
      {
        "id": "placement",
        "heading": "Where to place and print it",
        "paragraphs": [
          "Put the card where guests look first: the welcome folder, the kitchen counter, beside the TV or on the back of the front door. Add a short line such as 'Scan to join the WiFi' and print the network name in plain text too, for devices that cannot scan.",
          "Print at least about 25 to 30 millimetres wide for close scanning, with a clear border and strong contrast between the dark modules and the background. Use a matte finish or laminate with a non-glossy surface so lights do not reflect, and test the final card in the room's real lighting."
        ]
      },
      {
        "id": "troubleshooting",
        "heading": "If a guest cannot connect",
        "paragraphs": [
          "Ask whether the phone camera recognised the code. Older phones and some scanner apps show the details without offering to join, so keep the typed name and password on the card as a backup. Confirm the router is online and that the guest network has not reached a device limit.",
          "If the code stops working after you changed router settings, generate and print a new one. A code for a corporate or login-portal network may not work, because the standard WiFi format cannot carry extra sign-in steps."
        ]
      },
      {
        "id": "faq",
        "heading": "Quick answers",
        "paragraphs": [
          "Short answers to common host questions."
        ],
        "faqs": [
          {
            "question": "Does the guest need internet to scan the code?",
            "answer": "No. The network details are stored in the code, so a compatible phone can read them offline."
          },
          {
            "question": "Can I change the password without reprinting?",
            "answer": "No. The printed code keeps the original details. Create and print a new code when the network name, security type or password changes."
          },
          {
            "question": "Is it safe to show a WiFi password in a QR code?",
            "answer": "It is as visible as the password itself. Use a guest network and replace the code if the password leaks."
          },
          {
            "question": "Does it work on iPhone and Android?",
            "answer": "Most recent versions of both read the standard WiFi format from the camera. Test on the devices your guests typically use."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://github.com/zxing/zxing/wiki/Barcode-Contents",
        "label": "ZXing — Barcode contents (WiFi network config format)"
      },
      {
        "href": "https://www.qrcode.com/en/howto/trouble.html",
        "label": "DENSO WAVE — Troubleshooting QR Code reading"
      }
    ]
  },
  "instagram-qr-code-for-business-profiles": {
      "slug": "instagram-qr-code-for-business-profiles",
      "title": "Instagram QR Code for Your Business Profile: Create, Design and Print",
      "description": "Make a custom Instagram QR code that opens your profile or a post link. Learn how it differs from the in-app code, how to design it and where to print it.",
      "excerpt": "A QR code on your packaging, window or menu turns a passer-by into a follower in one scan. Here is how to make a clean Instagram code and print it well.",
      "image": {
          "src": "/images/blog/instagram-qr-code-for-business-profiles.svg",
          "alt": "Illustration of a shop counter card with a QR code that opens an Instagram profile",
          "width": 1200,
          "height": 630
      },
      "publishedAt": "2026-12-19",
      "updatedAt": "2026-12-19",
      "readingMinutes": 6,
      "generators": [
          {
              "href": "/instagram-qr-code-generator",
              "label": "Instagram QR Code Generator",
              "description": "Create a code that opens your profile link."
          },
          {
              "href": "/qr-code-generator",
              "label": "Free QR Code Generator",
              "description": "Add your logo, colours and a frame."
          },
          {
              "href": "/menu-qr-code-generator",
              "label": "Menu QR Code Generator",
              "description": "Pair your profile code with a menu code."
          }
      ],
      "sections": [
          {
              "id": "why",
              "heading": "Why put an Instagram QR code on printed material",
              "paragraphs": [
                  "People rarely type a username from a poster or a receipt. They are far more likely to scan, so a QR code is the shortest path from a physical place to your profile. Cafes, salons, market stalls, shops and freelancers use it on windows, packaging, menus, business cards and flyers.",
                  "A code also removes spelling mistakes. Handles often contain underscores, dots or numbers that are easy to mistype, and a scan opens the exact profile you intended."
              ]
          },
          {
              "id": "in-app-vs-custom",
              "heading": "Instagram's own code versus a custom code",
              "paragraphs": [
                  "Instagram can show a QR code for your profile inside the app, as part of your profile card, and that is a quick way to share your account with someone standing next to you. It is designed to be scanned from your screen and shared as a card, so you have little control over its size, colours or placement on a print layout.",
                  "A custom code encodes your public profile address, such as instagram.com followed by your username, as ordinary link content. Because you create it yourself, you choose the colours, add your logo, pick a frame with a short call to action and export it as SVG or a high-resolution PNG for professional printing. That is the better route when the code will sit on a shop window, a banner or a printed menu."
              ]
          },
          {
              "id": "create",
              "heading": "How to create your Instagram code",
              "paragraphs": [
                  "Open Instagram, go to your profile, choose Share profile and copy the link. Paste that address into the Qraftt Instagram generator, or into the URL field of the main generator if you want to link to a specific post or reel instead of the whole profile.",
                  "Add your logo in the centre if it is simple and high contrast, choose colours with strong contrast between the dark modules and the light background, and add a short frame such as 'Follow us'. Download it as SVG for print or PNG for screens, then scan it with at least two phones before using it anywhere."
              ]
          },
          {
              "id": "design",
              "heading": "Design choices that keep it scannable",
              "paragraphs": [
                  "Dark modules on a light background are the safest combination. Gradients and brand colours work as long as the dark and light areas stay clearly different, and inverted codes with light modules on a dark background fail on some scanners.",
                  "Keep the logo small, because it covers part of the code and relies on error correction to recover the hidden data. Leave the quiet border around the code empty, and avoid placing text or patterns right up against it. A short line such as 'Scan to follow us on Instagram' tells people what will happen and explains why they should scan."
              ]
          },
          {
              "id": "print",
              "heading": "Size, placement and printing",
              "paragraphs": [
                  "For close scanning on a card, flyer or packaging, about 2.5 to 3 centimetres wide is a reasonable minimum. On a shop window or poster, scale up with the distance: a code scanned from a metre away needs to be considerably larger than one held in the hand.",
                  "Put the code at eye or hand height, on a flat surface that does not curve or reflect light. Matte stock prevents glare, and a final test of the printed copy in the real lighting is more reliable than checking the screen version."
              ]
          },
          {
              "id": "profile-changes",
              "heading": "What happens if your username changes",
              "paragraphs": [
                  "A custom code is static, so it stores the profile address you gave it. If you later change your Instagram username, the old address no longer points to your profile and the printed code will stop working. Decide on a username you intend to keep before printing in volume.",
                  "If you need flexibility, print the code on items that are cheap to replace first, such as flyers or table cards, and save the permanent surfaces such as signs and packaging for when your handle is settled. Our guide to static and dynamic codes explains the trade-off in more detail."
              ]
          },
          {
              "id": "faq",
              "heading": "Quick answers",
              "paragraphs": [
                  "Short answers to common questions about Instagram QR codes."
              ],
              "faqs": [
                  {
                      "question": "Is the Instagram QR code free?",
                      "answer": "Yes. Qraftt creates static Instagram QR codes for free, with no account, and the downloads have no watermark."
                  },
                  {
                      "question": "Can I link to a post or reel instead of my profile?",
                      "answer": "Yes. Copy the share link of the post or reel and paste it into the URL generator. The code then opens that item."
                  },
                  {
                      "question": "Will it work with the normal phone camera?",
                      "answer": "Most recent phones read link codes from the camera and offer to open the link. Test on the devices your customers use."
                  },
                  {
                      "question": "Does the code expire?",
                      "answer": "A static code does not expire, but it only works while the profile address it contains remains valid."
                  }
              ]
          }
      ],
      "sources": [
          {
              "href": "https://techcrunch.com/2024/10/15/instagrams-latest-feature-is-a-digital-business-card-for-your-profile",
              "label": "TechCrunch — Instagram profile cards with a QR code"
          },
          {
              "href": "https://www.qrcode.com/en/howto/trouble.html",
              "label": "DENSO WAVE — Troubleshooting QR Code reading"
          }
      ]
  },
  "facebook-qr-code-for-business-pages": {
    "slug": "facebook-qr-code-for-business-pages",
    "title": "Facebook QR Code for Business Pages, Groups and Events",
    "description": "Create a Facebook QR code that opens your page, group or event. Learn what link to use, how to design the code and where to place it for more followers.",
    "excerpt": "One scan can take a customer from your shop window to your Facebook page. Here is how to choose the right link, design the code and print it well.",
    "image": {
      "src": "/images/blog/facebook-qr-code-for-business-pages.svg",
      "alt": "Illustration of a shop window sticker with a QR code that opens a Facebook page",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-28",
    "readingMinutes": 6,
    "generators": [
      {
        "href": "/facebook-qr-code-generator",
        "label": "Facebook QR Code Generator",
        "description": "Link to a page, group or event."
      },
      {
        "href": "/qr-code-generator",
        "label": "Free QR Code Generator",
        "description": "Add your logo, colours and a frame."
      },
      {
        "href": "/event-qr-code-generator",
        "label": "Event QR Code Generator",
        "description": "Share event details on invitations."
      }
    ],
    "sections": [
      {
        "id": "why",
        "heading": "Why use a QR code for Facebook",
        "paragraphs": [
          "People rarely search for a business name on their phone while standing in front of a sign. A QR code removes that step: one scan opens your page, and the visitor can follow it, read recent posts or send a message.",
          "It works best where a physical visit can turn into an online relationship, such as shop windows, receipts, packaging, flyers, market stalls and event posters."
        ]
      },
      {
        "id": "which-link",
        "heading": "Choose the right Facebook link",
        "paragraphs": [
          "Decide what you want people to do. A page address is right for general follows and updates. A group address suits communities and clubs. An event address suits a one-off gathering, and a link to a single post suits a specific offer or announcement.",
          "Copy the public link from your browser or the Share option in Facebook and test it in a private window. If it asks you to log in or says the content is unavailable, visitors will have the same problem, so check the privacy settings of the page, group or event first."
        ]
      },
      {
        "id": "create",
        "heading": "Create the code in a few steps",
        "paragraphs": [
          "Open the Qraftt Facebook generator, paste the public link and preview the code. Choose dark modules on a light background, add a short frame such as 'Follow us on Facebook' and, if you want, a small logo in the centre.",
          "Download an SVG for professional printing or a high-resolution PNG for screens and home printers. Scan the result with at least two different phones before using it anywhere."
        ]
      },
      {
        "id": "design",
        "heading": "Design and placement",
        "paragraphs": [
          "Keep strong contrast between the code and its background, leave the quiet border empty and keep any logo small, because it covers modules that error correction must rebuild. A call to action next to the code tells people why to scan.",
          "Place the code at eye or hand height on a flat, matte surface. Counters, door stickers, table cards and delivery bags work well. Avoid curved or glossy materials that reflect light."
        ]
      },
      {
        "id": "maintenance",
        "heading": "Keep the destination working",
        "paragraphs": [
          "A static code stores the exact link you entered. If you rename the page or delete the event, the printed code will point to something that no longer exists. Pick the page or group address you plan to keep before printing in volume.",
          "For short-lived events, print on cheap, replaceable material and remove the code once the event has passed. Our guide to static and dynamic codes explains the trade-off."
        ]
      },
      {
        "id": "placement-table",
        "heading": "Ideas by location",
        "paragraphs": [
          "The same page can be useful in several places, but the reason to scan changes. Write the call to action for the moment the person is in."
        ],
        "table": {
          "caption": "Facebook QR code ideas for a local business",
          "headers": [
            "Location",
            "Link",
            "Call to action"
          ],
          "rows": [
            [
              "Shop door",
              "Business page",
              "See today's opening hours and news"
            ],
            [
              "Receipt or bag",
              "Business page",
              "Follow us for new arrivals"
            ],
            [
              "Event poster",
              "Event page",
              "See the programme and say you are coming"
            ],
            [
              "Club noticeboard",
              "Group",
              "Ask to join the members' group"
            ],
            [
              "Counter card",
              "A single offer post",
              "See this month's offer"
            ]
          ]
        }
      },
      {
        "id": "prepare",
        "heading": "Prepare the page before you print",
        "paragraphs": [
          "A scan brings people to whatever is on the page today. If the last post is a year old, many will assume the business has closed. Spend ten minutes on the page before the code goes up:"
        ],
        "bullets": [
          "Check the address, phone number and opening hours.",
          "Pin a post that answers the question most customers ask.",
          "Make sure someone will answer messages, or set an automatic reply.",
          "Look at the page on a phone while signed out, to see what new visitors see."
        ]
      },
      {
        "id": "faq",
        "heading": "Quick answers",
        "paragraphs": [
          "Short answers to common questions about Facebook QR codes."
        ],
        "faqs": [
          {
            "question": "Is a Facebook QR code free to make?",
            "answer": "Yes. Qraftt creates static codes for free with no account and no watermark."
          },
          {
            "question": "Can I link to a Facebook group?",
            "answer": "Yes, as long as the group is public or the people scanning already have access. Private groups ask visitors to request to join."
          },
          {
            "question": "Will the code open the Facebook app?",
            "answer": "On most phones the link opens in the app if it is installed, otherwise in the browser. Test on the devices your customers use."
          },
          {
            "question": "Does the code expire?",
            "answer": "A static code does not expire, but it works only while the Facebook link it contains remains valid."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://www.qrcode.com/en/howto/code.html",
        "label": "DENSO WAVE — How to use QR Codes"
      },
      {
        "href": "https://www.qrcode.com/en/howto/trouble.html",
        "label": "DENSO WAVE — Troubleshooting QR Code reading"
      }
    ]
  },
  "youtube-qr-code-for-channels-and-videos": {
    "slug": "youtube-qr-code-for-channels-and-videos",
    "title": "YouTube QR Code: Link Print to a Video, Playlist or Channel",
    "description": "Make a YouTube QR code for a video, playlist or channel. Learn which link to use, how to add it to packaging, manuals and posters, and how to test it.",
    "excerpt": "A QR code can put a demo video exactly where people need it. Here is how to link a video, playlist or channel and print the code so it scans first time.",
    "image": {
      "src": "/images/blog/youtube-qr-code-for-channels-and-videos.svg",
      "alt": "Illustration of a product manual page with a QR code that opens a how-to video",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-28",
    "readingMinutes": 6,
    "generators": [
      {
        "href": "/youtube-qr-code-generator",
        "label": "YouTube QR Code Generator",
        "description": "Open a video, playlist or channel."
      },
      {
        "href": "/pdf-qr-code-generator",
        "label": "PDF QR Code Generator",
        "description": "Pair a video with a printable guide."
      },
      {
        "href": "/qr-code-generator",
        "label": "Free QR Code Generator",
        "description": "Add your logo, colours and a frame."
      }
    ],
    "sections": [
      {
        "id": "why",
        "heading": "Where a YouTube code is useful",
        "paragraphs": [
          "Video explains what a paragraph cannot. Assembly steps, cleaning routines, recipes, exercise moves and software tutorials are all easier to follow when you can watch them, and a QR code puts the video one scan away from the object it explains.",
          "Typical places are product manuals, packaging inserts, equipment labels, classroom handouts, gym posters, conference slides and event programmes."
        ]
      },
      {
        "id": "video-playlist-channel",
        "heading": "Video, playlist or channel?",
        "paragraphs": [
          "Link to a single video when the print item covers one task. Link to a playlist when there are several related steps, such as a full set-up series, so viewers can move on without searching. Link to the channel when the goal is subscribers or a general introduction.",
          "Before printing, play the link in a private window. Make sure the video is public or unlisted, not private, and that it is not restricted by age, region or embedding settings that could block your audience."
        ]
      },
      {
        "id": "create",
        "heading": "How to create the code",
        "paragraphs": [
          "Copy the share link from the YouTube Share button, paste it into the Qraftt YouTube generator and check the preview. Add a short frame such as 'Watch the setup video' so people know what to expect.",
          "Export an SVG for print or a PNG for slides, and scan it with two phones, both from the camera app and, if you can, from a scanner app."
        ]
      },
      {
        "id": "print",
        "heading": "Printing and placement",
        "paragraphs": [
          "Give the code enough size for the viewing distance: about 2.5 to 3 centimetres works for a manual or label held in the hand, and a poster scanned from a metre away needs a much larger code. Keep dark modules on a light background and leave the quiet zone empty.",
          "Put the code next to the step or product part it explains, not on a separate back page. If the item will be used without signal, such as in a basement or on a trail, add the key steps in text as a backup."
        ]
      },
      {
        "id": "maintenance",
        "heading": "Keeping the link alive",
        "paragraphs": [
          "A static code points at one address. If you delete the video, change its visibility to private or replace it with a new upload, printed codes will break. Update an existing video where possible instead of deleting it, and keep a list of which printed items use which link.",
          "For a series that changes often, link to a playlist and edit the playlist, so the printed code never has to change."
        ]
      },
      {
        "id": "choose-table",
        "heading": "Match the link to the printed item",
        "paragraphs": [
          "Start from what the viewer is holding. Someone with a half-built shelf needs one specific video, while someone reading a conference badge may want everything you publish."
        ],
        "table": {
          "caption": "Which YouTube link to print",
          "headers": [
            "Printed item",
            "Best link",
            "Reason"
          ],
          "rows": [
            [
              "Assembly manual",
              "Single video, at the right start time",
              "The viewer is in the middle of one task"
            ],
            [
              "Course handout",
              "Playlist",
              "Lessons stay in order and you can add more"
            ],
            [
              "Business card or badge",
              "Channel",
              "It introduces all of your work"
            ],
            [
              "Product box",
              "Playlist for that product",
              "You can add new videos after the box is printed"
            ]
          ]
        }
      },
      {
        "id": "viewer",
        "heading": "Plan for how people will watch",
        "paragraphs": [
          "Most people who scan are standing up, on mobile data and possibly in a noisy place. A video that works at a desk can fail there, so prepare it for the situation.",
          "Add captions so the steps make sense without sound. Show the result in the first few seconds, so viewers know they have the right video. Print the length next to the code, for example 'Watch, 2 minutes', because people are more willing to start when they know how long it takes."
        ]
      },
      {
        "id": "faq",
        "heading": "Quick answers",
        "paragraphs": [
          "Short answers to common questions about YouTube QR codes."
        ],
        "faqs": [
          {
            "question": "Is it free?",
            "answer": "Yes. Qraftt generates static YouTube QR codes at no cost, with no account and no watermark."
          },
          {
            "question": "Can I link to a specific time in a video?",
            "answer": "Yes, if the share link includes a start time. Copy it from the Share option with the start-at box ticked and paste it into the generator."
          },
          {
            "question": "Does the viewer need the YouTube app?",
            "answer": "No. The link opens in the app if installed, otherwise in the phone's browser."
          },
          {
            "question": "Will the code stop working if I rename the channel?",
            "answer": "Video links keep working after a channel rename, but links built on a channel handle can change, so test them after any rename."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://www.qrcode.com/en/howto/code.html",
        "label": "DENSO WAVE — How to use QR Codes"
      },
      {
        "href": "https://www.qrcode.com/en/howto/trouble.html",
        "label": "DENSO WAVE — Troubleshooting QR Code reading"
      }
    ]
  },
  "telegram-qr-code-for-channels-and-groups": {
    "slug": "telegram-qr-code-for-channels-and-groups",
    "title": "Telegram QR Code for Channels, Groups and Bots",
    "description": "Create a Telegram QR code that opens your channel, group, bot or username. Learn which link to use, how to design the code and how to keep invite links safe.",
    "excerpt": "Telegram links are short, but a QR code is faster still. This guide covers channels, groups, bots and usernames, and how to avoid common mistakes.",
    "image": {
      "src": "/images/blog/telegram-qr-code-for-channels-and-groups.svg",
      "alt": "Illustration of a poster with a QR code that opens a Telegram channel",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-28",
    "readingMinutes": 6,
    "generators": [
      {
        "href": "/telegram-qr-code-generator",
        "label": "Telegram QR Code Generator",
        "description": "Open a channel, group, bot or username."
      },
      {
        "href": "/url-qr-code-generator",
        "label": "URL QR Code Generator",
        "description": "Turn any web address into a code."
      },
      {
        "href": "/qr-code-generator",
        "label": "Free QR Code Generator",
        "description": "Add your logo, colours and a frame."
      }
    ],
    "sections": [
      {
        "id": "why",
        "heading": "When a Telegram code helps",
        "paragraphs": [
          "Channels, groups and bots are easy to find once you know the name, but typing an @username from a poster invites mistakes. A QR code opens the right destination straight away, which is why clubs, communities, local services and event organisers print them on posters, flyers and stands.",
          "It is also useful for support: a code on a product or in a venue can open a bot that answers common questions."
        ]
      },
      {
        "id": "link-types",
        "heading": "The kinds of Telegram link",
        "paragraphs": [
          "A public channel, group, bot or user has a short t.me address based on its username. Private groups and channels use an invite link, which anyone holding it can use to join.",
          "Telegram documents these link formats for developers. Use the public address for anything you want everyone to find, and treat an invite link as a key: anyone who scans the code can join, so only print it where that is acceptable."
        ]
      },
      {
        "id": "create",
        "heading": "Create the code",
        "paragraphs": [
          "Copy the t.me link from the channel, group or profile info screen. Paste it into the Qraftt Telegram generator, check the preview and add a frame such as 'Join our channel'.",
          "Download an SVG for print or a PNG for screens. Test with a phone that has Telegram installed and, if you can, one that does not, to see what a new user would experience."
        ]
      },
      {
        "id": "safety",
        "heading": "Keep it safe",
        "paragraphs": [
          "Never print an invite link for a private group on public material unless you are ready for anyone to join. If a link leaks, revoke it in Telegram and replace the printed codes.",
          "Visitors should also be able to trust the code. Stick it where only you control the surface, because stickers placed over a real code are a known scam. The FTC warns people to be careful with codes in public places, so a short line naming your channel next to the code builds trust."
        ]
      },
      {
        "id": "design",
        "heading": "Design and placement",
        "paragraphs": [
          "Use dark modules on a light background, keep the border clear and make the logo small. Put the code at eye level and add one line telling people what they will join.",
          "For events, place the code on a registration desk, programme or screen, and show the channel name beside it in text."
        ]
      },
      {
        "id": "public-private",
        "heading": "Public link or invite link: which one to print",
        "paragraphs": [
          "The choice decides who can get in after a photo of your poster has been shared around. Compare the two before you generate the code."
        ],
        "table": {
          "caption": "Telegram links compared for print",
          "headers": [
            "Link",
            "Looks like",
            "Good for",
            "Main risk"
          ],
          "rows": [
            [
              "Public username",
              "t.me/yourname",
              "Shop windows, flyers, products",
              "Breaks if you change the username"
            ],
            [
              "Private invite",
              "t.me/+ followed by a code",
              "Members' areas, a registration desk",
              "Anyone with a photo of it can use it"
            ],
            [
              "Bot",
              "t.me/yourbot",
              "Support and frequent questions",
              "The bot must be running when people scan"
            ]
          ]
        }
      },
      {
        "id": "invite-settings",
        "heading": "Set up a safer invite link",
        "paragraphs": [
          "If you do need to print a private invite, create a separate link for that poster instead of reusing the one your members already share. You can then switch off the printed one without affecting anybody else.",
          "Telegram lets group and channel administrators limit an invite link and ask for approval before someone joins. Review these options before printing:"
        ],
        "bullets": [
          "Turn on admin approval when you want to see who is asking to join.",
          "Set an end date that falls after your event, not before it.",
          "Avoid a low limit on the number of uses, because a busy poster can reach it on the first day.",
          "Name the link after the place where it is printed, so you know which one to revoke."
        ]
      },
      {
        "id": "faq",
        "heading": "Quick answers",
        "paragraphs": [
          "Short answers to common questions about Telegram QR codes."
        ],
        "faqs": [
          {
            "question": "Is a Telegram QR code free?",
            "answer": "Yes. Qraftt creates it for free, with no account and no watermark."
          },
          {
            "question": "Does the scanner need Telegram?",
            "answer": "If the app is installed the link opens there. Otherwise it opens a web page that prompts the visitor to install or use the web version."
          },
          {
            "question": "Can I link to my personal profile?",
            "answer": "You can link to a public username, but think about whether you want strangers to message you before printing it widely."
          },
          {
            "question": "What if I change my username?",
            "answer": "The old link stops working, so decide on a stable username before printing in volume."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://core.telegram.org/api/links",
        "label": "Telegram — Deep links documentation"
      },
      {
        "href": "https://www.consumer.ftc.gov/consumer-alerts/2026/09/see-qr-code-parked-somewhere-dont-scan-ityet",
        "label": "FTC — Consumer alert on QR codes in public places"
      }
    ]
  },
  "paypal-qr-code-for-payment-requests": {
    "slug": "paypal-qr-code-for-payment-requests",
    "title": "PayPal QR Code: Safe Ways to Share a Payment Link",
    "description": "Learn how to make a QR code that opens an official PayPal payment or donation link, where to use it and how to keep customers safe from fake codes.",
    "excerpt": "A printed PayPal code can speed up small payments, but only if customers trust it. This guide covers the link to use, the design and the safety basics.",
    "image": {
      "src": "/images/blog/paypal-qr-code-for-payment-requests.svg",
      "alt": "Illustration of a counter card with a QR code that links to a PayPal payment page",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-28",
    "readingMinutes": 6,
    "generators": [
      {
        "href": "/paypal-qr-code-generator",
        "label": "PayPal QR Code Generator",
        "description": "Link to an official PayPal destination."
      },
      {
        "href": "/url-qr-code-generator",
        "label": "URL QR Code Generator",
        "description": "Turn any web address into a code."
      },
      {
        "href": "/qr-code-generator",
        "label": "Free QR Code Generator",
        "description": "Add your logo, colours and a frame."
      }
    ],
    "sections": [
      {
        "id": "what",
        "heading": "What the code does",
        "paragraphs": [
          "A PayPal QR code made with Qraftt is a static code that stores a link. When someone scans it, their phone opens that PayPal page and they complete the payment inside PayPal. Qraftt never handles the money, sees the payment or needs your account.",
          "That makes it a convenient way to put a payment route on an invoice, a market stall sign, a counter card or a donation poster."
        ]
      },
      {
        "id": "link",
        "heading": "Use an official link",
        "paragraphs": [
          "Use only an official PayPal link that you created or copied from your own PayPal account, such as a payment-request or donation link. Open it in a private browser window and check that it shows your name or business and the correct purpose.",
          "If you share a general profile link, customers may have to type the amount themselves. If you create a request for a fixed amount, the amount is clearer, but you need a separate code for each price."
        ]
      },
      {
        "id": "create",
        "heading": "Create and test",
        "paragraphs": [
          "Paste the link into the Qraftt PayPal generator, add a short frame such as 'Pay with PayPal' and download the code. Scan it with two phones and make sure the payment page loads with the right details. Stop before completing any payment unless you want to test with a small amount you can refund.",
          "Print the code in black on white or another high-contrast combination and keep it large enough to scan from a counter."
        ]
      },
      {
        "id": "trust",
        "heading": "Make it trustworthy",
        "paragraphs": [
          "Payment codes are a favourite target for scammers, who stick fake codes over real ones. Place your code on a surface you control, check regularly that no sticker has been added on top and print the business name in text next to the code.",
          "Tell customers what the code does and what they should see on the payment page, so a different name or amount looks suspicious. The FTC has guidance on spotting unexpected codes in public places."
        ]
      },
      {
        "id": "alternatives",
        "heading": "Offer more than one option",
        "paragraphs": [
          "Not everyone wants to pay by phone, so keep other payment methods available. Treat the code as an extra convenience, not the only way to pay.",
          "For recurring services, keep records of who paid what in your PayPal account rather than relying on the code alone."
        ]
      },
      {
        "id": "situations",
        "heading": "Which set-up suits your situation",
        "paragraphs": [
          "The right link depends on whether the amount is always the same and on whether you need to match a payment to an order."
        ],
        "table": {
          "caption": "Payment situations and what to print",
          "headers": [
            "Situation",
            "Link to use",
            "Print beside the code"
          ],
          "rows": [
            [
              "Market stall, mixed prices",
              "A link where the customer enters the amount",
              "Your business name and 'Enter the amount shown'"
            ],
            [
              "One fixed-price item",
              "A link with the amount already set",
              "The item name and the exact price"
            ],
            [
              "Invoice",
              "The link for that invoice only",
              "The invoice number and the due date"
            ],
            [
              "Donation poster",
              "Your official donation link",
              "The name of the cause and who receives the money"
            ]
          ]
        }
      },
      {
        "id": "counter",
        "heading": "A simple routine for taking payments in person",
        "paragraphs": [
          "A customer's screen is not proof that you were paid, because a screenshot can be reused or edited. Agree on a routine with everyone who works at the counter:"
        ],
        "bullets": [
          "Scan your own sign at the start of the day and check the name on the payment page.",
          "Look for a sticker placed over your code.",
          "Say the amount aloud and ask the customer to check the recipient before paying.",
          "Confirm the payment in your own PayPal account before handing over the goods.",
          "Keep another way to pay for people without a PayPal account or a signal."
        ]
      },
      {
        "id": "faq",
        "heading": "Quick answers",
        "paragraphs": [
          "Short answers to common questions about PayPal QR codes."
        ],
        "faqs": [
          {
            "question": "Does Qraftt take any fee?",
            "answer": "No. Qraftt is free and does not process payments. PayPal's own fees apply to payments made through PayPal."
          },
          {
            "question": "Can I change the amount later?",
            "answer": "A static code keeps the link you entered. To change the amount or destination, create and print a new code."
          },
          {
            "question": "Is it safe?",
            "answer": "A code from your own PayPal link is as safe as the link itself. Protect it from tampering and check it regularly."
          },
          {
            "question": "Do customers need a PayPal account?",
            "answer": "That depends on the PayPal page you link to and the options enabled in your account."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://www.consumer.ftc.gov/consumer-alerts/2026/09/see-qr-code-parked-somewhere-dont-scan-ityet",
        "label": "FTC — Consumer alert on QR codes in public places"
      },
      {
        "href": "https://www.qrcode.com/en/howto/trouble.html",
        "label": "DENSO WAVE — Troubleshooting QR Code reading"
      }
    ]
  },
  "phone-number-qr-code-for-click-to-call": {
    "slug": "phone-number-qr-code-for-click-to-call",
    "title": "Phone Number QR Code: Add a One-Tap Call to Print",
    "description": "Create a phone number QR code that starts a call when scanned. Learn the correct number format, where to use it and how it differs from vCard and SMS codes.",
    "excerpt": "Dialling from a printed number invites typos. A phone QR code lets people call with one scan. Here is how to format, design and place it.",
    "image": {
      "src": "/images/blog/phone-number-qr-code-for-click-to-call.svg",
      "alt": "Illustration of a shop sign with a QR code that starts a phone call",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-28",
    "readingMinutes": 5,
    "generators": [
      {
        "href": "/phone-qr-code-generator",
        "label": "Phone QR Code Generator",
        "description": "Start a call with one scan."
      },
      {
        "href": "/sms-qr-code-generator",
        "label": "SMS QR Code Generator",
        "description": "Open a pre-filled text message."
      },
      {
        "href": "/vcard-qr-code-generator",
        "label": "vCard QR Code Generator",
        "description": "Share a full contact card."
      }
    ],
    "sections": [
      {
        "id": "why",
        "heading": "Why a phone code beats a printed number",
        "paragraphs": [
          "Reading a number from a sign and typing it into a phone takes time and often goes wrong. A phone QR code opens the dialler with the number already filled in, so the caller only has to press call.",
          "It suits situations where people are standing in front of the sign: shop windows, property boards, equipment labels, vehicles and service stickers."
        ]
      },
      {
        "id": "format",
        "heading": "Use the international format",
        "paragraphs": [
          "Write the number in international form: a plus sign, the country code, then the number without spaces or brackets, for example +212 followed by the local digits. This is the style set out in the E.164 numbering plan and the tel URI standard.",
          "International format works for callers in any country, while a local number may fail for someone scanning from abroad or from a roaming phone."
        ]
      },
      {
        "id": "create",
        "heading": "Create and test the code",
        "paragraphs": [
          "Enter the number in the Qraftt phone generator and check the preview. Add a frame such as 'Call us' and download an SVG or PNG.",
          "Scan with an iPhone and an Android phone. The scanner should offer to call the number. Check that the digits shown are the ones you expect before printing."
        ]
      },
      {
        "id": "which",
        "heading": "Phone, SMS or vCard?",
        "paragraphs": [
          "A phone code starts a voice call. An SMS code opens a pre-filled text message, which is better for support requests you can answer later. A vCard code saves the full contact, including name, email and address, so people can find you again.",
          "Many businesses print two codes, such as call and save contact, but a single clear option is often better on a small card."
        ]
      },
      {
        "id": "placement",
        "heading": "Placement and size",
        "paragraphs": [
          "Put the code where callers stand: at eye level on a window or at hand height on a label. For a handheld card, about 2.5 to 3 centimetres is the minimum, and larger for a sign scanned from further away.",
          "Print the number in text beside the code as a backup for people who prefer to dial by hand."
        ]
      },
      {
        "id": "convert",
        "heading": "How to convert a local number",
        "paragraphs": [
          "Many countries put a zero in front of local numbers. That zero is normally dropped when you add the country code. Italy is a well-known exception: its landline numbers keep the zero."
        ],
        "table": {
          "caption": "Local numbers rewritten in international format",
          "headers": [
            "Country",
            "Written locally",
            "In the QR code"
          ],
          "rows": [
            [
              "Morocco",
              "06 12 34 56 78",
              "+212612345678"
            ],
            [
              "France",
              "01 23 45 67 89",
              "+33123456789"
            ],
            [
              "United Kingdom",
              "020 7946 0000",
              "+442079460000"
            ],
            [
              "Italy (landline)",
              "06 1234 5678",
              "+390612345678"
            ]
          ]
        },
        "note": "These numbers only show the format. Replace them with your own number and call it once from the finished code."
      },
      {
        "id": "special-numbers",
        "heading": "Extensions, freephone numbers and opening hours",
        "paragraphs": [
          "If callers need an extension, print it in text next to the code. The tel standard has a way to include extensions, but phones do not all handle it in the same way.",
          "Freephone and short numbers often work only inside one country. If visitors from abroad may scan the code, use a normal international number, or print both.",
          "A scan can happen at any hour. Print your opening hours beside the code, and offer a text message or email for the times when nobody answers."
        ],
        "contextualLinks": [
          {
            "href": "/sms-qr-code-generator",
            "label": "Create an SMS QR code",
            "description": "give people a way to reach you outside opening hours."
          }
        ]
      },
      {
        "id": "faq",
        "heading": "Quick answers",
        "paragraphs": [
          "Short answers to common questions about phone QR codes."
        ],
        "faqs": [
          {
            "question": "Does the code call automatically?",
            "answer": "No. The phone shows the number and asks the user to confirm the call."
          },
          {
            "question": "Can I use a landline?",
            "answer": "Yes. Any number that can be dialled works, as long as you enter it in international format."
          },
          {
            "question": "What if my number changes?",
            "answer": "A static code keeps the old number, so reprint it. Choose a stable number for permanent signs."
          },
          {
            "question": "Is it free?",
            "answer": "Yes. Qraftt creates phone QR codes for free with no account and no watermark."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://www.rfc-editor.org/rfc/rfc3966.html",
        "label": "IETF RFC 3966 — The tel URI for telephone numbers"
      },
      {
        "href": "https://www.itu.int/rec/T-REC-E.164/en",
        "label": "ITU — Recommendation E.164 on international phone numbers"
      }
    ]
  },
  "calendar-qr-code-for-adding-events": {
    "slug": "calendar-qr-code-for-adding-events",
    "title": "Calendar QR Code: Let Guests Save Your Event in One Scan",
    "description": "Create a calendar QR code that lets people add a dated event to their phone. Learn what to include, how it differs from an RSVP code and how to test it.",
    "excerpt": "Posters get photographed and forgotten. A calendar QR code lets people save the date straight into their phone. Here is how to set it up properly.",
    "image": {
      "src": "/images/blog/calendar-qr-code-for-adding-events.svg",
      "alt": "Illustration of an event poster with a QR code that adds the event to a phone calendar",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-28",
    "readingMinutes": 6,
    "generators": [
      {
        "href": "/calendar-qr-code-generator",
        "label": "Calendar QR Code Generator",
        "description": "Let people save a dated event."
      },
      {
        "href": "/event-qr-code-generator",
        "label": "Event QR Code Generator",
        "description": "Share event details on invitations."
      },
      {
        "href": "/rsvp-qr-code-generator",
        "label": "RSVP QR Code Generator",
        "description": "Collect replies from a form."
      }
    ],
    "sections": [
      {
        "id": "why",
        "heading": "Why add a calendar code to an event",
        "paragraphs": [
          "People intend to come to your event, then forget the time. A calendar code lets them save the date, time and location to their phone calendar in a single action, so the reminder lives where they already look.",
          "It is useful for conferences, classes, webinars, appointments, rehearsals and community meetings."
        ]
      },
      {
        "id": "what",
        "heading": "What the code contains",
        "paragraphs": [
          "A calendar code stores the event details in the code itself, using the iCalendar format described in RFC 5545: a title, start and end time, a location and an optional description. Nothing is fetched from a server, so it works even when the signal is weak.",
          "Qraftt encodes the time, but it does not send reminders or create notifications. Once the event is saved, the phone's calendar app handles alerts."
        ]
      },
      {
        "id": "create",
        "heading": "Create the event code",
        "paragraphs": [
          "Open the Qraftt calendar generator and enter a clear title, the start and end time and the location. Keep the title short and recognisable, because it appears in the calendar. Add one line of description with a web address or room number if needed.",
          "Download the code, then scan it with an iPhone and an Android phone. Check that the date, time and time zone appear correctly before you print."
        ]
      },
      {
        "id": "timezone",
        "heading": "Dates and time zones",
        "paragraphs": [
          "Double-check the time zone, especially for online events with international guests. A webinar at 9 a.m. in one city is a different hour elsewhere. State the zone in the printed text next to the code.",
          "If the date can still change, use a link to an event page instead of a fixed calendar entry, because a printed calendar code cannot be updated."
        ]
      },
      {
        "id": "combine",
        "heading": "Calendar, event or RSVP?",
        "paragraphs": [
          "A calendar code saves the date. An event page can hold the full programme, map and updates, and an RSVP code collects replies. Many organisers use two codes on a card: one to save the date and one to respond.",
          "Keep the card readable by labelling each code with what it does."
        ]
      },
      {
        "id": "checklist",
        "heading": "Details to settle before you generate it",
        "paragraphs": [
          "A printed calendar code cannot be corrected later, so agree on every field first. The table shows what each field does once the event is saved and what tends to go wrong."
        ],
        "table": {
          "caption": "Calendar fields and what to check",
          "headers": [
            "Field",
            "What the guest sees",
            "Check before printing"
          ],
          "rows": [
            [
              "Title",
              "The name in their calendar list",
              "It makes sense without the poster, for example 'Spring Book Fair' and not 'Our event'"
            ],
            [
              "Start and end",
              "The blocked time and the default alert",
              "The end time is on the correct day if the event passes midnight"
            ],
            [
              "Location",
              "A line they can tap to look up directions",
              "Venue name plus street address, not only a room number"
            ],
            [
              "Description",
              "Notes inside the entry",
              "One web address for updates, kept short so the pattern stays simple"
            ]
          ]
        }
      },
      {
        "id": "recurring",
        "heading": "Weekly classes and events with several sessions",
        "paragraphs": [
          "One code is a good match for one dated event. For a weekly class, a course or a festival with a long programme, a separate code for each session quickly becomes confusing on paper.",
          "In that case, link to a web page that lists every session and offers its own calendar download, and use a URL code for it. You can then change a cancelled session on the page while the printed code stays the same."
        ],
        "contextualLinks": [
          {
            "href": "/url-qr-code-generator",
            "label": "Create a URL QR code",
            "description": "link to a schedule page you can keep updating."
          }
        ]
      },
      {
        "id": "faq",
        "heading": "Quick answers",
        "paragraphs": [
          "Short answers to common questions about calendar QR codes."
        ],
        "faqs": [
          {
            "question": "Does the code add the event automatically?",
            "answer": "The phone asks the person to confirm and choose a calendar before saving."
          },
          {
            "question": "Can I edit the event after printing?",
            "answer": "No. A static code keeps the details you entered, so reprint it if the time or place changes."
          },
          {
            "question": "Does it work on iPhone and Android?",
            "answer": "Most modern phones read calendar codes from the camera. Test on the devices your guests use."
          },
          {
            "question": "Is it free?",
            "answer": "Yes. Qraftt creates calendar codes for free, with no account and no watermark."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://www.rfc-editor.org/rfc/rfc5545.html",
        "label": "IETF RFC 5545 — iCalendar"
      },
      {
        "href": "https://www.qrcode.com/en/howto/trouble.html",
        "label": "DENSO WAVE — Troubleshooting QR Code reading"
      }
    ]
  },
  "text-qr-code-for-short-notes-and-labels": {
    "slug": "text-qr-code-for-short-notes-and-labels",
    "title": "Text QR Code: Store a Short Message Without Internet",
    "description": "Learn when a plain text QR code is the right choice, how much text fits, and how to use it for labels, notes, serial numbers and classroom materials.",
    "excerpt": "Not every code needs a website. A text QR code stores a short message inside the pattern, so it works offline. Here is when to use one and how to keep it scannable.",
    "image": {
      "src": "/images/blog/text-qr-code-for-short-notes-and-labels.svg",
      "alt": "Illustration of an equipment label with a QR code that stores a short text note",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-28",
    "readingMinutes": 5,
    "generators": [
      {
        "href": "/text-qr-code-generator",
        "label": "Text QR Code Generator",
        "description": "Store a short message in the code."
      },
      {
        "href": "/qr-code-generator",
        "label": "Free QR Code Generator",
        "description": "Add your logo, colours and a frame."
      },
      {
        "href": "/url-qr-code-generator",
        "label": "URL QR Code Generator",
        "description": "Turn any web address into a code."
      }
    ],
    "sections": [
      {
        "id": "why",
        "heading": "What a text code does",
        "paragraphs": [
          "A text QR code stores the words themselves rather than a web address. When someone scans it, their phone shows the text, and no internet connection is needed. That makes it useful for places with poor signal and for information that should never change.",
          "Examples include a serial number on equipment, a locker code, an ingredient note on packaging, a short instruction on a machine and a quiz answer on a worksheet."
        ]
      },
      {
        "id": "limits",
        "heading": "How much text fits",
        "paragraphs": [
          "A QR code has a limited capacity, and more text means a denser pattern with smaller modules. Short messages of a sentence or two give a simple code that scans easily. Long paragraphs create a code so dense that it needs a large print size or a very good camera.",
          "If your message is long, link to a web page instead, or split the information across several codes."
        ]
      },
      {
        "id": "create",
        "heading": "Create a text code",
        "paragraphs": [
          "Type or paste the message into the Qraftt text generator and watch the preview as you go. If the pattern looks crowded, shorten the text. Avoid unusual symbols and emoji where you can, because they take more space and some scanners display them badly.",
          "Download an SVG for print and test it on two phones."
        ]
      },
      {
        "id": "privacy",
        "heading": "Do not hide secrets in it",
        "paragraphs": [
          "Anyone can read a QR code, so never store passwords, private data or anything sensitive in a text code. A code is a convenient way to share information, not a way to protect it.",
          "For access codes that people must see, consider showing them only to the right audience instead of printing them on a public surface."
        ]
      },
      {
        "id": "tips",
        "heading": "Make it readable",
        "paragraphs": [
          "Keep strong contrast, leave the quiet zone empty and avoid placing the code on curved, glossy or textured surfaces. A higher error-correction level helps with wear, but it also makes the pattern denser, so balance it against the amount of text.",
          "Add a short line such as 'Scan for care instructions' so people know it is worth scanning."
        ]
      },
      {
        "id": "size-table",
        "heading": "How message length changes the print size",
        "paragraphs": [
          "Longer text needs more modules, the small squares in the pattern. The figures below use the medium error-correction level and plain English characters, with each module printed half a millimetre wide and the empty border included."
        ],
        "table": {
          "caption": "Text length, pattern size and printed width",
          "headers": [
            "Characters",
            "Modules per side",
            "Printed width at 0.5 mm per module"
          ],
          "rows": [
            [
              "About 40",
              "29",
              "1.9 cm"
            ],
            [
              "About 80",
              "37",
              "2.3 cm"
            ],
            [
              "About 200",
              "57",
              "3.3 cm"
            ],
            [
              "About 400",
              "77",
              "4.3 cm"
            ]
          ]
        },
        "note": "Accented letters, Arabic script and emoji use more storage per character than plain English letters, so those messages reach a larger pattern sooner."
      },
      {
        "id": "examples",
        "heading": "Label wording that works",
        "paragraphs": [
          "Write the message for a person who is holding the object and has no other context. Put the identifier first, then the action. These patterns are short enough to scan from a small label:"
        ],
        "bullets": [
          "Equipment: 'Pump 4, serial 20817. Oil check every 3 months.'",
          "Storage box: 'Winter bedding, packed March. Two duvets, four covers.'",
          "Classroom: 'Answer to question 6: 42 square metres.'",
          "Plant label: 'Rosemary. Full sun. Water when the soil is dry.'"
        ]
      },
      {
        "id": "faq",
        "heading": "Quick answers",
        "paragraphs": [
          "Short answers to common questions about text QR codes."
        ],
        "faqs": [
          {
            "question": "Does a text code need internet?",
            "answer": "No. The text is stored in the code itself, so the phone shows it offline."
          },
          {
            "question": "Can I add a link inside the text?",
            "answer": "Some phones recognise web addresses in text, but a URL code is more reliable for links."
          },
          {
            "question": "How long can the text be?",
            "answer": "A few hundred characters usually scan well. The longer it gets, the larger it must be printed."
          },
          {
            "question": "Is it free?",
            "answer": "Yes. Qraftt creates text QR codes for free with no account and no watermark."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://www.qrcode.com/en/about/error_correction.html",
        "label": "DENSO WAVE — Error correction feature"
      },
      {
        "href": "https://github.com/zxing/zxing/wiki/Barcode-Contents",
        "label": "ZXing — Barcode contents formats"
      }
    ]
  },
  "amazon-qr-code-for-product-and-wishlist-links": {
    "slug": "amazon-qr-code-for-product-and-wishlist-links",
    "title": "Amazon QR Code for Product Pages, Books and Wish Lists",
    "description": "Create a QR code that opens an Amazon product, book, store page or public wish list. Learn which link to use, how to avoid broken links and how to place the code.",
    "excerpt": "A printed Amazon code can send readers straight to a book, product or gift list. Here is how to pick a stable link and present it clearly.",
    "image": {
      "src": "/images/blog/amazon-qr-code-for-product-and-wishlist-links.svg",
      "alt": "Illustration of a book flyer with a QR code that opens an Amazon product page",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-28",
    "readingMinutes": 6,
    "generators": [
      {
        "href": "/amazon-qr-code-generator",
        "label": "Amazon QR Code Generator",
        "description": "Link to a product or public list."
      },
      {
        "href": "/url-qr-code-generator",
        "label": "URL QR Code Generator",
        "description": "Turn any web address into a code."
      },
      {
        "href": "/qr-code-generator",
        "label": "Free QR Code Generator",
        "description": "Add your logo, colours and a frame."
      }
    ],
    "sections": [
      {
        "id": "why",
        "heading": "Where an Amazon code helps",
        "paragraphs": [
          "Authors, makers and sellers often want people to find a listing without searching. A code on a flyer, book signing card, product insert or market stand opens the exact page in one scan.",
          "It also suits gift guides and event cards that point to a public wish list."
        ]
      },
      {
        "id": "link",
        "heading": "Pick a stable, official link",
        "paragraphs": [
          "Use the main product or list link from the official Amazon page, copied from your browser or the Share option. Avoid temporary search results and long tracking links, because they can break and they make the code denser.",
          "Open the link in a private window to check that visitors will see the listing and not a sign-in page. For wish lists, make sure the list is set to public."
        ]
      },
      {
        "id": "create",
        "heading": "Create the code",
        "paragraphs": [
          "Paste the link into the Qraftt Amazon generator and preview the pattern. Add a frame such as 'See it on Amazon' and download an SVG or PNG.",
          "Scan the result with two phones. The link should open in the Amazon app if it is installed, otherwise in the browser."
        ]
      },
      {
        "id": "disclosure",
        "heading": "Be clear about affiliate links",
        "paragraphs": [
          "If you use an affiliate link, follow the rules of the programme and the advertising rules in your country, which usually require clear disclosure. A short note near the code is a simple way to be open with readers.",
          "Whichever link you use, name the retailer next to the code so people know where they will land."
        ]
      },
      {
        "id": "placement",
        "heading": "Placement and upkeep",
        "paragraphs": [
          "Put the code beside the product name or book cover so the purpose is obvious. Keep strong contrast and a quiet border around it.",
          "Product pages can change or be removed, and a static code cannot be edited. Print on items that are easy to replace first, and check the link from time to time."
        ]
      },
      {
        "id": "clean-link",
        "heading": "Shorten the product link the right way",
        "paragraphs": [
          "A product address copied from search results often carries a long tail of tracking text. The part that identifies the item is the /dp/ section followed by a ten-character product code. An address made of the store domain, /dp/ and that code normally opens the same product.",
          "A shorter address gives a simpler pattern that scans more easily at small sizes. Always open the shortened version before you use it, and make sure it shows the right edition, colour or size."
        ],
        "contextualLinks": [
          {
            "href": "/amazon-qr-code-generator",
            "label": "Open the Amazon QR generator",
            "description": "paste the short product link and compare the pattern."
          }
        ]
      },
      {
        "id": "countries",
        "heading": "Readers in other countries and product inserts",
        "paragraphs": [
          "Amazon runs separate stores for different countries, and a link to one store may show an item that cannot be delivered to the person scanning. If your audience is international, link to a page of your own that lists each store.",
          "If you sell on Amazon and put a code inside the package, keep the message neutral. Amazon's rules do not allow sellers to offer a reward in exchange for a review, so use the insert for instructions, care advice or support."
        ],
        "bullets": [
          "Book: link to the page that lists all formats, so readers can choose.",
          "Handmade item: link to the exact variation shown on the card.",
          "Wish list: check that your delivery address and full name are not visible to strangers."
        ]
      },
      {
        "id": "faq",
        "heading": "Quick answers",
        "paragraphs": [
          "Short answers to common questions about Amazon QR codes."
        ],
        "faqs": [
          {
            "question": "Is it free to make?",
            "answer": "Yes. Qraftt creates static codes for free, with no account and no watermark."
          },
          {
            "question": "Can I link to a wish list?",
            "answer": "Yes, if the list is public and you copy its share link."
          },
          {
            "question": "Will the product always be available?",
            "answer": "No. Availability and prices on Amazon change, and the code only opens the page you linked."
          },
          {
            "question": "Does Qraftt earn anything?",
            "answer": "No. Qraftt does not add tracking or affiliate parameters to your link."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://www.qrcode.com/en/howto/code.html",
        "label": "DENSO WAVE — How to use QR Codes"
      },
      {
        "href": "https://www.consumer.ftc.gov/consumer-alerts/2026/09/see-qr-code-parked-somewhere-dont-scan-ityet",
        "label": "FTC — Consumer alert on QR codes in public places"
      }
    ]
  },
  "wedding-qr-code-for-rsvp-and-guest-photos": {
    "slug": "wedding-qr-code-for-rsvp-and-guest-photos",
    "title": "Wedding QR Code: RSVP, Info Page and Guest Photo Album",
    "description": "Use QR codes on wedding invitations, table cards and signs to collect RSVPs, share the schedule and gather guest photos. Includes design and etiquette tips.",
    "excerpt": "A few well-placed codes can handle RSVPs, directions and photo sharing without crowding your stationery. Here is how to plan them.",
    "image": {
      "src": "/images/blog/wedding-qr-code-for-rsvp-and-guest-photos.svg",
      "alt": "Illustration of a wedding invitation card with a QR code for RSVP and details",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-28",
    "readingMinutes": 7,
    "generators": [
      {
        "href": "/rsvp-qr-code-generator",
        "label": "RSVP QR Code Generator",
        "description": "Collect replies from a form."
      },
      {
        "href": "/event-qr-code-generator",
        "label": "Event QR Code Generator",
        "description": "Share event details on invitations."
      },
      {
        "href": "/url-qr-code-generator",
        "label": "URL QR Code Generator",
        "description": "Turn any web address into a code."
      }
    ],
    "sections": [
      {
        "id": "why",
        "heading": "What to put behind a wedding code",
        "paragraphs": [
          "Wedding stationery has limited space, so a QR code is a neat way to hold more information. Common uses are an RSVP form, a wedding website with the schedule and travel guidance, a map to the venue and an album where guests can upload photos.",
          "Use separate codes for different jobs and label each one, so guests are never unsure what a scan will do."
        ]
      },
      {
        "id": "rsvp",
        "heading": "RSVP codes",
        "paragraphs": [
          "Link the code to a short online form that asks for names, attendance and any meal or accessibility needs. Keep the form simple and test it on a phone.",
          "Print the response deadline next to the code and include a fallback such as a name or email address for guests who prefer not to use a QR code, particularly older relatives."
        ]
      },
      {
        "id": "info",
        "heading": "Information and directions",
        "paragraphs": [
          "A wedding website or a single page can hold the timetable, parking, accommodation and dress code. A location code can open the venue in a map app, which is handy for rural venues or hard-to-find entrances.",
          "Always repeat the essentials, such as date, time and venue name, in text on the card, in case guests have no signal."
        ]
      },
      {
        "id": "photos",
        "heading": "Guest photo albums",
        "paragraphs": [
          "Place a code on table cards or a welcome sign that opens a shared album or upload page. Check the permissions: guests should be able to add photos without seeing private files or controlling the album.",
          "Tell guests what the album is for and when you will close it, and consider guests who do not want to be photographed."
        ]
      },
      {
        "id": "design",
        "heading": "Design that matches your style",
        "paragraphs": [
          "Choose colours that fit your stationery, but keep dark modules on a light background with strong contrast. Pale or metallic colours on textured paper often fail to scan.",
          "Print the code at a reasonable size, about 2.5 to 3 centimetres on a card, and test a printed proof before you order the full run."
        ]
      },
      {
        "id": "timeline",
        "heading": "Which code to use at each stage",
        "paragraphs": [
          "Spreading the codes across your stationery keeps each card clear. You rarely need more than one code on any single piece."
        ],
        "table": {
          "caption": "Wedding stationery and the code that suits it",
          "headers": [
            "Piece",
            "Code",
            "Text to print beside it"
          ],
          "rows": [
            [
              "Save the date",
              "Calendar event",
              "Scan to save the date"
            ],
            [
              "Invitation",
              "RSVP form",
              "Reply by the date shown"
            ],
            [
              "Details card",
              "Wedding website or map",
              "Travel, parking and hotels"
            ],
            [
              "Table card",
              "Shared photo album",
              "Add your photos here"
            ],
            [
              "Thank-you card",
              "Finished gallery",
              "See the day again"
            ]
          ]
        }
      },
      {
        "id": "mistakes",
        "heading": "Problems to catch on the proof",
        "paragraphs": [
          "Most wedding code problems come from permissions or paper, and both show up if you test properly. Ask someone who is not signed in to any of your accounts to try the proof, then check these points:"
        ],
        "bullets": [
          "The form opens without asking for a sign-in or access request.",
          "The album accepts a photo from a guest's phone, not only from yours.",
          "The code still scans in low light, similar to the evening reception.",
          "The code is not on a fold, under a ribbon or behind a wax seal.",
          "The link will stay online until after the thank-you cards have arrived."
        ]
      },
      {
        "id": "faq",
        "heading": "Quick answers",
        "paragraphs": [
          "Short answers to common questions about wedding QR codes."
        ],
        "faqs": [
          {
            "question": "Are QR codes acceptable on wedding invitations?",
            "answer": "They are increasingly common, especially for RSVPs. Offer an alternative for guests who prefer a phone number or an email."
          },
          {
            "question": "Is it free to make wedding codes?",
            "answer": "Yes. Qraftt creates the codes for free, with no account and no watermark."
          },
          {
            "question": "Can I change the form after printing?",
            "answer": "Yes, if you change the page behind the link. The printed code keeps pointing to the same address."
          },
          {
            "question": "When should I test?",
            "answer": "Test a printed proof under real lighting before ordering, and check again after you send the invitations."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://www.qrcode.com/en/howto/code.html",
        "label": "DENSO WAVE — How to use QR Codes"
      },
      {
        "href": "https://www.qrcode.com/en/howto/trouble.html",
        "label": "DENSO WAVE — Troubleshooting QR Code reading"
      }
    ]
  },
  "qr-code-for-real-estate-signs-and-listings": {
    "slug": "qr-code-for-real-estate-signs-and-listings",
    "title": "QR Codes for Real Estate Signs, Flyers and Listings",
    "description": "Learn how agents and landlords use QR codes on for-sale signs, window cards and flyers to link to listings, brochures, tours and contact details.",
    "excerpt": "Passers-by often want details right away. A QR code on a sign or flyer gives them the listing, photos and contact in seconds.",
    "image": {
      "src": "/images/blog/qr-code-for-real-estate-signs-and-listings.svg",
      "alt": "Illustration of a for-sale sign with a QR code that links to a property listing",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-28",
    "readingMinutes": 6,
    "generators": [
      {
        "href": "/url-qr-code-generator",
        "label": "URL QR Code Generator",
        "description": "Turn any web address into a code."
      },
      {
        "href": "/phone-qr-code-generator",
        "label": "Phone QR Code Generator",
        "description": "Start a call with one scan."
      },
      {
        "href": "/pdf-qr-code-generator",
        "label": "PDF QR Code Generator",
        "description": "Pair a video with a printable guide."
      }
    ],
    "sections": [
      {
        "id": "why",
        "heading": "Why QR codes suit property marketing",
        "paragraphs": [
          "A buyer or tenant who walks past a property wants answers now: the price, the photos, the size and who to call. A sign has room for a few words, but a QR code can open the full listing, a floor plan or a video tour.",
          "Agents also use codes on window displays, open-house cards, brochures and newspaper adverts."
        ]
      },
      {
        "id": "what",
        "heading": "What to link to",
        "paragraphs": [
          "Link to the live listing page for a single property, so photos and price stay current. For a brochure, link to a PDF with the details. For a viewing request, link to a form or a booking page.",
          "A phone code beside it lets people call the agent immediately, and a location code can help with directions to open houses."
        ]
      },
      {
        "id": "sign",
        "heading": "Size and distance on signs",
        "paragraphs": [
          "A sign is scanned from further away than a card, so the code must be larger. As a rule of thumb the width should be about a tenth of the scanning distance, so a code scanned from two metres should be at least around 20 centimetres wide.",
          "Mount it at a height people can reach without stepping into the road or onto private land, and keep it flat, matte and free from reflections."
        ]
      },
      {
        "id": "updates",
        "heading": "Keep listings up to date",
        "paragraphs": [
          "When a property sells or is let, the listing page may disappear. Decide what a code should show afterwards, such as a 'sold' notice and your agency contact, so scans never end on an error.",
          "Use a link to a page you control, so you can change what it shows without printing a new sign."
        ]
      },
      {
        "id": "trust",
        "heading": "Build trust",
        "paragraphs": [
          "Show your agency name and a short line near the code. Fake codes on property signs are a known risk, so check signs regularly for stickers placed over the original.",
          "Include a phone number in text as well, for people who do not scan."
        ]
      },
      {
        "id": "size-table",
        "heading": "Code size for each type of property marketing",
        "paragraphs": [
          "These widths follow the one-tenth rule described above. Treat them as a starting point and test a printout from the real position before ordering a sign."
        ],
        "table": {
          "caption": "Suggested minimum code width by scanning distance",
          "headers": [
            "Material",
            "Typical distance",
            "Minimum width"
          ],
          "rows": [
            [
              "Brochure or card",
              "25 cm",
              "2.5 cm"
            ],
            [
              "Window display",
              "1 m",
              "10 cm"
            ],
            [
              "Board by the pavement",
              "2 m",
              "20 cm"
            ],
            [
              "Board behind a fence",
              "3 m",
              "30 cm"
            ]
          ]
        }
      },
      {
        "id": "landing",
        "heading": "What the page should show first",
        "paragraphs": [
          "A person outside a property decides within moments whether to call. Put the facts they came for at the top of the mobile page and leave the long description for later.",
          "Do not aim a code at drivers. Scanning is only safe for people on foot or parked, so choose boards near a pavement and keep the phone number large for everyone else."
        ],
        "bullets": [
          "Price, or 'price on request' if you do not publish it",
          "Bedrooms, floor area and the current status",
          "Photos that load quickly on mobile data",
          "A button to call and a button to book a viewing",
          "The date the listing was last updated"
        ]
      },
      {
        "id": "faq",
        "heading": "Quick answers",
        "paragraphs": [
          "Short answers to common questions about real estate QR codes."
        ],
        "faqs": [
          {
            "question": "Can I use one code for all my listings?",
            "answer": "It is better to use one code per property, or one code for your agency page, so visitors land on the right information."
          },
          {
            "question": "Is it free?",
            "answer": "Yes. Qraftt creates static QR codes for free, with no account and no watermark."
          },
          {
            "question": "How big should the code be on a sign?",
            "answer": "As a guide, about a tenth of the scanning distance. Test it from where people will actually stand."
          },
          {
            "question": "Can I track scans?",
            "answer": "Qraftt static codes do not track scans. Use analytics on the page you link to if you need statistics."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://www.qrcode.com/en/howto/code.html",
        "label": "DENSO WAVE — How to use QR Codes"
      },
      {
        "href": "https://www.qrcode.com/en/howto/trouble.html",
        "label": "DENSO WAVE — Troubleshooting QR Code reading"
      }
    ]
  },
  "qr-code-for-business-cards": {
    "slug": "qr-code-for-business-cards",
    "title": "QR Code for Business Cards: What to Link and How to Print It",
    "description": "Add a QR code to your business card that saves your contact, opens your site or profile, and scans reliably. Learn what to link, size and layout.",
    "excerpt": "A business card has little room, but a QR code can hold your full contact details or a link to your work. Here is how to choose and print it.",
    "image": {
      "src": "/images/blog/qr-code-for-business-cards.svg",
      "alt": "Illustration of a business card with a QR code that saves contact details",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-12-19",
    "updatedAt": "2026-12-28",
    "readingMinutes": 6,
    "generators": [
      {
        "href": "/vcard-qr-code-generator",
        "label": "vCard QR Code Generator",
        "description": "Share a full contact card."
      },
      {
        "href": "/linkedin-qr-code-generator",
        "label": "LinkedIn QR Code Generator",
        "description": "Link to your professional profile."
      },
      {
        "href": "/qr-code-generator",
        "label": "Free QR Code Generator",
        "description": "Add your logo, colours and a frame."
      }
    ],
    "sections": [
      {
        "id": "why",
        "heading": "Why put a QR code on a card",
        "paragraphs": [
          "Business cards get lost, and typed details get mistyped. A QR code lets the person you meet save your contact straight to their phone, or open your portfolio, without typing a thing.",
          "It also gives you room to share more than the card can print, such as a website, a profile, a calendar link or a PDF."
        ]
      },
      {
        "id": "what",
        "heading": "What to link",
        "paragraphs": [
          "The most useful choice is a vCard code, which stores your name, phone, email, company and address and offers to save them as a contact. A link to a LinkedIn profile or a portfolio works if your work is the main reason someone will get in touch.",
          "Choose one main action, because a card with three codes is confusing. If you need more, put the second one on the back."
        ]
      },
      {
        "id": "create",
        "heading": "Create and test",
        "paragraphs": [
          "Use the Qraftt vCard generator, fill in your details and download the code. Keep the data lean, because every extra field makes the pattern denser, and a dense code is harder to print small.",
          "Scan with two phones, check that the saved contact looks right and fix typos before printing."
        ]
      },
      {
        "id": "print",
        "heading": "Size, margins and paper",
        "paragraphs": [
          "About 2 to 2.5 centimetres square is a practical minimum for a business card, with a quiet border around it. Choose dark modules on a light background, and avoid gloss, foil and dark card stock behind the code.",
          "Ask your printer to print the code from a vector SVG file for crisp edges, and check a proof."
        ]
      },
      {
        "id": "design",
        "heading": "Design with the card",
        "paragraphs": [
          "Place the code where it will not be cut by trimming, and add a short line such as 'Scan to save my contact'. A small logo in the centre is fine if it is simple.",
          "Keep text such as your name and phone number on the card, so the code is a convenience and not the only way to reach you."
        ]
      },
      {
        "id": "compare",
        "heading": "vCard, website or profile: a quick comparison",
        "paragraphs": [
          "Each option asks something different of the person scanning. Decide what you want them to have done by the time they put the phone away."
        ],
        "table": {
          "caption": "What a business card code can open",
          "headers": [
            "Code",
            "Result of the scan",
            "Can you change it after printing?",
            "Pattern"
          ],
          "rows": [
            [
              "vCard",
              "Offers to save your contact details",
              "No, the details are inside the code",
              "Denser with every field"
            ],
            [
              "Your website",
              "Opens a page",
              "Yes, you can edit the page",
              "Simple with a short address"
            ],
            [
              "LinkedIn profile",
              "Opens your profile",
              "Yes, you can edit the profile",
              "Simple"
            ],
            [
              "Portfolio PDF",
              "Opens a document",
              "Yes, if the file keeps the same address",
              "Depends on the link length"
            ]
          ]
        }
      },
      {
        "id": "job-change",
        "heading": "If your details may change soon",
        "paragraphs": [
          "A vCard code is a poor choice when you are about to change phone number, employer or email. Link to a page on a domain you own and keep the details there. The card then stays useful after the change.",
          "For a team, agree on one layout and one type of code, then test every person's card separately. A mistake in one template is easy to miss when the cards look the same."
        ],
        "contextualLinks": [
          {
            "href": "/linkedin-qr-code-generator",
            "label": "Create a LinkedIn QR code",
            "description": "send people to a profile you can keep current."
          },
          {
            "href": "/vcard-qr-code-generator",
            "label": "Create a vCard QR code",
            "description": "let people save your details directly."
          }
        ]
      },
      {
        "id": "faq",
        "heading": "Quick answers",
        "paragraphs": [
          "Short answers to common questions about business card QR codes."
        ],
        "faqs": [
          {
            "question": "Is a QR code on a business card still professional?",
            "answer": "Yes, when it has a clear purpose and works reliably, many people find it convenient."
          },
          {
            "question": "Can I update the contact later?",
            "answer": "A static code keeps the details you entered. Reprint when your phone or email changes."
          },
          {
            "question": "How many details should I include?",
            "answer": "Name, phone, email and company are enough. More fields make the code harder to scan."
          },
          {
            "question": "Is it free?",
            "answer": "Yes. Qraftt creates the code for free with no account and no watermark."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://github.com/zxing/zxing/wiki/Barcode-Contents",
        "label": "ZXing — Barcode contents formats"
      },
      {
        "href": "https://www.qrcode.com/en/howto/trouble.html",
        "label": "DENSO WAVE — Troubleshooting QR Code reading"
      }
    ]
  }
} satisfies Record<"how-to-create-an-event-qr-code-for-invitations-and-rsvp" | "qr-codes-for-product-packaging-and-manuals" | "are-qr-codes-safe" | "wifi-qr-code-for-airbnb-and-guest-rooms" | "instagram-qr-code-for-business-profiles" | "facebook-qr-code-for-business-pages" | "youtube-qr-code-for-channels-and-videos" | "telegram-qr-code-for-channels-and-groups" | "paypal-qr-code-for-payment-requests" | "phone-number-qr-code-for-click-to-call" | "calendar-qr-code-for-adding-events" | "text-qr-code-for-short-notes-and-labels" | "amazon-qr-code-for-product-and-wishlist-links" | "wedding-qr-code-for-rsvp-and-guest-photos" | "qr-code-for-real-estate-signs-and-listings" | "qr-code-for-business-cards", BlogArticle>;
