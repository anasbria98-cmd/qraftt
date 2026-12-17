import type { BlogArticle } from "./articles";

/** Original guides for distinct QR use cases, with source-backed platform guidance. */
export const decemberGuides = {
  "discord-qr-code-for-community-events": {
    "slug": "discord-qr-code-for-community-events",
    "title": "How to Make a Discord QR Code for Community Events",
    "description": "Create a Discord invite QR for a meetup, club or community event. Check invite permissions, expiry, onboarding and printed signs.",
    "excerpt": "Create a Discord invite QR for a meetup, club or community event. Check invite permissions, expiry, onboarding and printed signs.",
    "image": {
      "alt": "Illustration of discord community invite and a labeled QR code on a card",
      "width": 1200,
      "height": 630,
      "src": "/images/blog/discord-qr-code-for-community-events.svg"
    },
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "readingMinutes": 4,
    "generators": [
      {
        "href": "/discord-qr-code-generator",
        "label": "Create a DISCORD QR code",
        "description": "Generate a static QR code for the destination described here."
      },
      {
        "href": "/telegram-qr-code-generator",
        "label": "Explore telegram QR codes",
        "description": "Use an adjacent QR format if it better fits your intended action."
      },
      {
        "href": "/event-qr-code-generator",
        "label": "Explore event QR codes",
        "description": "Use an adjacent QR format if it better fits your intended action."
      }
    ],
    "sections": [
      {
        "id": "step-1",
        "heading": "Choose an invitation, not a private channel address",
        "paragraphs": [
          "If your goal is to help new members join a Discord community, encode an invitation that you have permission to distribute rather than a channel URL copied from inside the server. A channel URL may require existing membership and permissions. A public meetup flyer needs an onboarding path for someone who has never joined. Ask the server administrator which invitation should be shared, whether the audience needs moderation, and whether joining is appropriate for the event."
        ]
      },
      {
        "id": "step-2",
        "heading": "Check the invitation lifetime before printing",
        "paragraphs": [
          "Discord invites can have expiry times, use limits and other settings that depend on the server and the person creating them. Open the invitation settings and select a duration and usage policy appropriate for the event. A temporary invite is useful for a one-night gathering; for signage that will remain in place, agree on a longer-lived invitation or use a stable event landing page that you control. Do not promise permanent access just because the QR image itself has no expiry."
        ]
      },
      {
        "id": "step-3",
        "heading": "Create a static QR and review the destination",
        "paragraphs": [
          "Copy the intended Discord invite link and paste it into the Discord QR generator. Inspect the address shown in the preview workflow and check it against the invitation you selected. Choose a high-contrast design, download an SVG for a printed poster or a PNG for a slide, and label it with the server name and the action, such as Join the discussion. The QR stores the link, not the server membership or messages."
        ],
        "contextualLinks": [
          {
            "label": "Open the DISCORD QR generator",
            "href": "/discord-qr-code-generator",
            "description": "Create and export a static QR for this use case."
          }
        ]
      },
      {
        "id": "step-4",
        "heading": "Test as a first-time attendee",
        "paragraphs": [
          "Open the link on a phone that is not already a server member. Check whether the browser or installed Discord app shows the expected invitation, server name and join prompt. Make sure the audience can understand any account, verification or rules step. Ask an organizer to test a second device if possible. A member's logged-in phone can conceal access issues that a first-time guest will hit."
        ]
      },
      {
        "id": "step-5",
        "heading": "Plan how to retire the sign",
        "paragraphs": [
          "After a limited event, remove or cover printed invites that are no longer intended to circulate. Revoke the invitation in Discord if access should stop. A static QR has no remote editor; if you change the invite URL, update posters and documents. For recurring events, linking to a public organizer-controlled landing page can let you change the current invitation without replacing the QR."
        ]
      },
      {
        "id": "example",
        "heading": "Example: a club booth",
        "paragraphs": [
          "For a university club booth, create a public-facing invitation with moderator approval, display it near the registration desk, and ask one incoming visitor to test the join screen before the event opens. Keep a second small card with the organizer's public contact channel in case Discord is unavailable. If the booth runs several days, check the invitation at the beginning of each day and replace any visibly damaged sign.",
          "Before distributing printed material, leave a clear four-module margin around the QR pattern and test a proof at its intended size. Provide descriptive text next to the code so people can decide whether they want to open the destination."
        ]
      },
      {
        "id": "faq",
        "heading": "Frequently asked questions",
        "paragraphs": [
          "Qraftt creates static QR codes without requiring a paid plan or account. The destination's own permissions, availability, and device behavior remain separate from the image. The following answers clarify the limits of this workflow."
        ],
        "faqs": [
          {
            "question": "Can anyone join by scanning?",
            "answer": "Only if the invitation and server permissions allow it. Scanning opens the link; Discord controls membership."
          },
          {
            "question": "Will a Discord invitation QR expire?",
            "answer": "The static image does not expire; Discord's invitation can expire or be revoked."
          },
          {
            "question": "Can I replace the invite after printing?",
            "answer": "Only if your printed code points to a stable landing page you control. Otherwise export and distribute a new QR."
          }
        ]
      }
    ],
    "sources": [
      {
        "label": "Discord — Invites 101",
        "href": "https://support.discord.com/hc/en-us/articles/208866998-Invites-101"
      },
      {
        "label": "DENSO WAVE — QR Code dimensions and margins",
        "href": "https://www.qrcode.com/en/howto/code.html"
      }
    ]
  },
  "spotify-qr-code-for-playlists-and-events": {
    "slug": "spotify-qr-code-for-playlists-and-events",
    "title": "How to Share a Spotify Playlist with a Printable QR Code",
    "description": "Make a printable QR for a Spotify playlist, event soundtrack or album. Understand the difference from Spotify Codes and test access.",
    "excerpt": "Make a printable QR for a Spotify playlist, event soundtrack or album. Understand the difference from Spotify Codes and test access.",
    "image": {
      "alt": "Illustration of spotify playlist sharing and a labeled QR code on a card",
      "width": 1200,
      "height": 630,
      "src": "/images/blog/spotify-qr-code-for-playlists-and-events.svg"
    },
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "readingMinutes": 4,
    "generators": [
      {
        "href": "/spotify-qr-code-generator",
        "label": "Create a SPOTIFY QR code",
        "description": "Generate a static QR code for the destination described here."
      },
      {
        "href": "/audio-qr-code-generator",
        "label": "Explore audio QR codes",
        "description": "Use an adjacent QR format if it better fits your intended action."
      },
      {
        "href": "/event-qr-code-generator",
        "label": "Explore event QR codes",
        "description": "Use an adjacent QR format if it better fits your intended action."
      }
    ],
    "sections": [
      {
        "id": "step-1",
        "heading": "Use a playlist URL when you want a standard phone-camera QR",
        "paragraphs": [
          "A playlist QR is useful for a reception, a practice space or a printed playlist card. It points to the Spotify content URL, so people can open the destination through a phone camera and browser or the installed app. Spotify also has a distinct in-app code format; a regular square QR code uses a URL instead. Choose which experience best fits your audience and label the printed design accurately."
        ]
      },
      {
        "id": "step-2",
        "heading": "Choose the right playlist and sharing settings",
        "paragraphs": [
          "Open the playlist you want guests to hear, use the share action to obtain its link, and verify it opens the intended playlist rather than a search page or a track with the same title. If the playlist is meant for a public event, check the visibility and ownership settings before printing. Do not use a private collaboration invitation when the purpose is simply to allow listening. Keep track of who controls the playlist after the event."
        ]
      },
      {
        "id": "step-3",
        "heading": "Make the playlist card",
        "paragraphs": [
          "Paste the supported Spotify URL into Qraftt's Spotify QR generator. Choose a design suitable for your table card or event booklet, add a modest logo only if you have permission to use it, and export the symbol. Add a label such as Scan for the reception playlist and optionally print the playlist title and organizer name. A short readable label tells guests what they will open before they scan."
        ],
        "contextualLinks": [
          {
            "label": "Open the SPOTIFY QR generator",
            "href": "/spotify-qr-code-generator",
            "description": "Create and export a static QR for this use case."
          }
        ]
      },
      {
        "id": "step-4",
        "heading": "Test playback, not just the camera recognition",
        "paragraphs": [
          "Use a phone with Spotify installed and another device or browser session that is not logged in. Check that the playlist title is correct, the page opens and a listener can understand any playback or account requirements. On a printed sign, test the actual paper finish and lighting. A scan opens a destination and does not guarantee that music starts automatically or that every song is available in every region."
        ]
      },
      {
        "id": "step-5",
        "heading": "Keep the sharing address stable",
        "paragraphs": [
          "The static QR contains the playlist link. Editing the songs in the same playlist can preserve the printed sign if the public URL continues working; deleting the playlist, altering its access or using a different playlist URL can break it. Keep a record of the URL with your event assets. If you only control a separate MP3 file, choose a direct audio QR instead of representing it as a Spotify playlist."
        ]
      },
      {
        "id": "example",
        "heading": "Example: a wedding playlist",
        "paragraphs": [
          "For a reception playlist, prepare a card beside the guest book rather than placing the code on every table. Test both light and dark venue conditions. Include the playlist title and consider the listener's data connection if the venue lacks reliable WiFi. A code that opens a music platform is not a license to play music publicly; event organizers must handle any applicable permissions separately.",
          "Before distributing printed material, leave a clear four-module margin around the QR pattern and test a proof at its intended size. Provide descriptive text next to the code so people can decide whether they want to open the destination."
        ]
      },
      {
        "id": "faq",
        "heading": "Frequently asked questions",
        "paragraphs": [
          "Qraftt creates static QR codes without requiring a paid plan or account. The destination's own permissions, availability, and device behavior remain separate from the image. The following answers clarify the limits of this workflow."
        ],
        "faqs": [
          {
            "question": "Will scanning start music?",
            "answer": "No guarantee; Spotify and device settings determine playback and may require a tap or sign-in."
          },
          {
            "question": "Can I add songs after printing?",
            "answer": "Yes, if the same playlist remains accessible at its unchanged URL."
          },
          {
            "question": "Is this a Spotify Code?",
            "answer": "No, it is a standard QR containing a Spotify URL."
          }
        ]
      }
    ],
    "sources": [
      {
        "label": "Spotify — Share from Spotify",
        "href": "https://support.spotify.com/us/article/share-from-spotify/"
      },
      {
        "label": "DENSO WAVE — QR Code dimensions and margins",
        "href": "https://www.qrcode.com/en/howto/code.html"
      }
    ]
  },
  "google-sheets-qr-code-for-public-schedules": {
    "slug": "google-sheets-qr-code-for-public-schedules",
    "title": "How to Make a Google Sheets QR Code for Public Schedules",
    "description": "Share a read-only Google Sheets schedule with a printable QR code. Check permissions, mobile layout, and updates at a stable link.",
    "excerpt": "Share a read-only Google Sheets schedule with a printable QR code. Check permissions, mobile layout, and updates at a stable link.",
    "image": {
      "alt": "Illustration of public spreadsheet schedule and a labeled QR code on a card",
      "width": 1200,
      "height": 630,
      "src": "/images/blog/google-sheets-qr-code-for-public-schedules.svg"
    },
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "readingMinutes": 4,
    "generators": [
      {
        "href": "/spreadsheet-qr-code-generator",
        "label": "Create a SPREADSHEET QR code",
        "description": "Generate a static QR code for the destination described here."
      },
      {
        "href": "/google-docs-qr-code-generator",
        "label": "Explore google docs QR codes",
        "description": "Use an adjacent QR format if it better fits your intended action."
      },
      {
        "href": "/calendar-qr-code-generator",
        "label": "Explore calendar QR codes",
        "description": "Use an adjacent QR format if it better fits your intended action."
      }
    ],
    "sections": [
      {
        "id": "step-1",
        "heading": "Decide what the visitor needs to see",
        "paragraphs": [
          "A public schedule QR is suitable for a workshop timetable, club training rota or exhibition program when the organizers maintain a spreadsheet. Do not point a public QR at an internal workbook containing staff contact details, grades, private notes or customer records. Create a dedicated public-facing sheet containing only the information visitors need. If people need to submit data, use a separate form rather than sharing an editable schedule."
        ]
      },
      {
        "id": "step-2",
        "heading": "Share the intended sheet with suitable access",
        "paragraphs": [
          "Open the schedule and review its sharing settings. In Google Drive, link access and the Viewer, Commenter or Editor role affect what others can do. Give the intended audience only the access it needs; most public schedules need viewing, not editing. Organization policies may prevent public link access. Do not work around those policies. If necessary, ask an administrator to approve a public-facing copy."
        ]
      },
      {
        "id": "step-3",
        "heading": "Build the QR from the share link",
        "paragraphs": [
          "Copy the share URL from the public-facing spreadsheet and paste it into the Spreadsheet QR generator. If a workbook contains several tabs, verify that the address opens the intended tab on a phone. Export PNG for an announcement or SVG for a printed timetable. Add the schedule name and a clear label, such as Scan for today's timetable. Do not add access tokens or private credentials to the encoded address."
        ],
        "contextualLinks": [
          {
            "label": "Open the SPREADSHEET QR generator",
            "href": "/spreadsheet-qr-code-generator",
            "description": "Create and export a static QR for this use case."
          }
        ]
      },
      {
        "id": "step-4",
        "heading": "Test the small-screen experience",
        "paragraphs": [
          "Open the URL in a fresh browser session without your editor login. Make sure the correct data is visible, viewers cannot change the schedule, and the important rows are easy to read on a narrow screen. Keep columns short and consider a mobile-friendly page when a wide spreadsheet is hard to navigate. A QR code cannot fix an inaccessible document or a layout that requires visitors to zoom and scroll constantly."
        ]
      },
      {
        "id": "step-5",
        "heading": "Update the schedule without replacing the sign",
        "paragraphs": [
          "A static QR encodes the original URL, so changes to public data at that same address can be visible when the visitor opens it again. If you replace the spreadsheet with a different file or remove public access, the old printed code may no longer work. Maintain an owner who can make updates and record when the document was last reviewed. Remove old schedules rather than leaving conflicting information in several publicly accessible copies."
        ]
      },
      {
        "id": "example",
        "heading": "Example: a workshop timetable",
        "paragraphs": [
          "For a four-room workshop, make a simple public sheet with room, time and session columns rather than a spreadsheet of attendee registrations. At the entrance, show a printed board with the first session and a QR for the latest full schedule. Assign one editor the job of updating changes. When the schedule is replaced, ensure the existing address still displays the published version and that a visitor on mobile sees the same information.",
          "Before distributing printed material, leave a clear four-module margin around the QR pattern and test a proof at its intended size. Provide descriptive text next to the code so people can decide whether they want to open the destination."
        ]
      },
      {
        "id": "faq",
        "heading": "Frequently asked questions",
        "paragraphs": [
          "Qraftt creates static QR codes without requiring a paid plan or account. The destination's own permissions, availability, and device behavior remain separate from the image. The following answers clarify the limits of this workflow."
        ],
        "faqs": [
          {
            "question": "Can visitors edit the schedule?",
            "answer": "Only if you grant edit access; use Viewer for read-only schedules."
          },
          {
            "question": "Does the QR contain the spreadsheet?",
            "answer": "No, it encodes the link to the externally hosted document."
          },
          {
            "question": "Can I change the timetable later?",
            "answer": "Yes, when you edit the same accessible sheet at the same URL."
          }
        ]
      }
    ],
    "sources": [
      {
        "label": "Google Drive — Share and manage access",
        "href": "https://support.google.com/drive/answer/7166529"
      },
      {
        "label": "DENSO WAVE — QR Code dimensions and margins",
        "href": "https://www.qrcode.com/en/howto/code.html"
      }
    ]
  },
  "linkedin-qr-code-for-networking-cards": {
    "slug": "linkedin-qr-code-for-networking-cards",
    "title": "How to Put a LinkedIn QR Code on a Networking Card",
    "description": "Create a QR linking to your public LinkedIn profile, test visitor access and choose between LinkedIn and vCard on a printed card.",
    "excerpt": "Create a QR linking to your public LinkedIn profile, test visitor access and choose between LinkedIn and vCard on a printed card.",
    "image": {
      "alt": "Illustration of linkedin profile networking and a labeled QR code on a card",
      "width": 1200,
      "height": 630,
      "src": "/images/blog/linkedin-qr-code-for-networking-cards.svg"
    },
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "readingMinutes": 4,
    "generators": [
      {
        "href": "/linkedin-qr-code-generator",
        "label": "Create a LINKEDIN QR code",
        "description": "Generate a static QR code for the destination described here."
      },
      {
        "href": "/vcard-qr-code-generator",
        "label": "Explore vcard QR codes",
        "description": "Use an adjacent QR format if it better fits your intended action."
      },
      {
        "href": "/url-qr-code-generator",
        "label": "Explore url QR codes",
        "description": "Use an adjacent QR format if it better fits your intended action."
      }
    ],
    "sections": [
      {
        "id": "step-1",
        "heading": "Choose a profile rather than an entire contact record",
        "paragraphs": [
          "A LinkedIn QR code on a networking card helps someone find your professional profile, read your experience and choose to connect. It does not add your phone number to their contacts automatically. If you mainly want people to save your contact details offline, a vCard QR may be better. Decide whether a profile visit or a downloadable contact record is more useful for the people you meet."
        ]
      },
      {
        "id": "step-2",
        "heading": "Find the address you intend to share",
        "paragraphs": [
          "Review your LinkedIn public profile settings and copy its public profile URL. For a business booth, you might prefer a public company page instead. Open the selected address while signed out to see how much information is visible without an account. Do not use account settings, message inbox links or a private URL that works only because you are logged in. If the public profile is disabled, update the sharing plan before printing."
        ]
      },
      {
        "id": "step-3",
        "heading": "Create a card with one clear scan action",
        "paragraphs": [
          "Paste the profile URL into the LinkedIn QR generator and check the address. Consider using a small logo or a simple frame, but leave plenty of contrast between the dark modules and light background. Export a vector file for a professional printer if supported by your layout. Print your name and role beside the symbol so the card remains useful if a recipient does not scan it."
        ],
        "contextualLinks": [
          {
            "label": "Open the LINKEDIN QR generator",
            "href": "/linkedin-qr-code-generator",
            "description": "Create and export a static QR for this use case."
          }
        ]
      },
      {
        "id": "step-4",
        "heading": "Review the actual visitor journey",
        "paragraphs": [
          "Test the final card design with a phone camera from normal reading distance. Open the page in a mobile browser and check what the person sees when they are not signed into LinkedIn. If an account prompt appears, avoid describing the code as an instant connection. A helpful label is View my LinkedIn profile. If you are providing two codes, separate them visually and clearly distinguish the profile and contact-file actions."
        ]
      },
      {
        "id": "step-5",
        "heading": "Keep your URL stable as your career changes",
        "paragraphs": [
          "You can ordinarily update profile content without changing the public address. If you change your custom profile URL, disable public access or close the account, a static printed code may become outdated. Keep a copy of the original QR payload with your card design so you can compare it before ordering more. For a career portfolio you control, a stable personal landing page can be an alternative when you want more control over future destinations."
        ]
      },
      {
        "id": "example",
        "heading": "Example: a conference networking card",
        "paragraphs": [
          "A designer can print a card with their name, specialty and one LinkedIn profile QR beside a short portfolio URL. At a networking meeting, the card remains readable even if the recipient has weak data coverage. If a contact needs a phone number, a vCard on a separate clearly labeled card is an option. Test both files from a signed-out device rather than discovering during the conference that the profile is restricted.",
          "Before distributing printed material, leave a clear four-module margin around the QR pattern and test a proof at its intended size. Provide descriptive text next to the code so people can decide whether they want to open the destination."
        ]
      },
      {
        "id": "faq",
        "heading": "Frequently asked questions",
        "paragraphs": [
          "Qraftt creates static QR codes without requiring a paid plan or account. The destination's own permissions, availability, and device behavior remain separate from the image. The following answers clarify the limits of this workflow."
        ],
        "faqs": [
          {
            "question": "Does scanning send a connection request?",
            "answer": "No. It opens the link; the visitor decides whether to connect."
          },
          {
            "question": "Should I use LinkedIn or vCard?",
            "answer": "Use LinkedIn for a public professional profile and vCard for a contact record."
          },
          {
            "question": "Can I update my job title?",
            "answer": "Yes; the QR stays useful while the linked profile remains reachable at the same address."
          }
        ]
      }
    ],
    "sources": [
      {
        "label": "LinkedIn — Find your public profile URL",
        "href": "https://www.linkedin.com/help/linkedin/answer/a522735/find-your-linkedin-public-profile-url?lang=en"
      },
      {
        "label": "DENSO WAVE — QR Code dimensions and margins",
        "href": "https://www.qrcode.com/en/howto/code.html"
      }
    ]
  },
  "sms-qr-code-for-customer-support": {
    "slug": "sms-qr-code-for-customer-support",
    "title": "How to Make an SMS QR Code for Customer Support",
    "description": "Prepare a customer-support text message with an SMS QR code. Use an authorized phone number, short draft, and real-device tests.",
    "excerpt": "Prepare a customer-support text message with an SMS QR code. Use an authorized phone number, short draft, and real-device tests.",
    "image": {
      "alt": "Illustration of sms support draft and a labeled QR code on a card",
      "width": 1200,
      "height": 630,
      "src": "/images/blog/sms-qr-code-for-customer-support.svg"
    },
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "readingMinutes": 4,
    "generators": [
      {
        "href": "/sms-qr-code-generator",
        "label": "Create a SMS QR code",
        "description": "Generate a static QR code for the destination described here."
      },
      {
        "href": "/phone-qr-code-generator",
        "label": "Explore phone QR codes",
        "description": "Use an adjacent QR format if it better fits your intended action."
      },
      {
        "href": "/whatsapp-qr-code-generator",
        "label": "Explore whatsapp QR codes",
        "description": "Use an adjacent QR format if it better fits your intended action."
      }
    ],
    "sections": [
      {
        "id": "step-1",
        "heading": "Use SMS when a short message is the next step",
        "paragraphs": [
          "A support QR on a product label or service counter can prepare a text message that a visitor reviews before sending. This is different from a phone call code or a chat link to another messaging service. SMS can be useful when your support team monitors a business mobile number. Before making the sign, check that the number can receive texts and that someone is responsible for responding."
        ]
      },
      {
        "id": "step-2",
        "heading": "Choose the number and message",
        "paragraphs": [
          "Enter a valid number with the country calling code and confirm that it belongs to the intended support service. Write an optional short starter message, such as Hello, I need help with my order. Avoid embedding order details, passwords or private customer information in a publicly displayed code. A printed QR can be decoded by anyone, so leave any personal identifiers for the sender to provide when appropriate."
        ]
      },
      {
        "id": "step-3",
        "heading": "Generate the SMS draft QR",
        "paragraphs": [
          "Open the SMS QR generator and enter the phone number and starter text. Review the preview and export a static code in a suitable format. The encoded destination is an SMS URI, not a service that sends messages automatically. Label the sign Text customer support or Scan to draft a message. Put a readable fallback phone number beside the QR so people with an incompatible scanner still have an option."
        ],
        "contextualLinks": [
          {
            "label": "Open the SMS QR generator",
            "href": "/sms-qr-code-generator",
            "description": "Create and export a static QR for this use case."
          }
        ]
      },
      {
        "id": "step-4",
        "heading": "Test on multiple phones and networks",
        "paragraphs": [
          "A compatible phone may open its messaging app with the number and message filled in. Test on representative Android and iPhone devices because scanning and SMS-link handling vary. Check special characters, the full phone number and the draft text before sending anything. A QR scan does not deliver a text, and the user's normal messaging charges, network access and app settings may still apply."
        ]
      },
      {
        "id": "step-5",
        "heading": "Maintain a useful support channel",
        "paragraphs": [
          "When the support number or starter message changes, generate a replacement QR and update signs or documentation. A printed SMS QR is static and cannot report whether a text was sent. Measure actual support demand using your existing authorized support workflow, not the QR image. If you need a changing contact destination, consider a public support page under a stable URL with the current contact options."
        ]
      },
      {
        "id": "example",
        "heading": "Example: a repair counter",
        "paragraphs": [
          "A small electronics repair shop could display a QR reading Text our repair team and a visible business number. Its starter message can simply ask for help with a repair. The visitor can add the relevant device information after checking the recipient. Avoid a long message with identifiers prefilled for everyone. Check that staff monitor the number during opening hours and display another contact option if texts are not monitored.",
          "Before distributing printed material, leave a clear four-module margin around the QR pattern and test a proof at its intended size. Provide descriptive text next to the code so people can decide whether they want to open the destination."
        ]
      },
      {
        "id": "faq",
        "heading": "Frequently asked questions",
        "paragraphs": [
          "Qraftt creates static QR codes without requiring a paid plan or account. The destination's own permissions, availability, and device behavior remain separate from the image. The following answers clarify the limits of this workflow."
        ],
        "faqs": [
          {
            "question": "Does the QR send a text silently?",
            "answer": "No. A compatible device opens a draft that the visitor reviews and sends."
          },
          {
            "question": "Can I include the customer's order number?",
            "answer": "Avoid encoding private identifiers on public material; let each customer enter appropriate details."
          },
          {
            "question": "Could regular SMS charges apply?",
            "answer": "Yes, depending on the visitor's carrier and messaging plan."
          }
        ]
      }
    ],
    "sources": [
      {
        "label": "RFC 5724 — The sms URI scheme",
        "href": "https://www.rfc-editor.org/rfc/rfc5724.html"
      },
      {
        "label": "DENSO WAVE — QR Code dimensions and margins",
        "href": "https://www.qrcode.com/en/howto/code.html"
      }
    ]
  },
  "email-qr-code-for-feedback-and-enquiries": {
    "slug": "email-qr-code-for-feedback-and-enquiries",
    "title": "How to Create an Email QR Code for Feedback and Enquiries",
    "description": "Create an email QR that opens a draft with the right address, subject and optional body. Learn labels, privacy and device testing.",
    "excerpt": "Create an email QR that opens a draft with the right address, subject and optional body. Learn labels, privacy and device testing.",
    "image": {
      "alt": "Illustration of email feedback draft and a labeled QR code on a card",
      "width": 1200,
      "height": 630,
      "src": "/images/blog/email-qr-code-for-feedback-and-enquiries.svg"
    },
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "readingMinutes": 4,
    "generators": [
      {
        "href": "/email-qr-code-generator",
        "label": "Create a EMAIL QR code",
        "description": "Generate a static QR code for the destination described here."
      },
      {
        "href": "/sms-qr-code-generator",
        "label": "Explore sms QR codes",
        "description": "Use an adjacent QR format if it better fits your intended action."
      },
      {
        "href": "/url-qr-code-generator",
        "label": "Explore url QR codes",
        "description": "Use an adjacent QR format if it better fits your intended action."
      }
    ],
    "sections": [
      {
        "id": "step-1",
        "heading": "Choose email rather than a form",
        "paragraphs": [
          "An email QR can help a customer begin a feedback message, request information or contact an exhibitor after a meeting. It is most useful when the recipient has a monitored business mailbox and expects free-form questions. A form may be more appropriate if you need required fields, consent records or structured responses. An email QR does not itself collect submissions or provide a reporting dashboard."
        ]
      },
      {
        "id": "step-2",
        "heading": "Write an appropriate public destination",
        "paragraphs": [
          "Use an authorized address such as a support mailbox rather than a private personal inbox. Consider a subject line that makes it easier to route messages, for example Product feedback or Exhibition enquiry. Keep a prefilled message short and optional; the visitor should be able to review and edit it. Avoid putting personal or confidential data into the subject or body of a code distributed publicly."
        ]
      },
      {
        "id": "step-3",
        "heading": "Export a clearly labeled QR code",
        "paragraphs": [
          "Enter the recipient, optional subject and optional body in the Email QR generator. The QR encodes a mailto destination which a compatible email application can interpret. Choose a contrast-safe design and export an appropriate file for your receipt, card or poster. Include a plain-text fallback address and label it Email your feedback so people understand that the scan will open their email client rather than send a message."
        ],
        "contextualLinks": [
          {
            "label": "Open the EMAIL QR generator",
            "href": "/email-qr-code-generator",
            "description": "Create and export a static QR for this use case."
          }
        ]
      },
      {
        "id": "step-4",
        "heading": "Check the result on a real device",
        "paragraphs": [
          "Try the QR on devices with a configured mail app, and try another device that uses webmail or has no mail app set up. Check that spaces, punctuation, subject and recipient are correct. Never assume a message is sent merely because a camera recognized the QR. If a recipient reports an issue, test the encoded address and the device's mail handler separately to locate the problem."
        ]
      },
      {
        "id": "step-5",
        "heading": "Keep feedback handling consistent",
        "paragraphs": [
          "Make sure messages arrive at a mailbox that your team regularly checks and publish realistic expectations for response time. If the address changes, replace affected static codes. If a long-running print campaign needs an evolving contact option, use a stable contact page that you control instead. Keep a readable address on the printed material to make feedback possible for people who cannot use the QR."
        ]
      },
      {
        "id": "example",
        "heading": "Example: an exhibition feedback card",
        "paragraphs": [
          "At an exhibition, the organizer could label the sign Send feedback by email and prepare a short subject such as Exhibition feedback. Visitors can compose their own comments and add relevant context. A printed address also makes the action understandable for visitors without a configured mail client. If feedback must include a rating, a consent question or mandatory fields, link to a suitable form instead of assuming an email draft enforces them.",
          "Before distributing printed material, leave a clear four-module margin around the QR pattern and test a proof at its intended size. Provide descriptive text next to the code so people can decide whether they want to open the destination."
        ]
      },
      {
        "id": "faq",
        "heading": "Frequently asked questions",
        "paragraphs": [
          "Qraftt creates static QR codes without requiring a paid plan or account. The destination's own permissions, availability, and device behavior remain separate from the image. The following answers clarify the limits of this workflow."
        ],
        "faqs": [
          {
            "question": "Will scanning send an email?",
            "answer": "No. It opens a draft on compatible devices; the sender must review and send it."
          },
          {
            "question": "Can I fill in the subject?",
            "answer": "Yes, add an optional subject and short starter body."
          },
          {
            "question": "Does Qraftt store feedback messages?",
            "answer": "No. The QR prepares an email draft; the chosen mail service handles any message the visitor sends."
          }
        ]
      }
    ],
    "sources": [
      {
        "label": "RFC 6068 — The mailto URI scheme",
        "href": "https://www.rfc-editor.org/rfc/rfc6068.html"
      },
      {
        "label": "DENSO WAVE — QR Code dimensions and margins",
        "href": "https://www.qrcode.com/en/howto/code.html"
      }
    ]
  },
  "app-store-qr-code-for-app-launch-posters": {
    "slug": "app-store-qr-code-for-app-launch-posters",
    "title": "How to Make App Store and Google Play QR Codes for Launch Posters",
    "description": "Create separate Apple App Store and Google Play QR codes for app launch materials, or link to one stable device-aware landing page.",
    "excerpt": "Create separate Apple App Store and Google Play QR codes for app launch materials, or link to one stable device-aware landing page.",
    "image": {
      "alt": "Illustration of app launch download links and a labeled QR code on a card",
      "width": 1200,
      "height": 630,
      "src": "/images/blog/app-store-qr-code-for-app-launch-posters.svg"
    },
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "readingMinutes": 4,
    "generators": [
      {
        "href": "/app-store-qr-code-generator",
        "label": "Create a APP-STORE QR code",
        "description": "Generate a static QR code for the destination described here."
      },
      {
        "href": "/url-qr-code-generator",
        "label": "Explore url QR codes",
        "description": "Use an adjacent QR format if it better fits your intended action."
      },
      {
        "href": "/youtube-qr-code-generator",
        "label": "Explore youtube QR codes",
        "description": "Use an adjacent QR format if it better fits your intended action."
      }
    ],
    "sections": [
      {
        "id": "step-1",
        "heading": "Pick the right store destination",
        "paragraphs": [
          "An app launch poster can include a QR that opens the official store listing for installation. Apple and Google Play use different listing addresses, and one direct static store QR will not automatically select both stores. Choose separate codes with clear platform labels, or publish a single stable landing page under your control that offers both official store links to visitors."
        ]
      },
      {
        "id": "step-2",
        "heading": "Check the listing before printing",
        "paragraphs": [
          "Copy the actual public listing URL from the store or developer marketing tools. Verify the app name, publisher, logo and release availability. Do not use a private developer console, unpublished testing link or an unrelated app with a matching name. If the app is not available in every region, be accurate about that limitation and consider a landing page with a short explanation of supported devices."
        ]
      },
      {
        "id": "step-3",
        "heading": "Set up a poster that makes the choice obvious",
        "paragraphs": [
          "Paste the public Apple or Google Play URL into the App Store QR generator. Export one code per destination and position them under readable Apple App Store and Google Play labels, or encode your own public app landing page in the URL generator. Use store badges in accordance with their official brand guidelines. Do not make the QR image itself look like a store badge or imply platform endorsement."
        ],
        "contextualLinks": [
          {
            "label": "Open the APP-STORE QR generator",
            "href": "/app-store-qr-code-generator",
            "description": "Create and export a static QR for this use case."
          }
        ]
      },
      {
        "id": "step-4",
        "heading": "Test the two platforms separately",
        "paragraphs": [
          "Scan Apple links from an iPhone and Google Play links from an Android device, then check a browser on a second device. Verify the displayed app and publisher. Test the final printed proof under typical lighting rather than only the high-resolution file on a computer. A scan can open the store page but does not install an app automatically; the device, account and visitor determine the next step."
        ]
      },
      {
        "id": "step-5",
        "heading": "Plan for listing changes",
        "paragraphs": [
          "Keeping a store listing live at its unchanged URL allows the printed static QR to continue pointing there while the app is updated. If distribution changes or a listing is removed, the original code may stop leading visitors to an installation. Keep a record of which poster points where. For a campaign that will run for months, a stable landing page may let you update the store options without discarding printed posters."
        ]
      },
      {
        "id": "example",
        "heading": "Example: a cross-platform conference poster",
        "paragraphs": [
          "A team promoting a new event app can print one code for iPhone and one for Android, separated by readable text. Each code needs enough surrounding space for one scan at a time. For smaller badges, use the team's public download page instead so visitors can choose their platform there. In both cases test the official listing on a phone from the intended audience before ordering a large print run.",
          "Before distributing printed material, leave a clear four-module margin around the QR pattern and test a proof at its intended size. Provide descriptive text next to the code so people can decide whether they want to open the destination."
        ]
      },
      {
        "id": "faq",
        "heading": "Frequently asked questions",
        "paragraphs": [
          "Qraftt creates static QR codes without requiring a paid plan or account. The destination's own permissions, availability, and device behavior remain separate from the image. The following answers clarify the limits of this workflow."
        ],
        "faqs": [
          {
            "question": "Can a standard static QR choose a store by phone type?",
            "answer": "Not on its own. Use a device-aware page that you maintain, or publish two clearly labeled QR codes."
          },
          {
            "question": "Does scanning install the app?",
            "answer": "No, it opens a listing or page; the visitor chooses whether to install."
          },
          {
            "question": "Can I link to an app not yet released?",
            "answer": "Only if there is an appropriate accessible public destination and the poster describes its availability accurately."
          }
        ]
      }
    ],
    "sources": [
      {
        "label": "Apple Developer — Promoting your apps",
        "href": "https://developer.apple.com/app-store/promote/"
      },
      {
        "label": "DENSO WAVE — QR Code dimensions and margins",
        "href": "https://www.qrcode.com/en/howto/code.html"
      },
      {
        "label": "Android Developers — Linking to Google Play",
        "href": "https://developer.android.com/distribute/marketing-tools/linking-to-google-play"
      }
    ]
  },
  "google-docs-qr-code-for-training-handouts": {
    "slug": "google-docs-qr-code-for-training-handouts",
    "title": "How to Share a Google Docs Training Handout with a QR Code",
    "description": "Use a Google Docs QR code to share a training handout, workshop notes or public instructions with the right document access.",
    "excerpt": "Use a Google Docs QR code to share a training handout, workshop notes or public instructions with the right document access.",
    "image": {
      "alt": "Illustration of training handout access and a labeled QR code on a card",
      "width": 1200,
      "height": 630,
      "src": "/images/blog/google-docs-qr-code-for-training-handouts.svg"
    },
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "readingMinutes": 4,
    "generators": [
      {
        "href": "/google-docs-qr-code-generator",
        "label": "Create a GOOGLE-DOCS QR code",
        "description": "Generate a static QR code for the destination described here."
      },
      {
        "href": "/pdf-qr-code-generator",
        "label": "Explore pdf QR codes",
        "description": "Use an adjacent QR format if it better fits your intended action."
      },
      {
        "href": "/google-forms-qr-code-generator",
        "label": "Explore google forms QR codes",
        "description": "Use an adjacent QR format if it better fits your intended action."
      }
    ],
    "sections": [
      {
        "id": "step-1",
        "heading": "Prepare a handout visitors are allowed to read",
        "paragraphs": [
          "A training room QR can help attendees open an updated handout without retyping a long document URL. First prepare a dedicated reader-facing document with clear headings and useful links. Remove draft notes, staff comments, contact lists and private files that should not be public. Decide whether attendees must sign in to your organization or whether an unrestricted handout is appropriate for the event."
        ]
      },
      {
        "id": "step-2",
        "heading": "Select the correct access method",
        "paragraphs": [
          "Google Docs offers sharing controls for individual accounts and link audiences, and certain documents can be published to the web. Choose a method approved by your organization and appropriate to the information. Do not assume that a file you can open is accessible to an attendee. If permission is restricted, provide instructions for authorized access rather than exposing the document through a public link."
        ]
      },
      {
        "id": "step-3",
        "heading": "Generate the handout code",
        "paragraphs": [
          "Copy the public or intended reader link and paste it into the Google Docs QR generator. Check that the code points to the correct document, not an editable workspace link or a private file-management page. Export a PNG for slides or a vector file for printed signs. Add a clear label, such as Workshop handout and the session name, with a readable fallback address where practical."
        ],
        "contextualLinks": [
          {
            "label": "Open the GOOGLE-DOCS QR generator",
            "href": "/google-docs-qr-code-generator",
            "description": "Create and export a static QR for this use case."
          }
        ]
      },
      {
        "id": "step-4",
        "heading": "Try an attendee's device",
        "paragraphs": [
          "Open the link without using your own editor account to check whether the expected document and access level appear. Test a mobile-sized screen and ensure important instructions are not hidden in wide tables or images containing unreadable text. If you also provide a PDF download, make the two options clear. A QR code neither bypasses a login requirement nor downloads the document automatically on every phone."
        ]
      },
      {
        "id": "step-5",
        "heading": "Keep updates and version history deliberate",
        "paragraphs": [
          "If you update the same document at the same accessible link, the existing static QR still points to that address. Review changes before a session so the public handout remains correct. If you duplicate the document for another cohort or change its permissions, verify the old printed code again. Remove old posters where different versions could confuse attendees, and keep a record of the public document owner."
        ]
      },
      {
        "id": "example",
        "heading": "Example: a training workshop",
        "paragraphs": [
          "A trainer can keep instructions in a dedicated reader-facing document and put the QR beside the workshop title on a slide. Attendees scan the same handout at the start of each session. If the trainer wants written responses, a second clearly identified link to a form avoids giving editing access to the handout. Review the accessible copy after updating instructions and avoid exposing presenter notes or participant information.",
          "Before distributing printed material, leave a clear four-module margin around the QR pattern and test a proof at its intended size. Provide descriptive text next to the code so people can decide whether they want to open the destination."
        ]
      },
      {
        "id": "faq",
        "heading": "Frequently asked questions",
        "paragraphs": [
          "Qraftt creates static QR codes without requiring a paid plan or account. The destination's own permissions, availability, and device behavior remain separate from the image. The following answers clarify the limits of this workflow."
        ],
        "faqs": [
          {
            "question": "Can attendees edit the handout?",
            "answer": "Only when you grant editing permissions. Read-only access is normally suitable for a handout."
          },
          {
            "question": "Can I change a handout after printing?",
            "answer": "You can update content at the same URL while its access stays appropriate."
          },
          {
            "question": "Does Qraftt host my document?",
            "answer": "No. The static QR encodes the external document link."
          }
        ]
      }
    ],
    "sources": [
      {
        "label": "Google Docs Editors — Publish files to the web",
        "href": "https://support.google.com/docs/answer/183965"
      },
      {
        "label": "DENSO WAVE — QR Code dimensions and margins",
        "href": "https://www.qrcode.com/en/howto/code.html"
      }
    ]
  },
  "snapchat-qr-code-for-public-content": {
    "slug": "snapchat-qr-code-for-public-content",
    "title": "How to Share Public Snapchat Content with a Standard QR Code",
    "description": "Turn an authorized public Snapchat content link into a standard QR code for print, and check the viewer's access before distributing it.",
    "excerpt": "Turn an authorized public Snapchat content link into a standard QR code for print, and check the viewer's access before distributing it.",
    "image": {
      "alt": "Illustration of snapchat public content link and a labeled QR code on a card",
      "width": 1200,
      "height": 630,
      "src": "/images/blog/snapchat-qr-code-for-public-content.svg"
    },
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "readingMinutes": 4,
    "generators": [
      {
        "href": "/snapchat-qr-code-generator",
        "label": "Create a SNAPCHAT QR code",
        "description": "Generate a static QR code for the destination described here."
      },
      {
        "href": "/instagram-qr-code-generator",
        "label": "Explore instagram QR codes",
        "description": "Use an adjacent QR format if it better fits your intended action."
      },
      {
        "href": "/tiktok-qr-code-generator",
        "label": "Explore tiktok QR codes",
        "description": "Use an adjacent QR format if it better fits your intended action."
      }
    ],
    "sections": [
      {
        "id": "step-1",
        "heading": "Choose content suitable for public distribution",
        "paragraphs": [
          "A standard QR code can be useful if your public Snapchat content is meant to be discovered from an event card or creator's poster. Unlike Snapchat's branded in-app codes, a normal QR symbol is based on a shareable address and can be read by mainstream phone cameras. Make sure you are permitted to distribute the selected content, and avoid exposing personal or restricted material on a sign that anyone can photograph."
        ]
      },
      {
        "id": "step-2",
        "heading": "Get a link that Snapchat allows others to open",
        "paragraphs": [
          "Use the supported sharing option for the content you want to distribute and copy a public link when one is available. Not everything inside an app has an appropriate public destination. For a creator campaign, confirm whether you want visitors to view particular content or discover a public account. Check the destination directly rather than guessing a link from a name or attempting to share content that has not been made available."
        ]
      },
      {
        "id": "step-3",
        "heading": "Make the printed QR code",
        "paragraphs": [
          "Paste the supported Snapchat address into the Snapchat QR generator. Check that the preview uses the URL intended for your campaign, choose a tidy design, and download a printable file. Use a caption that identifies the specific action, such as View our public Snap content. Do not call your custom symbol an official Snapcode or imply that it was issued or endorsed by Snapchat."
        ],
        "contextualLinks": [
          {
            "label": "Open the SNAPCHAT QR generator",
            "href": "/snapchat-qr-code-generator",
            "description": "Create and export a static QR for this use case."
          }
        ]
      },
      {
        "id": "step-4",
        "heading": "Check access outside your own account",
        "paragraphs": [
          "Try the link using another phone or a browser not signed into your account. Confirm that the intended public content appears or that any app/account prompt is understandable to the visitor. Some content can be time-limited or removed. When printing for an event, test the code close to the date it will be used, not just weeks earlier when you designed the poster."
        ]
      },
      {
        "id": "step-5",
        "heading": "Retire or replace expired destinations",
        "paragraphs": [
          "The QR pattern itself is static, but Snapchat controls availability of the shared destination. If a shared link stops working or content is withdrawn, remove the printed code or create a new one for the intended address. For a long-term creator card, consider a stable page that you control with links to current public channels. This helps avoid printing a sign that relies on one short-lived item."
        ]
      },
      {
        "id": "example",
        "heading": "Example: a community pop-up",
        "paragraphs": [
          "At a short-lived creator pop-up, a QR for one public item can sit beside a display explaining what visitors will see. Check the link on the morning of the event and again if the content was removed or modified. If the same sign will be used at another venue months later, use a long-term public creator landing page instead. People should have a readable name or address as a fallback.",
          "Before distributing printed material, leave a clear four-module margin around the QR pattern and test a proof at its intended size. Provide descriptive text next to the code so people can decide whether they want to open the destination."
        ]
      },
      {
        "id": "faq",
        "heading": "Frequently asked questions",
        "paragraphs": [
          "Qraftt creates static QR codes without requiring a paid plan or account. The destination's own permissions, availability, and device behavior remain separate from the image. The following answers clarify the limits of this workflow."
        ],
        "faqs": [
          {
            "question": "Is this the same as a Snapcode?",
            "answer": "No. It is a standard QR encoding a public Snapchat link."
          },
          {
            "question": "Does scanning reveal private content?",
            "answer": "No. Snapchat's access and sharing rules still apply."
          },
          {
            "question": "Can the content expire?",
            "answer": "Yes. A destination can become unavailable even while the static QR image remains readable."
          }
        ]
      }
    ],
    "sources": [
      {
        "label": "Snapchat Support — Sharing content",
        "href": "https://help.snapchat.com/hc/en-gb/articles/44902813459732-How-do-I-share-content-from-Snapchat"
      },
      {
        "label": "DENSO WAVE — QR Code dimensions and margins",
        "href": "https://www.qrcode.com/en/howto/code.html"
      }
    ]
  },
  "tiktok-qr-code-for-creator-media-kits": {
    "slug": "tiktok-qr-code-for-creator-media-kits",
    "title": "How to Make a TikTok QR Code for Creator Media Kits",
    "description": "Make a public TikTok profile or video QR for creator cards and media kits. Choose a stable destination and test visibility outside your account.",
    "excerpt": "Make a public TikTok profile or video QR for creator cards and media kits. Choose a stable destination and test visibility outside your account.",
    "image": {
      "alt": "Illustration of creator profile and video links and a labeled QR code on a card",
      "width": 1200,
      "height": 630,
      "src": "/images/blog/tiktok-qr-code-for-creator-media-kits.svg"
    },
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "readingMinutes": 4,
    "generators": [
      {
        "href": "/tiktok-qr-code-generator",
        "label": "Create a TIKTOK QR code",
        "description": "Generate a static QR code for the destination described here."
      },
      {
        "href": "/instagram-qr-code-generator",
        "label": "Explore instagram QR codes",
        "description": "Use an adjacent QR format if it better fits your intended action."
      },
      {
        "href": "/youtube-qr-code-generator",
        "label": "Explore youtube QR codes",
        "description": "Use an adjacent QR format if it better fits your intended action."
      }
    ],
    "sections": [
      {
        "id": "step-1",
        "heading": "Choose a creator profile or a specific video",
        "paragraphs": [
          "A media-kit QR lets someone looking at a printed pitch or event badge open relevant public content on their phone. A creator profile is usually better for long-lived material because it can show recent work, while a specific video is appropriate for a campaign case study or portfolio example. Decide what the visitor should see first, and use a descriptive label rather than asking them to guess which content the QR opens."
        ]
      },
      {
        "id": "step-2",
        "heading": "Verify that the linked content is public",
        "paragraphs": [
          "Copy the intended link using the platform's sharing options. Review the visibility of the profile or post and check whether your audience can actually open it from another device. If you are linking to someone else's work, make sure your use is appropriate and do not imply it is your own. The ability to share a link does not give you rights to download or republish the video itself."
        ]
      },
      {
        "id": "step-3",
        "heading": "Create a QR for the media kit",
        "paragraphs": [
          "Use the TikTok QR generator with the supported public profile or video URL, then preview a clear high-contrast design and export a PNG or SVG. Put the creator name and a label like View my latest work next to the code. A short readable profile reference is helpful when the document is viewed on a phone that cannot easily scan its own screen."
        ],
        "contextualLinks": [
          {
            "label": "Open the TIKTOK QR generator",
            "href": "/tiktok-qr-code-generator",
            "description": "Create and export a static QR for this use case."
          }
        ]
      },
      {
        "id": "step-4",
        "heading": "Run a visitor test",
        "paragraphs": [
          "Scan the code on a different device or open the address in a logged-out browser. Check that it reaches the correct creator or video and does not land on a private or deleted page. Test the final PDF and, if you intend to print, the physical proof. Automatic app opening and account requirements can vary, so describe the outcome as opening a public TikTok link rather than guaranteeing playback."
        ]
      },
      {
        "id": "step-5",
        "heading": "Keep the media kit current",
        "paragraphs": [
          "A static QR encodes the original address. If the creator handle changes, the post is removed or privacy settings no longer allow access, the QR might not lead to the intended content. Review the link before distributing a new version of the media kit. A stable portfolio page under your own control can serve as a long-term hub with current social links and can be shared using a URL QR."
        ]
      },
      {
        "id": "example",
        "heading": "Example: an agency showcase",
        "paragraphs": [
          "For a small agency, a media-kit PDF can include a code pointing to a public profile or a specific portfolio example. Label the QR by project name so a potential client knows what to expect. If a video is no longer relevant, update the digital PDF or the controlled portfolio landing page before printing another batch. Keep the actual creator name and the public link visible, particularly in a PDF intended for viewing on a mobile device.",
          "Before distributing printed material, leave a clear four-module margin around the QR pattern and test a proof at its intended size. Provide descriptive text next to the code so people can decide whether they want to open the destination."
        ]
      },
      {
        "id": "faq",
        "heading": "Frequently asked questions",
        "paragraphs": [
          "Qraftt creates static QR codes without requiring a paid plan or account. The destination's own permissions, availability, and device behavior remain separate from the image. The following answers clarify the limits of this workflow."
        ],
        "faqs": [
          {
            "question": "Can I make a QR for a video or a profile?",
            "answer": "Yes, use a supported public TikTok address for the intended destination."
          },
          {
            "question": "Does the QR download the video?",
            "answer": "No. It opens the link and does not download or republish the video."
          },
          {
            "question": "Can I change the linked profile after printing?",
            "answer": "A static code cannot be remotely edited; replace it or use an unchanged landing page you control."
          }
        ]
      }
    ],
    "sources": [
      {
        "label": "TikTok — Post download and link sharing settings",
        "href": "https://support.tiktok.com/en/account-and-privacy/account-privacy-settings/video-downloads"
      },
      {
        "label": "DENSO WAVE — QR Code dimensions and margins",
        "href": "https://www.qrcode.com/en/howto/code.html"
      }
    ]
  }
} as const satisfies Record<string, BlogArticle>;
