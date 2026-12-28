import type { BlogArticle } from "./articles";

// Original guides based on observed competitor search topics, not copied text.
export const competitorArticles = {
  "printable-qr-code-png-vs-svg": {
    "slug": "printable-qr-code-png-vs-svg",
    "title": "Printable QR Codes: PNG vs SVG for Flyers, Labels and Signs",
    "description": "Choose the right QR code file format for printing and digital use. Compare PNG and SVG, preserve sharp edges and test a physical proof.",
    "excerpt": "A print production guide for choosing a QR code file format, handing artwork to a printer and avoiding blurry exports.",
    "image": {
      "src": "/images/blog/printable-qr-code-png-vs-svg.svg",
      "alt": "Illustration comparing a vector SVG file with a pixel-based PNG file for print artwork",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "readingMinutes": 3,
    "generators": [
      {
        "href": "/qr-code-generator",
        "label": "Free QR Code Generator",
        "description": "Create and customize a static QR code."
      },
      {
        "href": "/url-qr-code-generator",
        "label": "URL QR Code Generator",
        "description": "Encode a public web address."
      },
      {
        "href": "/pdf-qr-code-generator",
        "label": "PDF QR Code Generator",
        "description": "Encode a stable public PDF link."
      }
    ],
    "sections": [
      {
        "id": "choose-format",
        "heading": "Choose SVG or PNG before laying out the artwork",
        "paragraphs": [
          "For a printable QR code, use SVG when the code will be resized in a layout or sent to a professional printer that accepts vector artwork. PNG works well when the final pixel dimensions are known. Neither file format fixes a badly designed QR code: the destination, contrast and clear border still matter.",
          "Think about the output first. A small business card needs a different proof from a poster viewed at a distance. On a digital screen, a PNG can be convenient; a print designer can retain the SVG until the document is exported to the printer's requested format."
        ]
      },
      {
        "id": "compare-files",
        "heading": "What is the difference between PNG and SVG?",
        "paragraphs": [
          "A PNG records a grid of pixels. Enlarging a small PNG can introduce soft edges or interpolation artifacts. SVG describes the graphic using shapes that can be drawn at different sizes. A vector workflow therefore makes it easier to resize a QR symbol without losing the edges of its modules.",
          "A QR with raster artwork, such as a photo logo, may still contain raster components inside its SVG. Check the print design rather than assuming that the file extension alone guarantees perfect output. Send a standard unmodified code when the printer cannot reliably handle special effects."
        ]
      },
      {
        "id": "hand-off",
        "heading": "How to hand a QR code to a print shop",
        "paragraphs": [
          "Generate the code from the actual destination before you finalize the poster or label. Save the original file and provide the printer with the required physical size, background color and clear space. Keep an editable version of the artwork so a changed link can be replaced without reconstructing the entire design.",
          "For a raster-only workflow, ask the printer which resolution they expect for the intended material. For example, a 2-inch graphic at 300 pixels per inch needs 600 pixels on each side before any additional bleed or design area. This is an arithmetic example, not a universal minimum size for scanning."
        ]
      },
      {
        "id": "proof",
        "heading": "Check the printed proof, not just the exported file",
        "paragraphs": [
          "Print a sample at the final scale, on the same stock and with the same coating if possible. Keep the border clear and check the QR on two phones. A glossy reflection, folded panel or heavily textured paper can reduce readability even when your screen preview looks fine.",
          "Scan the destination itself: verify the correct page opens and its essential action works on mobile data. Put a short readable fallback link or instruction nearby so a visitor is not blocked if the camera cannot read it."
        ]
      },
      {
        "id": "archive",
        "heading": "Keep export files and destinations organized",
        "paragraphs": [
          "Name QR files by destination and artwork version rather than by a generic filename. Keep the original URL and date in your production notes. A static QR code will continue to contain that original value, so changing it in your layout requires replacing the QR artwork and rechecking every published version.",
          "For repeat campaigns, reuse the same verified link if the destination is unchanged; when the destination moves, generate a new symbol. Do not confuse file resolution with scan tracking or editability."
        ]
      },
      {
        "id": "faq",
        "heading": "Frequently asked questions",
        "paragraphs": [
          "These answers clarify what the code can do and what depends on the destination or scanning device."
        ],
        "faqs": [
          {
            "question": "Can I print a PNG QR code?",
            "answer": "Yes, if its resolution is suitable for the physical size and you test the final proof."
          },
          {
            "question": "Is SVG always better?",
            "answer": "It is useful for scalable artwork, but the print workflow, embedded raster assets and scan design also matter."
          },
          {
            "question": "Do I need a different QR for every print size?",
            "answer": "No. The same payload may be rendered at different sizes; test every final use."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types",
        "label": "MDN — Image format reference"
      },
      {
        "href": "https://www.qrcode.com/en/howto/code.html/index.html",
        "label": "DENSO WAVE — Determining QR code area"
      }
    ]
  },
  "turn-a-link-into-a-qr-code": {
    "slug": "turn-a-link-into-a-qr-code",
    "title": "How to Turn a Website Link into a QR Code for Free",
    "description": "Convert a website URL into a free static QR code. Learn how to choose a good link, handle redirects, print it and test access before sharing.",
    "excerpt": "A practical URL-to-QR workflow for websites, landing pages, booking forms and campaigns.",
    "image": {
      "src": "/images/blog/turn-a-link-into-a-qr-code.svg",
      "alt": "Illustration of a website URL being converted into a scannable square code",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "readingMinutes": 3,
    "generators": [
      {
        "href": "/url-qr-code-generator",
        "label": "URL QR Code Generator",
        "description": "Encode a public web address."
      },
      {
        "href": "/qr-code-generator",
        "label": "Free QR Code Generator",
        "description": "Create and customize a static QR code."
      },
      {
        "href": "/pdf-qr-code-generator",
        "label": "PDF QR Code Generator",
        "description": "Encode a stable public PDF link."
      }
    ],
    "sections": [
      {
        "id": "select",
        "heading": "Choose the link people should actually open",
        "paragraphs": [
          "To turn a link into a QR code, begin with the final public HTTPS address. A website homepage is helpful for broad discovery, but a specific mobile-friendly page is often more useful on a flyer or sign. A booking poster should open the booking page instead of asking visitors to navigate several menus.",
          "Copy the link from a signed-out browser or open it in a private window before encoding it. A preview, private dashboard or editing link may work for you while denying access to everyone else. If a product is not yet published, wait until the public page is ready."
        ]
      },
      {
        "id": "create",
        "heading": "Convert the URL into a static QR code",
        "paragraphs": [
          "Open Qraftt's URL generator, paste the complete website address and check the destination in the preview. Pick legible colors and an unobtrusive design. Download PNG for a document or SVG when the artwork needs to be resized for print.",
          "The downloaded QR stores the address itself rather than a Qraftt short link. A scan opens the URL on the visitor's device, so website permissions, redirects and server availability are controlled by the destination owner."
        ]
      },
      {
        "id": "url-choice",
        "heading": "Use a stable URL instead of an unnecessary redirect",
        "paragraphs": [
          "If you control the website, prefer a permanent page address that you can maintain. A shorter path usually makes the data simpler. Do not remove required query parameters or use a shortener that you cannot keep active. Some URLs deliberately redirect to the final page; verify both that the redirect works and that it lands in the right place.",
          "For a marketing campaign, analytics parameters can be part of the link when they are genuinely needed. They may make the symbol denser. Your website's analytics may record visits from that URL, but Qraftt does not count scans of the exported static QR code."
        ]
      },
      {
        "id": "examples",
        "heading": "Match the destination to where the QR is displayed",
        "paragraphs": [
          "A store window can link to opening hours or a reservation page. A product card can open detailed specifications. An exhibition poster can point to a registration form. The label near the QR should make the benefit obvious, for example 'View opening hours' rather than a vague 'Scan this'.",
          "Avoid forcing a mobile visitor to download an unnecessary app or log in before seeing basic public information. If a link genuinely requires membership, explain that before people scan."
        ]
      },
      {
        "id": "test",
        "heading": "Test on a real phone and plan changes",
        "paragraphs": [
          "Scan the downloaded file from another screen and check the URL shown by the phone. Then test a printed sample at its final size. Try mobile data rather than relying only on the network where the website was developed.",
          "If the same address remains active, the owner can update the content it serves without changing the printed QR. If the encoded address changes, the symbol itself cannot be edited; replace it with a new QR or maintain an appropriate redirect on infrastructure you control."
        ]
      },
      {
        "id": "faq",
        "heading": "Frequently asked questions",
        "paragraphs": [
          "These answers clarify what the code can do and what depends on the destination or scanning device."
        ],
        "faqs": [
          {
            "question": "Can I turn any website URL into a QR code?",
            "answer": "A public supported HTTPS address can be encoded; the page must remain accessible to the visitor."
          },
          {
            "question": "Is a link QR editable after printing?",
            "answer": "No. The encoded URL stays fixed; content at that URL can change independently."
          },
          {
            "question": "Do visitors need internet?",
            "answer": "They can decode the symbol offline, but loading a website requires a connection."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://www.qrcode.com/en/about/index.html",
        "label": "DENSO WAVE — QR Code features"
      },
      {
        "href": "https://www.qrcode.com/en/howto/code.html/index.html",
        "label": "DENSO WAVE — Determining QR code area"
      }
    ]
  },
  "how-to-scan-a-qr-code-on-your-phone": {
    "slug": "how-to-scan-a-qr-code-on-your-phone",
    "title": "How to Scan a QR Code on Your Own Phone (iPhone & Android)",
    "description": "Scan a QR code that is already on your own phone from a screenshot or photo, or use the camera on iPhone and Android. Clear steps and fixes.",
    "excerpt": "A device-first guide to scanning QR codes, recognizing a link and troubleshooting common camera problems.",
    "image": {
      "src": "/images/blog/how-to-scan-a-qr-code-on-your-phone.svg",
      "alt": "Illustration of a phone camera framing a QR code with a visible destination preview",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-28",
    "readingMinutes": 5,
    "generators": [
      {
        "href": "/qr-code-generator",
        "label": "Free QR Code Generator",
        "description": "Create and customize a static QR code."
      },
      {
        "href": "/url-qr-code-generator",
        "label": "URL QR Code Generator",
        "description": "Encode a public web address."
      },
      {
        "href": "/wifi-qr-code-generator",
        "label": "WiFi QR Code Generator",
        "description": "Share network credentials with a static code."
      }
    ],
    "sections": [
      {
        "id": "saved-image",
        "heading": "How to scan a QR code that is on your own phone",
        "paragraphs": [
          "If the QR code is already on your screen, for example in an email, a chat or a web page, you do not need a second phone. Take a screenshot, open it in your photo app and let the phone read the code from the image.",
          "These steps depend on the phone model and system version. If nothing is detected, show the code on screen and scan it with another phone or tablet. Some ticket or payment apps display codes that are meant to be scanned by someone else, not opened on your own phone.",
          "Keep the full square and its surrounding margin in the screenshot. A tight or low-resolution crop can remove parts of the symbol."
        ],
        "bullets": [
          "iPhone, from a screenshot: open the image in Photos, then touch and hold the QR code, or tap the Live Text icon and tap the code. Check the link that appears before opening it.",
          "Android, from a screenshot: open the image in Google Photos and tap Lens, then tap the result.",
          "Android, without a screenshot: on supported phones, hold the home button or navigation handle to start Circle to Search, then circle the code on the screen.",
          "Either phone: open the Google app, tap the Lens icon and choose the saved image.",
          "Any phone or computer: choose the screenshot in our free scanner. It reads the image on your device and shows the address before you open it."
        ],
        "contextualLinks": [
          {
            "description": "choose a screenshot and see what the code contains, with no app and no upload.",
            "href": "/qr-code-scanner",
            "label": "Scan a QR code from an image"
          }
        ]
      },
      {
        "id": "iphone",
        "heading": "Scan a QR code on an iPhone",
        "paragraphs": [
          "Open the Camera app in its normal photo mode and hold the entire code in view. When the phone recognizes the code, it offers a link or an appropriate action. Check the destination before tapping. You do not need to take a picture first.",
          "If you prefer a dedicated scanning view, use the Scan Code control in Control Center when available. Add that control if your device does not already show it. A phone may offer different actions for a WiFi code, contact card or plain URL."
        ]
      },
      {
        "id": "android",
        "heading": "Scan a QR code on Android",
        "paragraphs": [
          "Many Android phones, including recent Pixel phones, can recognize QR codes through the built-in camera. On a Pixel, camera scan suggestions need to be enabled. A dedicated scanner can also be available in Quick Settings. Other Android manufacturers organize these controls differently.",
          "If the normal camera does not show an action, try the phone's own QR reader or Google Lens where supported. A third-party scanner app is not automatically necessary, and you should review its permissions before installing one."
        ]
      },
      {
        "id": "check-link",
        "heading": "Check the result before following the link",
        "paragraphs": [
          "A visible QR pattern does not tell you that the destination is trustworthy. Look at the decoded URL, especially the domain, before opening it. If a public payment sticker looks altered or asks for unexpected account information, verify the service through a known official channel instead.",
          "Do not send sensitive QR screenshots to unknown online services: a code may contain a WiFi password, personal contact details or a private link. A scanner's ability to read data does not mean that the website it opens is reliable."
        ]
      },
      {
        "id": "troubleshooting",
        "heading": "What to do if scanning fails",
        "paragraphs": [
          "Move closer or farther away until the camera focuses on the whole code. Clean the lens if it is smudged and avoid direct glare from reflective surfaces. If printed, inspect for damage, missing border space or soft edges. Try a different phone to distinguish a camera setting problem from a damaged symbol.",
          "If the phone recognizes the pattern but the destination does not load, check internet access and the address rather than blaming the camera. Qraftt creates static QR codes; use your phone or our image scanner to read them."
        ],
        "contextualLinks": [
          {
            "description": "Create a static code with no signup and no expiration, then scan it with the steps above.",
            "href": "/qr-code-generator",
            "label": "Make your own free QR code"
          }
        ]
      },
      {
        "id": "faq",
        "heading": "Frequently asked questions",
        "paragraphs": [
          "These answers clarify what the code can do and what depends on the destination or scanning device."
        ],
        "faqs": [
          {
            "question": "Can I scan a QR code on my phone without another phone?",
            "answer": "Usually yes. Take a screenshot and open it in Photos on iPhone or with Google Lens on Android. The phone reads the code from the image."
          },
          {
            "question": "Do I need an app to scan a QR code?",
            "answer": "Usually not. Recent iPhone and many Android cameras read QR codes directly, and saved images can be read with built-in photo tools or Google Lens."
          },
          {
            "question": "Do I need to take a photo first?",
            "answer": "No. A compatible camera can identify the QR while it is in the frame."
          },
          {
            "question": "Can a code be scanned without a connection?",
            "answer": "Often yes for decoding; opening a website requires internet."
          },
          {
            "question": "Why does a scan open the wrong page?",
            "answer": "The encoded URL may be incorrect or redirect elsewhere; check the displayed destination."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://support.apple.com/en-mide/guide/iphone/iphe8bda8762/ios",
        "label": "Apple Support — Scan a QR code"
      },
      {
        "href": "https://support.google.com/pixelcamera/answer/16561572?hl=en",
        "label": "Google Pixel Camera Help — QR scanning"
      },
      {
        "href": "https://support.google.com/photos/answer/7539151?co=GENIE%3APlatform%3DAndroid&hl=en",
        "label": "Google Photos Help — Google Lens"
      }
    ]
  },
  "qr-code-for-an-image-or-photo": {
    "slug": "qr-code-for-an-image-or-photo",
    "title": "How to Turn an Image or Photo into a QR Code for Free",
    "description": "Turn a picture into a QR code in three steps: put the photo online, copy its public link and download a free code. Includes iPhone and gallery tips.",
    "excerpt": "Choose between an image link, a photo gallery and an optional logo without confusing the underlying QR payload.",
    "image": {
      "src": "/images/blog/qr-code-for-an-image-or-photo.svg",
      "alt": "Illustration comparing a public image destination with a logo placed inside a QR design",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-25",
    "readingMinutes": 4,
    "generators": [
      {
        "href": "/image-qr-code-generator",
        "label": "Image QR Code Generator",
        "description": "Link to a public image URL."
      },
      {
        "href": "/url-qr-code-generator",
        "label": "URL QR Code Generator",
        "description": "Encode a public web address."
      },
      {
        "href": "/qr-code-generator",
        "label": "Free QR Code Generator",
        "description": "Create and customize a static QR code."
      }
    ],
    "sections": [
      {
        "id": "quick-steps",
        "heading": "How to make a QR code for a picture in 3 steps",
        "paragraphs": [
          "A QR code cannot hold a normal photo, so it stores a link to the photo instead. That is why the picture must be online before you create the code. The same steps work on a phone or a computer."
        ],
        "bullets": [
          "Put the picture online on your website, a public album or another host, and set it so people with the link can view it.",
          "Copy the link. If it ends in .jpg, .png, .webp or .gif, use the Image generator. If it opens an album or a page, use the URL generator.",
          "Paste the link, download the QR code, and scan it with a phone that is not signed in to your account."
        ],
        "contextualLinks": [
          {
            "description": "Paste a direct link to one photo or picture file.",
            "href": "/image-qr-code-generator",
            "label": "Open the free image to QR code generator"
          },
          {
            "description": "Use this for a shared album, a gallery or any other web page.",
            "href": "/url-qr-code-generator",
            "label": "Open the URL QR code generator"
          }
        ]
      },
      {
        "id": "choose",
        "heading": "A photo QR code links to the photo",
        "paragraphs": [
          "A QR code for an image normally contains the address of that picture, not the image file itself. When someone scans the code, their phone opens the hosted image. That is different from placing a small logo in the middle of a QR design: the logo is decoration and the encoded destination remains whatever you entered.",
          "If the visitor should see several photos, captions or a download button, link to a public gallery page rather than a single file. If they only need to open one picture, a stable public direct image link is the simplest option."
        ]
      },
      {
        "id": "prepare",
        "heading": "Prepare a shareable image URL",
        "paragraphs": [
          "Place the image on a website or service you control and make sure the intended audience has access. Copy the public file address rather than an editing link. Open it in a private browser to confirm that the correct image displays without asking for your account password.",
          "Choose an appropriately sized image for mobile users. Do not upload confidential documents or private portraits to a publicly accessible location just to make a QR. Use a permission-controlled destination when needed and tell visitors if a sign-in will be required."
        ]
      },
      {
        "id": "make",
        "heading": "Generate a QR code that opens the image",
        "paragraphs": [
          "Use Qraftt's Image QR generator when you have a supported public image-file URL. For a photo gallery or image page, use the URL QR generator. Enter the address, preview the symbol, download a file and scan it with a phone.",
          "Qraftt renders the QR from the address; it does not host the linked photograph or make a private file public. The visitor needs a network connection to load a hosted image. Keep the image URL stable if you intend to print the QR on long-lived materials."
        ]
      },
      {
        "id": "logo",
        "heading": "Adding an image inside the QR is a separate decision",
        "paragraphs": [
          "An optional small logo can identify your brand, but it should not replace large areas of the machine-readable pattern. Use Qraftt's design controls and preserve contrast and the clear border. High error correction does not guarantee every stylized symbol will scan.",
          "For a poster showing a photograph, keep the main image outside the QR square and use the code only for the additional digital action. If a logo makes the QR harder to read, reduce or remove it and re-test."
        ]
      },
      {
        "id": "real-test",
        "heading": "Test how the photo opens on mobile",
        "paragraphs": [
          "Scan from a printed proof or a second screen with a phone not signed into the hosting account. Check whether the destination opens directly, shows a browser preview, requests a login or downloads a file. Hosting settings and browser behavior control that outcome.",
          "If the picture is replaced at the same address, the QR may keep working. If you move or delete the hosted picture, the static code still contains the original address, so visitors can reach a broken link. Save the original URL in your project notes."
        ]
      },
      {
        "id": "faq",
        "heading": "Frequently asked questions",
        "paragraphs": [
          "These answers clarify what the code can do and what depends on the destination or scanning device."
        ],
        "faqs": [
          {
            "question": "How do I make a QR code for a photo on my iPhone?",
            "answer": "Share the photo to an online album or host, copy the public link and paste it into the URL generator in your browser. Test it signed out before printing."
          },
          {
            "question": "Can I store a full photo inside an ordinary QR code?",
            "answer": "A typical photo is too large; use a public image link instead."
          },
          {
            "question": "Does Qraftt upload my picture to a hosting service?",
            "answer": "No. Use a stable image URL that you host elsewhere."
          },
          {
            "question": "Is a logo inside a QR the same as an image QR?",
            "answer": "No. A logo is part of the visual design, while an image QR opens an image destination."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://www.qrcode.com/en/about/index.html",
        "label": "DENSO WAVE — QR Code features"
      },
      {
        "href": "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types",
        "label": "MDN — Image format reference"
      }
    ]
  },
  "how-to-make-a-location-qr-code": {
    "slug": "how-to-make-a-location-qr-code",
    "title": "How to Make a Location QR Code for Google Maps or an Address",
    "description": "Create a QR code for a fixed map location or address. Learn when to use coordinates, a Google Maps link or venue directions.",
    "excerpt": "A practical guide for venue invitations, store signs and meeting points that need a reliable map destination.",
    "image": {
      "src": "/images/blog/how-to-make-a-location-qr-code.svg",
      "alt": "Illustration of a map pin, location coordinates and a QR code for visitors",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "readingMinutes": 3,
    "generators": [
      {
        "href": "/location-qr-code-generator",
        "label": "Location QR Code Generator",
        "description": "Create a QR code for geographic coordinates."
      },
      {
        "href": "/url-qr-code-generator",
        "label": "URL QR Code Generator",
        "description": "Encode a public web address."
      },
      {
        "href": "/qr-code-generator",
        "label": "Free QR Code Generator",
        "description": "Create and customize a static QR code."
      }
    ],
    "sections": [
      {
        "id": "intent",
        "heading": "Decide between a map pin and a business listing",
        "paragraphs": [
          "A location QR can help someone find a shop, event venue or meeting point. First decide what visitors need: a precise pin, the full address, driving directions, or a listing with business information. These are related but different destinations.",
          "Use coordinates for a fixed geographic point, especially when the exact entrance or meeting place is more useful than a street address. A public map link can instead open a named establishment or a directions view."
        ]
      },
      {
        "id": "maps-link",
        "heading": "Create a QR code for a Google Maps link",
        "paragraphs": [
          "Find your intended place in Google Maps and use its sharing option to copy the public link. Open the copied URL on a phone outside your account and check the place name, address and pin. A business with similarly named branches needs extra care.",
          "Use Qraftt's URL generator for that verified map link. Google Maps also documents cross-platform URLs for searches and directions. The map provider handles routing and navigation; Qraftt simply encodes the provided address."
        ]
      },
      {
        "id": "coordinate",
        "heading": "Use a fixed coordinate QR for a meeting point",
        "paragraphs": [
          "If the destination does not have a reliable business listing, get its latitude and longitude and enter them in the Location QR generator. Confirm both their order and signs, and check the pin on a second device. Incorrect coordinates can point visitors to a completely different location.",
          "Keep context nearby: write the venue name, street address and useful access instructions on the invitation or sign. A map pin alone may not identify the correct entrance to a large property. Do not publish a private home address without permission."
        ]
      },
      {
        "id": "design",
        "heading": "Design a map QR for visitors in the real environment",
        "paragraphs": [
          "Print the code next to a specific instruction such as 'Open directions to the main entrance'. Use clear contrast, a clean border and sufficient space for the final scanning distance. Test from the direction in which a visitor will approach the sign.",
          "A hotel welcome card, a conference badge and a roadside poster have different use conditions. Keep essential navigation details in normal text, and avoid placing the only directions behind a link that may be inaccessible without mobile data."
        ]
      },
      {
        "id": "fixed",
        "heading": "Fixed location is not live tracking",
        "paragraphs": [
          "A static location QR contains a fixed destination or a map URL. It does not continually update the location of a person or vehicle, and it does not report visitor movements to Qraftt. A live location feature would require an external provider and appropriate privacy controls.",
          "If the venue moves, a coordinate QR must be recreated. A map link can continue working if the provider keeps its destination valid, but test the link again after any address or business-listing changes."
        ]
      },
      {
        "id": "faq",
        "heading": "Frequently asked questions",
        "paragraphs": [
          "These answers clarify what the code can do and what depends on the destination or scanning device."
        ],
        "faqs": [
          {
            "question": "Can I make a QR code for my shop address?",
            "answer": "Yes. Use a verified map link or fixed coordinates."
          },
          {
            "question": "Does it give live GPS tracking?",
            "answer": "No. Qraftt's static location QR is not a live tracking service."
          },
          {
            "question": "Will it open Google Maps on every phone?",
            "answer": "A Google Maps sharing link opens through the device's available browser or app; test both Android and iPhone."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://developers.google.com/maps/documentation/urls/get-started",
        "label": "Google Maps Platform — Maps URLs"
      },
      {
        "href": "https://support.google.com/maps/answer/7101463?hl=en-GB",
        "label": "Google Maps Help — Share a map or directions"
      }
    ]
  },
  "qr-code-vs-barcode": {
    "slug": "qr-code-vs-barcode",
    "title": "QR Code vs Barcode: Which One Should You Use?",
    "description": "Compare square QR codes with traditional linear barcodes for online links, labels and retail workflows. Learn which tool fits each task.",
    "excerpt": "A practical comparison of QR symbols and conventional barcodes without confusing customer links with inventory identifiers.",
    "image": {
      "src": "/images/blog/qr-code-vs-barcode.svg",
      "alt": "Illustration contrasting a square QR symbol with a linear retail barcode",
      "width": 1200,
      "height": 630
    },
    "publishedAt": "2026-12-17",
    "updatedAt": "2026-12-17",
    "readingMinutes": 3,
    "generators": [
      {
        "href": "/qr-code-generator",
        "label": "Free QR Code Generator",
        "description": "Create and customize a static QR code."
      },
      {
        "href": "/url-qr-code-generator",
        "label": "URL QR Code Generator",
        "description": "Encode a public web address."
      },
      {
        "href": "/text-qr-code-generator",
        "label": "Text QR Code Generator",
        "description": "Store short text directly in the symbol."
      }
    ],
    "sections": [
      {
        "id": "difference",
        "heading": "A QR code is a type of two-dimensional barcode",
        "paragraphs": [
          "People often say 'barcode' when they mean a traditional one-dimensional pattern of vertical lines. A QR code is a different kind of machine-readable symbol that encodes information across two dimensions. The appropriate choice depends on the system that will read it and the data it expects.",
          "For a customer-facing link, a QR code can store a web address that many smartphone cameras recognize. For a retail price lookup, the checkout system may expect a specific product identifier encoded in a supported barcode format. The scanner and the business workflow, not the shape alone, determine compatibility."
        ]
      },
      {
        "id": "comparison",
        "heading": "Compare the two codes by their purpose",
        "paragraphs": [
          "A traditional product barcode is usually interpreted as an identifier in an existing database. That database supplies details such as name or price. A QR code can contain a URL, a short message, contact data or another supported payload; reading the QR does not necessarily require a separate identifier database.",
          "Neither symbol inherently provides inventory management. A unique code only becomes part of a tracking workflow when compatible software associates it with records. A QR printed on packaging is also not evidence of authenticity by itself."
        ]
      },
      {
        "id": "use-qr",
        "heading": "When a QR code is the useful choice",
        "paragraphs": [
          "Choose a QR for a poster that links to a mobile web page, a printed guide that links to a manual, or a card that shares contact details. The person scanning can see the destination and choose what to do next. Use an appropriate generator format to avoid unnecessary complexity.",
          "If you are adding a customer-facing QR next to a product barcode, make their purpose clear in the artwork. Keep an appropriate distance between them, and test each with the actual devices that will read it."
        ]
      },
      {
        "id": "use-barcode",
        "heading": "When a conventional barcode remains appropriate",
        "paragraphs": [
          "If your retailer, warehouse or point-of-sale system specifies a linear barcode and identifier standard, follow its requirements. Generating an arbitrary QR with the same digits may not produce a symbol the scanner accepts. Ask the retailer or system owner which barcode type and identifier are required.",
          "Qraftt generates static QR codes; it is not a conventional barcode issuance or inventory management service. It should not be used to invent product identifiers or replace regulated retail labeling requirements."
        ]
      },
      {
        "id": "decision",
        "heading": "Test compatibility before printing labels",
        "paragraphs": [
          "Make a small real-world proof and try the reader intended for each code. For a QR link, check the actual mobile website. For retail labels, ask the relevant system owner to validate the required identifier and format. Do not make hundreds of labels until that workflow is confirmed.",
          "Print readability also matters: preserve contrast, clear space and clean edges. If the physical packaging is curved, glossy or small, test in the real conditions rather than relying on a screenshot."
        ]
      },
      {
        "id": "faq",
        "heading": "Frequently asked questions",
        "paragraphs": [
          "These answers clarify what the code can do and what depends on the destination or scanning device."
        ],
        "faqs": [
          {
            "question": "Is a QR code a barcode?",
            "answer": "Yes, it is a two-dimensional barcode."
          },
          {
            "question": "Can a QR replace a UPC at checkout?",
            "answer": "Only if the retailer and its scanner explicitly support the particular symbol and data format."
          },
          {
            "question": "Does Qraftt generate linear barcodes?",
            "answer": "No. It provides static QR code generation for supported QR payloads."
          }
        ]
      }
    ],
    "sources": [
      {
        "href": "https://www.qrcode.com/en/about/index.html",
        "label": "DENSO WAVE — QR Code features"
      },
      {
        "href": "https://www.qrcode.com/en/howto/code.html/index.html",
        "label": "DENSO WAVE — Determining QR code area"
      }
    ]
  }
} satisfies Record<"printable-qr-code-png-vs-svg" | "turn-a-link-into-a-qr-code" | "how-to-scan-a-qr-code-on-your-phone" | "qr-code-for-an-image-or-photo" | "how-to-make-a-location-qr-code" | "qr-code-vs-barcode", BlogArticle>;
