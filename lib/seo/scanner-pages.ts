import type { ScanResult } from "../qr/scan-result.ts";
import type { PageLocale } from "./localized-pages.ts";

export interface ScannerLabels {
  choose: string;
  copied: string;
  copy: string;
  copyPassword: string;
  domain: string;
  hint: string;
  kinds: Record<ScanResult["kind"], string>;
  network: string;
  notFound: string;
  open: string;
  password: string;
  privacy: string;
  reading: string;
  unreadable: string;
  warning: string;
}

interface TitledText {
  description: string;
  title: string;
}

export interface ScannerPage {
  badge: string;
  breadcrumb: string;
  faq: ReadonlyArray<{ answer: string; question: string }>;
  faqTitle: string;
  h1: string;
  home: string;
  introduction: string;
  labels: ScannerLabels;
  links: ReadonlyArray<{ href: `/${string}`; label: string }>;
  linksTitle: string;
  metaDescription: string;
  /** First-party test results. Re-run the tests before changing any of these claims. */
  proof: {
    alt: string;
    checks: ReadonlyArray<TitledText>;
    description: string;
    download: string;
    expected: string;
    title: string;
  };
  phones: ReadonlyArray<TitledText>;
  phonesDescription: string;
  phonesTitle: string;
  seoTitle: string;
  steps: ReadonlyArray<TitledText>;
  stepsTitle: string;
  tips: ReadonlyArray<TitledText>;
  tipsTitle: string;
  eyebrows: { faq: string; links: string; phones: string; proof: string; steps: string; tips: string };
}

export const scannerPages: Record<PageLocale, ScannerPage> = {
  en: {
    badge: "Free, no app, no signup",
    breadcrumb: "Scan QR code from image",
    eyebrows: { faq: "Helpful answers", links: "Keep going", phones: "Without this tool", proof: "Test it yourself", steps: "Three simple steps", tips: "If nothing is found" },
    faq: [
      { question: "Can I scan a QR code that is on my own phone?", answer: "Yes. Take a screenshot of the code, choose it on this page and the content appears. You do not need a second phone." },
      { question: "Is my picture uploaded?", answer: "No. The image is read by your browser on your device. It is not sent to Qraftt and it is not saved." },
      { question: "Does it work on a computer?", answer: "Yes. Choose a saved file, drag it onto the box, or copy a screenshot and paste it with Ctrl+V or Cmd+V." },
      { question: "Can it read WiFi and contact codes?", answer: "Yes. For a WiFi code you see the network name and password, which you can copy. For a contact code you see the details as text." },
      { question: "Can it read barcodes?", answer: "No. It reads QR codes only, not the striped barcodes found on products." },
      { question: "Why does my payment or ticket code show only letters and numbers?", answer: "Many ticket, login and payment codes are made for one specific scanner. The text is correct, but only that company's app or machine can use it. Do not share it with anyone." },
    ],
    faqTitle: "Scanning QR codes from images: FAQ",
    h1: "Scan a QR Code from an Image or Screenshot",
    home: "Home",
    introduction: "Is the QR code already on your screen? Take a screenshot, choose it below and see what the code contains before you open anything.",
    labels: {
      choose: "Choose an image with a QR code",
      copied: "Copied",
      copy: "Copy text",
      copyPassword: "Copy password",
      domain: "Website:",
      hint: "Screenshot or photo. On a computer you can also drag it here or paste it.",
      kinds: { contact: "Contact details", email: "Email", link: "Link", phone: "Phone number", sms: "Text message", text: "Text", wifi: "WiFi network" },
      network: "Network",
      notFound: "No QR code was found. Try a sharper image that shows the whole code with some space around it.",
      open: "Open link",
      password: "Password",
      privacy: "Your image stays on your device. It is not uploaded.",
      reading: "Reading the image…",
      unreadable: "This file could not be opened as an image. Try a PNG or JPG screenshot.",
      warning: "Check the website name before you open the link.",
    },
    links: [
      { href: "/blog/how-to-scan-a-qr-code-on-your-phone", label: "How to scan a QR code on your own phone" },
      { href: "/blog/are-qr-codes-safe", label: "Are QR codes safe?" },
      { href: "/blog/how-to-test-a-qr-code", label: "How to test a QR code before printing" },
      { href: "/qr-code-generator", label: "Create a free QR code" },
    ],
    linksTitle: "Guides and tools",
    metaDescription: "Scan a QR code from a screenshot, photo or image file. Free, no app and no signup. The image is read on your device and is never uploaded.",
    proof: {
      alt: "Sample phone screenshot with a QR code between chat bubbles",
      checks: [
        { title: "What it read", description: "The sample screenshot, a clean code, a code with no margin, white on black, a photo tilted by 12 degrees and a WiFi code. All six gave the correct content." },
        { title: "What it could not read", description: "A code with one side cut off and a strongly blurred code. Both showed the message that no QR code was found, not a wrong result." },
        { title: "Where the image went", description: "We recorded the network requests during nine scans. The page loaded its reader file once. No request sent an image." },
        { title: "Check it without internet", description: "Scan one image, then turn on airplane mode and scan another. It still works, because the reading happens on your device." },
      ],
      description: "Try our sample image, or repeat the privacy check. These are the results we got on 28 December 2026 in desktop Chromium.",
      download: "Download the sample image",
      expected: "Expected result:",
      title: "A sample to test, and what we measured",
    },
    phones: [
      { title: "iPhone", description: "Open the screenshot in Photos, then touch and hold the QR code. If a menu appears, check the address it shows before you open it." },
      { title: "Android", description: "Open the screenshot in Google Photos and tap Lens. On supported phones you can also start Circle to Search and circle the code on the screen." },
      { title: "Printed code", description: "Open the camera, keep the whole code in view and wait for the link to appear. You do not need to take a picture." },
    ],
    phonesDescription: "Recent phones can often read a saved QR code themselves. The exact steps depend on the model and system version.",
    phonesTitle: "Scan a saved QR code with your phone's own tools",
    seoTitle: "Scan QR Code from Image or Screenshot Free",
    steps: [
      { title: "Take a screenshot", description: "Show the full QR code on your screen and take a screenshot, or save the picture you received." },
      { title: "Choose the image", description: "Select it in the box above. The code is found automatically, so you do not need to crop it." },
      { title: "Check, then open", description: "Read the result and the website name. Open the link or copy the text only if you trust it." },
    ],
    stepsTitle: "How to scan a QR code from an image",
    tips: [
      { title: "Show the whole square", description: "The three large corner squares must be visible. A code cut off at the edge usually cannot be read." },
      { title: "Use the original image", description: "Pictures forwarded several times lose detail. Ask for the original file or take a new screenshot at full size." },
      { title: "One code at a time", description: "If the image contains several codes, crop it so only the one you need is visible." },
      { title: "Reduce glare and tilt", description: "For a photo of a printed code, stand directly in front of it and avoid reflections." },
    ],
    tipsTitle: "Tips for a code that will not scan",
  },
  fr: {
    badge: "Gratuit, sans application, sans inscription",
    breadcrumb: "Scanner un QR code depuis une image",
    eyebrows: { faq: "Réponses utiles", links: "Pour continuer", phones: "Sans cet outil", proof: "Vérifiez vous-même", steps: "Trois étapes simples", tips: "Si rien n’est détecté" },
    faq: [
      { question: "Peut-on scanner un QR code affiché sur son propre téléphone ?", answer: "Oui. Faites une capture d’écran du code, choisissez-la sur cette page et le contenu s’affiche. Vous n’avez pas besoin d’un deuxième téléphone." },
      { question: "Mon image est-elle envoyée sur un serveur ?", answer: "Non. L’image est lue par votre navigateur, sur votre appareil. Elle n’est ni envoyée à Qraftt ni enregistrée." },
      { question: "Est-ce que cela fonctionne sur ordinateur ?", answer: "Oui. Choisissez un fichier, faites-le glisser dans le cadre, ou copiez une capture d’écran et collez-la avec Ctrl+V ou Cmd+V." },
      { question: "L’outil lit-il les QR codes WiFi et les contacts ?", answer: "Oui. Pour un code WiFi, vous voyez le nom du réseau et le mot de passe, que vous pouvez copier. Pour un contact, les informations s’affichent sous forme de texte." },
      { question: "Peut-il lire les codes-barres ?", answer: "Non. Il lit uniquement les QR codes, pas les codes-barres à lignes des produits." },
      { question: "Pourquoi mon billet ou mon code de paiement n’affiche-t-il que des lettres et des chiffres ?", answer: "Beaucoup de codes de billet, de connexion ou de paiement sont prévus pour un lecteur précis. Le texte est correct, mais seule l’application ou la machine concernée peut l’utiliser. Ne le partagez avec personne." },
    ],
    faqTitle: "Scanner un QR code depuis une image : questions fréquentes",
    h1: "Scanner un QR code depuis une image ou une capture d’écran",
    home: "Accueil",
    introduction: "Le QR code est déjà sur votre écran ? Faites une capture, choisissez-la ci-dessous et voyez ce que le code contient avant d’ouvrir quoi que ce soit.",
    labels: {
      choose: "Choisir une image avec un QR code",
      copied: "Copié",
      copy: "Copier le texte",
      copyPassword: "Copier le mot de passe",
      domain: "Site web :",
      hint: "Capture d’écran ou photo. Sur ordinateur, vous pouvez aussi la glisser ici ou la coller.",
      kinds: { contact: "Contact", email: "E-mail", link: "Lien", phone: "Numéro de téléphone", sms: "SMS", text: "Texte", wifi: "Réseau WiFi" },
      network: "Réseau",
      notFound: "Aucun QR code trouvé. Essayez une image plus nette, avec le code entier et un peu d’espace autour.",
      open: "Ouvrir le lien",
      password: "Mot de passe",
      privacy: "Votre image reste sur votre appareil. Elle n’est pas envoyée.",
      reading: "Lecture de l’image…",
      unreadable: "Ce fichier ne s’ouvre pas comme une image. Essayez une capture en PNG ou JPG.",
      warning: "Vérifiez le nom du site avant d’ouvrir le lien.",
    },
    links: [
      { href: "/fr", label: "Créer un QR code gratuit" },
      { href: "/fr/generateur-qr-code-image", label: "Transformer une image en QR code" },
      { href: "/fr/generateur-qr-code-wifi", label: "Créer un QR code WiFi" },
      { href: "/fr/generateur-qr-code-pdf", label: "Créer un QR code pour un PDF" },
    ],
    linksTitle: "Autres outils QR code",
    metaDescription: "Scannez un QR code depuis une capture d’écran, une photo ou une image. Gratuit, sans application. L’image est lue sur votre appareil, jamais envoyée.",
    proof: {
      alt: "Exemple de capture d’écran de téléphone avec un QR code entre des bulles de discussion",
      checks: [
        { title: "Ce que l’outil a lu", description: "La capture d’exemple, un code net, un code sans marge, un code blanc sur noir, une photo inclinée de 12 degrés et un code WiFi. Les six résultats étaient corrects." },
        { title: "Ce qu’il n’a pas pu lire", description: "Un code coupé sur un côté et un code très flou. Dans les deux cas, l’outil a indiqué qu’aucun QR code n’était trouvé, sans donner de faux résultat." },
        { title: "Où est allée l’image", description: "Nous avons enregistré les requêtes réseau pendant neuf lectures. La page a chargé son fichier de lecture une seule fois. Aucune requête n’a envoyé d’image." },
        { title: "Vérifiez sans internet", description: "Lisez une image, activez le mode avion, puis lisez-en une autre. Cela fonctionne toujours, car la lecture se fait sur votre appareil." },
      ],
      description: "Essayez notre image d’exemple ou refaites le test de confidentialité. Voici nos résultats du 28 décembre 2026, avec Chromium sur ordinateur.",
      download: "Télécharger l’image d’exemple",
      expected: "Résultat attendu :",
      title: "Une image pour tester, et ce que nous avons mesuré",
    },
    phones: [
      { title: "iPhone", description: "Ouvrez la capture dans Photos, puis gardez le doigt appuyé sur le QR code. Si un menu apparaît, vérifiez l’adresse affichée avant de l’ouvrir." },
      { title: "Android", description: "Ouvrez la capture dans Google Photos et touchez Lens. Sur les téléphones compatibles, vous pouvez aussi lancer « Entourer pour chercher » et entourer le code à l’écran." },
      { title: "Code imprimé", description: "Ouvrez l’appareil photo, cadrez le code en entier et attendez que le lien apparaisse. Il n’est pas nécessaire de prendre une photo." },
    ],
    phonesDescription: "Les téléphones récents savent souvent lire eux-mêmes un QR code enregistré. Les étapes exactes dépendent du modèle et de la version du système.",
    phonesTitle: "Scanner un QR code enregistré avec les outils du téléphone",
    seoTitle: "Scanner un QR code depuis une image, gratuit",
    steps: [
      { title: "Faites une capture d’écran", description: "Affichez le QR code en entier et faites une capture, ou enregistrez l’image que vous avez reçue." },
      { title: "Choisissez l’image", description: "Sélectionnez-la dans le cadre ci-dessus. Le code est repéré automatiquement, sans recadrage." },
      { title: "Vérifiez, puis ouvrez", description: "Lisez le résultat et le nom du site. N’ouvrez le lien que si vous lui faites confiance." },
    ],
    stepsTitle: "Comment scanner un QR code depuis une image",
    tips: [
      { title: "Montrez le carré entier", description: "Les trois grands carrés des coins doivent être visibles. Un code coupé au bord est en général illisible." },
      { title: "Utilisez l’image d’origine", description: "Une image transférée plusieurs fois perd en qualité. Demandez le fichier d’origine ou refaites une capture en taille réelle." },
      { title: "Un seul code à la fois", description: "Si l’image contient plusieurs codes, recadrez-la pour ne garder que celui qui vous intéresse." },
      { title: "Évitez les reflets", description: "Pour la photo d’un code imprimé, placez-vous bien en face et évitez la lumière directe." },
    ],
    tipsTitle: "Que faire si le QR code ne se scanne pas",
  },
  ar: {
    badge: "مجاني، بدون تطبيق وبدون تسجيل",
    breadcrumb: "مسح رمز QR من صورة",
    eyebrows: { faq: "إجابات مفيدة", links: "واصل", phones: "بدون هذه الأداة", proof: "جرّب بنفسك", steps: "ثلاث خطوات بسيطة", tips: "إذا لم يظهر شيء" },
    faq: [
      { question: "هل يمكنني مسح رمز QR موجود على هاتفي نفسه؟", answer: "نعم. التقط لقطة شاشة للرمز، ثم اخترها في هذه الصفحة وسيظهر محتواه. لا تحتاج إلى هاتف ثانٍ." },
      { question: "هل يتم رفع صورتي إلى الإنترنت؟", answer: "لا. يقرأ متصفحك الصورة على جهازك مباشرة، ولا تُرسل إلى Qraftt ولا تُحفظ." },
      { question: "هل تعمل الأداة على الحاسوب؟", answer: "نعم. اختر ملفًا محفوظًا، أو اسحبه إلى الإطار، أو انسخ لقطة شاشة والصقها بالضغط على Ctrl+V أو Cmd+V." },
      { question: "هل تقرأ رموز الواي فاي وجهات الاتصال؟", answer: "نعم. في رمز الواي فاي يظهر اسم الشبكة وكلمة المرور ويمكنك نسخها. وفي رمز جهة الاتصال تظهر البيانات على شكل نص." },
      { question: "هل تقرأ الباركود العادي؟", answer: "لا. تقرأ رموز QR فقط، وليس الباركود ذا الخطوط الموجود على المنتجات." },
      { question: "لماذا يظهر رمز التذكرة أو الدفع كحروف وأرقام فقط؟", answer: "كثير من رموز التذاكر وتسجيل الدخول والدفع مخصصة لقارئ معيّن. النص صحيح، لكن لا يستخدمه إلا تطبيق الجهة المعنية أو جهازها. لا تشاركه مع أحد." },
    ],
    faqTitle: "الأسئلة الشائعة حول مسح رمز QR من صورة",
    h1: "مسح رمز QR من صورة أو لقطة شاشة",
    home: "الرئيسية",
    introduction: "هل رمز QR موجود على شاشتك؟ التقط لقطة شاشة واخترها أدناه، واعرف محتوى الرمز قبل أن تفتح أي شيء.",
    labels: {
      choose: "اختر صورة فيها رمز QR",
      copied: "تم النسخ",
      copy: "نسخ النص",
      copyPassword: "نسخ كلمة المرور",
      domain: "الموقع:",
      hint: "لقطة شاشة أو صورة. على الحاسوب يمكنك أيضًا سحبها إلى هنا أو لصقها.",
      kinds: { contact: "جهة اتصال", email: "بريد إلكتروني", link: "رابط", phone: "رقم هاتف", sms: "رسالة نصية", text: "نص", wifi: "شبكة واي فاي" },
      network: "الشبكة",
      notFound: "لم يتم العثور على رمز QR. جرّب صورة أوضح يظهر فيها الرمز كاملًا مع مساحة فارغة حوله.",
      open: "فتح الرابط",
      password: "كلمة المرور",
      privacy: "تبقى صورتك على جهازك ولا يتم رفعها.",
      reading: "جارٍ قراءة الصورة…",
      unreadable: "تعذّر فتح هذا الملف كصورة. جرّب لقطة شاشة بصيغة PNG أو JPG.",
      warning: "تحقق من اسم الموقع قبل فتح الرابط.",
    },
    links: [
      { href: "/ar", label: "أنشئ رمز QR مجانًا" },
      { href: "/ar/image-qr-code-generator", label: "تحويل صورة إلى رمز QR" },
      { href: "/ar/wifi-qr-code-generator", label: "أنشئ رمز QR للواي فاي" },
      { href: "/ar/pdf-qr-code-generator", label: "أنشئ رمز QR لملف PDF" },
    ],
    linksTitle: "أدوات QR أخرى",
    metaDescription: "امسح رمز QR من لقطة شاشة أو صورة محفوظة مجانًا، بدون تطبيق وبدون تسجيل. تُقرأ الصورة على جهازك ولا يتم رفعها إلى الإنترنت.",
    proof: {
      alt: "مثال على لقطة شاشة هاتف فيها رمز QR بين فقاعات محادثة",
      checks: [
        { title: "ما الذي قرأته الأداة", description: "لقطة الشاشة النموذجية، ورمز واضح، ورمز بلا هامش، ورمز أبيض على خلفية سوداء، وصورة مائلة 12 درجة، ورمز واي فاي. كانت النتائج الست صحيحة." },
        { title: "ما الذي لم تستطع قراءته", description: "رمز مقطوع من أحد جوانبه ورمز شديد الضبابية. في الحالتين ظهرت رسالة عدم العثور على رمز، دون نتيجة خاطئة." },
        { title: "أين ذهبت الصورة", description: "سجّلنا طلبات الشبكة خلال تسع عمليات قراءة. حمّلت الصفحة ملف القراءة مرة واحدة، ولم يرسل أي طلب صورة." },
        { title: "تحقق بدون إنترنت", description: "امسح صورة واحدة، ثم فعّل وضع الطيران وامسح صورة أخرى. ستعمل الأداة، لأن القراءة تتم على جهازك." },
      ],
      description: "جرّب الصورة النموذجية أو أعد اختبار الخصوصية بنفسك. هذه نتائجنا في 28 ديسمبر 2026 على متصفح Chromium للحاسوب.",
      download: "تنزيل الصورة النموذجية",
      expected: "النتيجة المتوقعة:",
      title: "صورة للتجربة ونتائج اختبارنا",
    },
    phones: [
      { title: "آيفون", description: "افتح لقطة الشاشة في تطبيق الصور، ثم اضغط مطولًا على رمز QR. إذا ظهرت قائمة، فتحقق من العنوان قبل فتحه." },
      { title: "أندرويد", description: "افتح لقطة الشاشة في صور Google ثم اضغط على Lens. في الهواتف المتوافقة يمكنك أيضًا استخدام Circle to Search ورسم دائرة حول الرمز." },
      { title: "رمز مطبوع", description: "افتح الكاميرا، واجعل الرمز كاملًا داخل الإطار، وانتظر ظهور الرابط. لا حاجة إلى التقاط صورة." },
    ],
    phonesDescription: "تستطيع الهواتف الحديثة غالبًا قراءة رمز QR محفوظ بنفسها. تختلف الخطوات حسب نوع الهاتف وإصدار النظام.",
    phonesTitle: "مسح رمز QR محفوظ بأدوات الهاتف نفسه",
    seoTitle: "مسح رمز QR من صورة أو لقطة شاشة مجانًا",
    steps: [
      { title: "التقط لقطة شاشة", description: "أظهر رمز QR كاملًا على الشاشة والتقط لقطة، أو احفظ الصورة التي وصلتك." },
      { title: "اختر الصورة", description: "حددها في الإطار أعلاه. تعثر الأداة على الرمز تلقائيًا دون الحاجة إلى قصّ الصورة." },
      { title: "تحقق ثم افتح", description: "اقرأ النتيجة واسم الموقع، ولا تفتح الرابط إلا إذا كنت تثق به." },
    ],
    stepsTitle: "كيفية مسح رمز QR من صورة",
    tips: [
      { title: "أظهر المربع كاملًا", description: "يجب أن تظهر المربعات الثلاثة الكبيرة في الزوايا. الرمز المقطوع من الحافة لا يُقرأ عادةً." },
      { title: "استخدم الصورة الأصلية", description: "الصورة التي أُعيد إرسالها عدة مرات تفقد جودتها. اطلب الملف الأصلي أو التقط لقطة جديدة بالحجم الكامل." },
      { title: "رمز واحد في كل مرة", description: "إذا احتوت الصورة على عدة رموز، فقُصّها ليظهر الرمز الذي تحتاجه فقط." },
      { title: "تجنّب الانعكاس والميل", description: "عند تصوير رمز مطبوع، قف أمامه مباشرة وابتعد عن الضوء المنعكس." },
    ],
    tipsTitle: "ماذا تفعل إذا لم يُقرأ الرمز",
  },
};
