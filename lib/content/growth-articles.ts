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
  }
} satisfies Record<"how-to-create-an-event-qr-code-for-invitations-and-rsvp" | "qr-codes-for-product-packaging-and-manuals" | "are-qr-codes-safe" | "wifi-qr-code-for-airbnb-and-guest-rooms" | "instagram-qr-code-for-business-profiles", BlogArticle>;
