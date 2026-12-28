import type { GeneratorPageContent } from "../generator-pages.ts";
import type { FrenchGeneratorSlug } from "../localized-pages.ts";

/**
 * French versions of the highest-demand generator pages.
 * Facts mirror the English pages: static codes, no signup, no Qraftt redirect, no file hosting.
 */
export const frenchGeneratorPages: Record<FrenchGeneratorSlug, GeneratorPageContent> = {
  "wifi-qr-code-generator": {
    badge: "Accès WiFi invité en un scan",
    faq: [
      {
        question: "Comment créer un QR code WiFi imprimable ?",
        answer:
          "Saisissez le nom du réseau invité, le type de sécurité et le mot de passe. Exportez le QR code WiFi en SVG pour un panneau ou en PNG pour un message d’accueil. Testez l’affichage à l’endroit où vos invités l’utiliseront et vérifiez que le téléphone rejoint le bon réseau.",
      },
      {
        question: "Une personne qui scanne le code peut-elle voir le mot de passe ?",
        answer:
          "Oui. Le symbole contient le mot de passe du réseau. Toute personne qui scanne ou décode le code peut lire les identifiants. Ne le partagez qu’avec des personnes de confiance.",
      },
      {
        question: "Quels types de sécurité sont pris en charge ?",
        answer:
          "Qraftt prend en charge WPA/WPA2, WEP et les réseaux ouverts. Choisissez le même type de sécurité que dans les réglages de votre box ou routeur. Une erreur peut empêcher le téléphone de se connecter.",
      },
      {
        question: "Puis-je partager un réseau masqué ?",
        answer:
          "Oui. Activez l’option de réseau masqué et saisissez le SSID exactement. Gardez les mêmes majuscules et les mêmes espaces. Le téléphone qui scanne doit aussi pouvoir rejoindre un réseau masqué à partir d’un scan.",
      },
      {
        question: "Le scan nécessite-t-il une connexion internet ?",
        answer:
          "Non. Un scanner peut lire les identifiants enregistrés hors ligne. Le réseau n’a besoin d’internet que si les personnes veulent ensuite naviguer en ligne.",
      },
      {
        question: "Puis-je changer le mot de passe après l’impression ?",
        answer:
          "Non. Le symbole imprimé conserve les informations d’origine. Créez et imprimez un nouveau code si le SSID, le type de sécurité, le mot de passe ou l’option de réseau masqué change.",
      },
      {
        question: "Pourquoi mon QR code WiFi ne fonctionne-t-il pas ?",
        answer:
          "Des identifiants erronés sont la cause la plus fréquente. Vérifiez le SSID, le mot de passe, les majuscules, les symboles, le type de sécurité et l’option de réseau masqué. Essayez ensuite un autre téléphone. Un accès WiFi d’entreprise peut demander des informations que ce format standard ne peut pas contenir.",
      },
      {
        question: "Cela fonctionne-t-il sur iPhone et sur Android ?",
        answer:
          "Oui. La plupart des appareils photo récents sur iPhone et Android savent lire ce format de réseau. Le résultat peut varier selon la version du système, l’application photo et le scanner. Testez le code final sur les téléphones que vos invités utilisent.",
      },
    ],
    guidance: {
      title: "Compatibilité, impression et sécurité",
      description:
        "Une bonne connexion commence par les bons identifiants. Le téléphone doit prendre en charge le format enregistré, et le symbole imprimé doit être facile à scanner. Traitez aussi le mot de passe avec précaution. Vérifiez chaque point avant d’afficher ou de partager le code.",
      items: [
        {
          title: "Comprendre les données du code",
          description:
            "Les données enregistrées comprennent le type de sécurité, le nom du réseau (SSID), le mot de passe et l’option de réseau masqué. Ces informations sont dans le motif lui-même. Le scan ne contacte pas Qraftt et n’utilise aucune redirection Qraftt.",
        },
        {
          title: "Vérifier le SSID et le mot de passe",
          description:
            "Copiez le SSID et le mot de passe depuis les réglages du routeur. Respectez chaque majuscule, espace, symbole et chiffre. Un seul caractère erroné peut bloquer la connexion.",
        },
        {
          title: "Confirmer la sécurité et la visibilité",
          description:
            "Choisissez WPA/WPA2, WEP ou l’absence de mot de passe selon votre routeur. Activez l’option de réseau masqué uniquement si le routeur ne diffuse pas son SSID.",
        },
        {
          title: "Conserver les caractères spéciaux",
          description:
            "Saisissez les points-virgules, deux-points, barres obliques, guillemets et autres symboles exactement comme ils sont enregistrés. Qraftt les échappe correctement lors de la création des données du réseau.",
        },
        {
          title: "Vérifier la compatibilité des appareils",
          description:
            "La plupart des applications photo récentes sur iPhone et Android lisent ce format standard. Un téléphone ancien ou un scanner tiers peut afficher les détails sans proposer la connexion. Testez plusieurs appareils courants avant d’imprimer.",
        },
        {
          title: "Choisir une taille d’impression lisible",
          description:
            "Pour un scan de près, commencez à environ 25 à 30 mm de large. Laissez la marge claire autour du motif sans texte ni illustration. Imprimez plus grand si les personnes se tiennent plus loin. Testez le support réel avec son éclairage final.",
        },
        {
          title: "Protéger le mot de passe et la confidentialité",
          description:
            "Une personne qui scanne ou décode le motif peut lire le mot de passe. Utilisez si possible un réseau invité séparé. N’affichez le panneau que là où il est utile et remplacez-le après chaque changement d’identifiants.",
        },
        {
          title: "Connaître la limite des réseaux d’entreprise",
          description:
            "Un accès d’entreprise peut demander un nom d’utilisateur, une identité, un certificat ou une configuration spécifique. Ce format de réseau personnel de base ne peut pas inclure ces étapes. Suivez plutôt le guide de connexion de votre service informatique.",
        },
      ],
    },
    h1: "Générateur de QR code WiFi gratuit",
    howTo: [
      {
        title: "Saisissez le nom du réseau",
        description:
          "Tapez le SSID exactement comme il apparaît dans les réglages du routeur. Conservez tous les espaces et toutes les majuscules.",
      },
      {
        title: "Choisissez la sécurité et le mot de passe",
        description:
          "Sélectionnez WPA/WPA2, WEP ou aucun mot de passe. Ajoutez le mot de passe et indiquez si le réseau est masqué.",
      },
      {
        title: "Téléchargez et testez votre QR code WiFi invité",
        description:
          "Utilisez le PNG dans un message d’accueil ou le SVG sur un panneau imprimé. Avec un téléphone qui ne s’est jamais connecté, scannez le code final et vérifiez qu’il rejoint le réseau invité.",
      },
    ],
    howToTitle: "Comment créer un QR code WiFi",
    introduction:
      "Utilisez ce générateur de QR code WiFi gratuit, sans inscription. Saisissez le nom exact de votre réseau invité (SSID), le type de sécurité et le mot de passe. Sur les iPhone et Android compatibles, le scan peut proposer de se connecter au réseau sans taper le mot de passe. Utilisez si possible un réseau invité séparé. Le QR code statique contient les informations de connexion ; Qraftt traite les demandes d’aperçu et d’export sur son serveur.",
    label: "Générateur de QR code WiFi",
    metaDescription:
      "Générateur de QR code WiFi gratuit, sans inscription. Créez un QR code WiFi imprimable pour vos invités et téléchargez-le en PNG ou SVG.",
    related: [],
    seoTitle: "Générateur de QR code WiFi gratuit pour réseau invité",
    slug: "wifi-qr-code-generator",
    type: "wifi",
    topic: "QR code WiFi",
    useCases: [
      {
        title: "Cafés et restaurants",
        description:
          "Placez le code sur les menus, les tickets ou le comptoir pour que les clients rejoignent rapidement le réseau invité.",
      },
      {
        title: "Locations de vacances",
        description:
          "Ajoutez-le au livret d’accueil ou à la carte d’entrée pour éviter les questions répétées sur le mot de passe.",
      },
      {
        title: "Bureaux et salles de réunion",
        description:
          "Aidez les visiteurs à rejoindre le bon réseau invité. Les identifiants du personnel restent ainsi séparés.",
      },
      {
        title: "Événements et salles de classe",
        description:
          "Aidez un groupe à rejoindre un réseau temporaire ou celui du lieu. Tout le monde reçoit les mêmes informations.",
      },
    ],
  },

  "google-review-qr-code-generator": {
    badge: "Accès direct à l’avis Google",
    faq: [
      {
        question: "Comment obtenir un QR code pour les avis Google ?",
        answer:
          "Copiez le lien de demande d’avis de votre établissement, puis générez un code statique.",
      },
      {
        question: "Où trouver mon lien d’avis Google ?",
        answer:
          "Copiez-le depuis l’option de demande d’avis du bon profil d’établissement Google. Utilisez le lien destiné aux clients, pas une adresse de propriétaire, de gestionnaire ou de tableau de bord, puis testez-le déconnecté avant d’imprimer.",
      },
      {
        question: "Quelle différence entre un lien d’avis et une fiche Google Maps ?",
        answer:
          "Un lien de demande d’avis ouvre plus directement le parcours de notation et de rédaction. Une fiche Google Maps classique ouvre d’abord le profil de l’établissement : le client doit alors choisir Avis, puis Rédiger un avis.",
      },
      {
        question: "Le QR code collecte-t-il ou stocke-t-il les avis ?",
        answer:
          "Non. Qraftt ne collecte aucun avis et ne reçoit rien de ce que vos clients envoient. Le QR code statique ouvre la destination Google que vous fournissez ; Google gère le formulaire d’avis et l’activité du compte.",
      },
      {
        question: "Puis-je offrir une récompense pour un scan et un avis ?",
        answer:
          "Non. Évitez les récompenses, le tri des avis ou toute demande de note particulière. Présentez le code comme une invitation neutre à décrire une expérience réelle.",
      },
      {
        question: "Le QR code d’avis Google expire-t-il ?",
        answer:
          "Non. Le QR code statique n’expire pas de lui-même. Il reste utile tant que l’adresse Google encodée est valide et que le profil d’établissement existe.",
      },
      {
        question: "Puis-je changer la destination après l’impression ?",
        answer:
          "Non. Le code imprimé conserve la destination d’origine. Créez un nouveau QR code pour renvoyer les clients vers un autre profil ou un autre lien d’avis.",
      },
      {
        question: "Le QR code ouvre-t-il directement le formulaire d’avis ?",
        answer:
          "Oui, si vous encodez un lien direct de demande d’avis Google. Une fiche Maps classique ouvre d’abord le profil de l’établissement. Testez la destination avant d’imprimer.",
      },
      {
        question: "Les clients ont-ils besoin de l’application Google Maps ou d’un compte Google ?",
        answer:
          "L’application Maps n’est pas toujours nécessaire, car le lien peut s’ouvrir dans un navigateur mobile. En revanche, les clients doivent être connectés à un compte Google pour laisser un avis. Le passage entre application et navigateur varie selon l’appareil.",
      },
      {
        question: "Un seul QR code peut-il demander des avis pour plusieurs établissements ?",
        answer:
          "Non. Un QR code statique ne contient qu’une seule destination Google. Créez et étiquetez un code distinct pour chaque établissement afin que les clients arrivent sur le bon profil.",
      },
      {
        question: "Qraftt peut-il voir qui scanne ou laisse un avis ?",
        answer:
          "Non. Qraftt n’utilise ni redirection ni suivi des scans pour ce code statique. Il ne peut ni identifier les personnes qui scannent ni voir l’avis envoyé à Google.",
      },
      {
        question: "Où placer un QR code d’avis Google ?",
        answer:
          "Placez-le à un moment naturel après le service : ticket de caisse, comptoir, carte de table, zone de sortie ou carte de visite. Gardez-le facile d’accès et évitez toute incitation ou tout tri des avis.",
      },
    ],
    explainer: {
      title: "Du lien d’avis Google aux retours de vos clients",
      description:
        "Le code est un raccourci vers la destination Google que vous fournissez. Il ne contient pas de formulaire d’avis et ne relie pas Qraftt à Google Business Profile ni à une API Google.",
      items: [
        {
          title: "Partir de la bonne destination",
          description:
            "Utilisez le lien officiel de demande d’avis du bon établissement. Une fiche Google Maps publique fonctionne aussi, mais elle ajoute parfois des étapes avant Rédiger un avis. Ouvrez le lien déconnecté et vérifiez le nom et l’adresse.",
        },
        {
          title: "Comprendre le parcours du client",
          description:
            "Un scan ouvre le lien Google enregistré. Le client doit se connecter à un compte Google avant de laisser un avis. Google affiche le formulaire, reçoit l’avis, applique ses règles et décide de sa publication.",
        },
        {
          title: "L’utiliser après une vraie interaction",
          description:
            "Les restaurants peuvent utiliser des cartes de table ou des tickets. Salons, cabinets et hôtels peuvent l’ajouter au départ du client. Les commerces peuvent le placer près de la caisse ou dans l’emballage, après une vraie interaction.",
        },
        {
          title: "Télécharger, imprimer et tester",
          description:
            "Choisissez le PNG pour les documents courants ou le SVG pour une impression nette. Gardez un fort contraste et une marge claire autour du motif. Scannez le fichier sur plusieurs téléphones, puis testez une épreuve imprimée à la taille et à la distance prévues.",
        },
        {
          title: "Ce que Qraftt ne fait pas",
          description:
            "Qraftt valide et encode seulement la destination fournie. Il ne collecte, ne modère, ne vérifie, ne publie ni ne trie les avis. Il ne traite pas l’activité des comptes Google, ne suit pas les scans et ne met pas à jour un code statique déjà imprimé.",
        },
      ],
    },
    guidance: {
      title: "Choisir, placer et imprimer le bon lien d’avis Google",
      description:
        "Un lien direct de demande d’avis réduit les étapes entre le scan et la rédaction. Une adresse Google Maps ouvre d’abord la fiche publique. Quelle que soit la destination, vérifiez l’établissement, testez tout le parcours client et imprimez le code là où un vrai client peut le scanner facilement.",
      items: [
        {
          title: "Préférer le lien officiel de demande d’avis",
          description:
            "Copiez le lien destiné aux clients depuis le bon profil d’établissement Google. N’utilisez ni tableau de bord, ni page de gestion, ni page de résultats de recherche, ni lien qui demande votre connexion professionnelle.",
        },
        {
          title: "Comprendre le comportement d’une fiche Maps",
          description:
            "L’adresse d’une fiche Google Maps est valide, mais elle ouvre en général la fiche publique et non le formulaire. Le client doit alors ouvrir Avis puis Rédiger un avis.",
        },
        {
          title: "Tester comme un client",
          description:
            "Scannez le code déconnecté et, si possible, sur plusieurs téléphones. Vérifiez le nom, l’adresse et l’établissement affichés avant de commander des panneaux ou des supports imprimés.",
        },
        {
          title: "Demander des retours sincères",
          description:
            "Présentez le code comme une invitation neutre à partager une expérience réelle, sans récompense, sans tri des avis et sans pression pour une note précise.",
        },
        {
          title: "Choisir le bon moment",
          description:
            "Utilisez les panneaux de caisse, tickets, cartes de table, messages de suivi de rendez-vous ou documents de fin de prestation après une vraie interaction. Restez clair sans gêner le service ni mettre la pression.",
        },
        {
          title: "Imprimer pour un scan fiable",
          description:
            "Gardez la marge claire, un fort contraste entre le motif et le fond, et évitez les reflets brillants et les plis. Testez la taille finale depuis le comptoir, la table, la vitrine ou la distance réelle de scan.",
        },
        {
          title: "Savoir ce que contient le code statique",
          description:
            "Le QR code téléchargé contient uniquement l’adresse Google saisie. Il ne contient aucun avis de client, n’utilise aucune redirection Qraftt, ne révèle pas qui scanne et ne permet pas de changer la destination après l’impression.",
        },
      ],
    },
    h1: "Générateur de QR code avis Google gratuit",
    howTo: [
      {
        title: "Copiez votre lien d’avis Google",
        description:
          "Récupérez le lien de demande d’avis dans votre profil d’établissement Google, ou copiez la bonne destination publique Google Maps.",
      },
      {
        title: "Collez et vérifiez la destination",
        description:
          "Saisissez l’adresse Google officielle et scannez l’aperçu pour confirmer qu’il ouvre bien le profil ou le parcours d’avis voulu.",
      },
      {
        title: "Vérifiez le formulaire côté client",
        description:
          "Scannez une épreuve en SVG au comptoir et confirmez quel profil Google s’ouvre. Utilisez le lien du bon établissement et une formule neutre comme « Partagez votre expérience ».",
      },
    ],
    howToTitle: "Comment créer un QR code d’avis Google",
    introduction:
      "Utilisez ce générateur de QR code avis Google gratuit, sans inscription, pour envoyer vos clients vers le parcours d’avis du bon profil d’établissement. Qraftt valide la destination Google officielle et la transforme en QR code statique : le scan ouvre Google directement, sans passer par une redirection Qraftt et sans que Qraftt voie l’activité des avis. Créez un QR code pour les avis Google à placer sur un ticket ou une carte de satisfaction.",
    label: "Générateur de QR code avis Google",
    metaDescription:
      "Créez un QR code avis Google gratuit à partir du lien d’avis de votre établissement. Ajoutez un logo et imprimez-le sur vos tickets, panneaux ou cartes.",
    related: [],
    seoTitle: "Générateur de QR code avis Google gratuit — Sans inscription",
    slug: "google-review-qr-code-generator",
    type: "google-review",
    topic: "QR code avis Google",
    useCases: [
      {
        title: "Tickets de caisse et comptoirs",
        description:
          "Offrez à vos clients une invitation neutre à laisser un avis juste après un achat ou un service en magasin.",
      },
      {
        title: "Cabinets, salons et rendez-vous",
        description:
          "Ajoutez le code à une carte remise au client ou à un message de fin de rendez-vous, sans afficher d’informations sensibles.",
      },
      {
        title: "Hôtels et séjours",
        description:
          "Placez un lien testé pour l’établissement sur les supports de départ, là où les clients le trouvent facilement.",
      },
      {
        title: "Services à domicile et prestations professionnelles",
        description:
          "Ajoutez un accès direct à l’avis sur les factures, les comptes rendus d’intervention et les consignes, une fois le travail terminé.",
      },
      {
        title: "Restaurants et cafés",
        description:
          "Utilisez une carte de table, un ticket ou un panneau de sortie pour inviter à un retour honnête après le repas, sans lier l’avis à une incitation.",
      },
      {
        title: "Entreprises à plusieurs établissements",
        description:
          "Créez et étiquetez un QR code testé par agence, pour que chaque scan ouvre l’établissement réellement visité.",
      },
    ],
  },

  "pdf-qr-code-generator": {
    badge: "Liens directs vers des PDF publics",
    explainer: {
      title: "Relier un QR code imprimé à un PDF public",
      description:
        "Un QR code PDF contient l’adresse web du document, pas le fichier. Après le scan, le téléphone ouvre cette URL publique et c’est l’hébergeur qui décide si le PDF s’affiche dans le navigateur ou se télécharge.",
      items: [
        {
          title: "Publiez d’abord le document",
          description:
            "Mettez le fichier sur votre site ou chez un hébergeur de confiance, puis copiez son adresse HTTPS publique directe. Qraftt ne reçoit ni ne stocke le document.",
        },
        {
          title: "Créez le QR code du PDF",
          description:
            "Collez le lien direct qui se termine par .pdf, ou un lien de partage Google Drive. Qraftt valide l’adresse et génère un QR code statique qui pointe vers votre document public, sans envoyer le PDF.",
        },
        {
          title: "Pensez au support imprimé",
          description:
            "Gardez un fort contraste et une marge claire autour du motif. Agrandissez-le pour les affiches, catalogues, panneaux ou tout emplacement scanné de loin.",
        },
        {
          title: "Téléchargez et testez le fichier final",
          description:
            "Exportez en PNG pour les documents courants ou en SVG pour une mise en page imprimée. Scannez le fichier téléchargé avec un téléphone et vérifiez que le bon PDF s’ouvre sans connexion.",
        },
      ],
    },
    faq: [
      {
        question: "Existe-t-il un générateur de QR code PDF gratuit ?",
        answer:
          "Oui. Collez l’adresse publique directe d’un PDF pour générer un code statique.",
      },
      {
        question: "Qraftt envoie-t-il ou héberge-t-il mon PDF ?",
        answer:
          "Non. Qraftt n’envoie ni n’héberge de fichiers PDF. Le document doit déjà avoir une adresse publique qui se termine par .pdf ou un lien Google Drive public, que Qraftt valide pour créer un QR code statique.",
      },
      {
        question: "Qu’est-ce qui rend l’adresse d’un PDF publique ?",
        answer:
          "L’adresse d’un PDF est publique quand tout le monde peut l’ouvrir sans votre appareil, sans réseau privé, sans connexion et sans autorisation particulière. Vérifiez-le dans une fenêtre de navigation privée avant d’imprimer.",
      },
      {
        question: "Puis-je remplacer le PDF plus tard ?",
        answer:
          "Oui, à condition de le remplacer à la même adresse publique. Si l’adresse du fichier change, créez un nouveau QR code statique, car la destination d’un code existant ne peut pas être modifiée.",
      },
      {
        question: "Le QR code PDF expire-t-il ?",
        answer:
          "Non, il n’expire pas de lui-même. Il cesse de fonctionner si l’hébergeur supprime le document, change son adresse ou restreint l’accès public.",
      },
      {
        question: "Les liens Google Drive ou de stockage en ligne fonctionnent-ils ?",
        answer:
          "Oui, les liens de fichiers Google Drive fonctionnent. Dans Drive, ouvrez Partager, choisissez l’accès « Tous les utilisateurs disposant du lien », copiez le lien et collez-le ici. Le scan ouvre le PDF dans la visionneuse de Google. Pour un autre hébergeur, utilisez un lien public qui se termine par .pdf.",
      },
      {
        question: "Pourquoi mon PDF ne s’ouvre-t-il pas ?",
        answer:
          "Une adresse privée ou indirecte est la cause la plus fréquente. Vérifiez les autorisations, l’expiration du lien, les fichiers déplacés ou supprimés, les redirections de connexion et la terminaison .pdf. Les gros documents peuvent aussi échouer sur une connexion mobile lente.",
      },
      {
        question: "Le scan nécessite-t-il internet ?",
        answer:
          "Oui. Une connexion internet est nécessaire pour récupérer le PDF sur son hébergeur public. Le téléphone reconnaît le motif hors ligne. L’hébergeur, le navigateur et l’appareil décident si le fichier s’affiche ou se télécharge.",
      },
      {
        question: "Comment générer un QR code pour un document PDF ?",
        answer:
          "Publiez le document à une adresse publique directe qui se termine par .pdf. Collez cette adresse dans Qraftt et personnalisez le design. Téléchargez le PNG ou le SVG, scannez le fichier exporté et testez une épreuve imprimée avant de le diffuser.",
      },
      {
        question: "Qraftt peut-il convertir un fichier PDF en QR code ?",
        answer:
          "Qraftt convertit un lien PDF public en QR code statique ; il n’envoie ni ne convertit le fichier lui-même. Hébergez d’abord le document, puis utilisez son adresse publique directe.",
      },
      {
        question: "Que tester avant d’imprimer un QR code PDF ?",
        answer:
          "Vérifiez le PNG ou le SVG exporté sur plusieurs téléphones et avec une connexion mobile normale. Confirmez que le bon document s’ouvre. Assurez-vous qu’aucune connexion n’est demandée et que le texte est lisible. La taille imprimée et le contraste doivent permettre un scan facile.",
      },
    ],
    guidance: {
      title: "Comment fonctionnent les liens PDF et quoi vérifier",
      description:
        "Un QR code PDF contient l’adresse publique du document et non le fichier. L’appareil a besoin d’internet pour le récupérer, et l’hébergeur, le navigateur et l’appareil décident s’il s’ouvre en aperçu ou se télécharge.",
      items: [
        {
          title: "Utiliser une adresse HTTPS directe",
          description:
            "Pointez vers le PDF lui-même avec une adresse publique qui se termine par .pdf, et non vers un tableau de bord privé, un aperçu temporaire ou une session connectée.",
        },
        {
          title: "Vérifier les autorisations et l’expiration",
          description:
            "Ouvrez le lien dans une fenêtre privée et sur un autre appareil pour repérer les accès restreints, les liens de partage expirés et les accès réservés à une organisation.",
        },
        {
          title: "Surveiller les déplacements et redirections",
          description:
            "Un fichier déplacé, une adresse modifiée, un document supprimé, une redirection vers une connexion ou une page de visionneuse peut empêcher le code statique d’ouvrir directement le PDF.",
        },
        {
          title: "Alléger les gros PDF pour le mobile",
          description:
            "Compressez les documents trop lourds si possible, utilisez une typographie lisible et testez sur une connexion mobile pour que le téléchargement lent ne bloque pas l’accès.",
        },
        {
          title: "S’attendre à des différences selon l’appareil",
          description:
            "Le même PDF public peut s’afficher dans un navigateur et se télécharger dans un autre, car les en-têtes de réponse, les réglages du navigateur et les systèmes gèrent les fichiers différemment.",
        },
      ],
    },
    h1: "Générateur de QR code PDF gratuit pour documents publics",
    howTo: [
      {
        title: "Hébergez le PDF publiquement",
        description:
          "Publiez le document sur un site ou un hébergeur de fichiers fiable, et vérifiez que toute personne ayant le lien direct peut l’ouvrir sans se connecter.",
      },
      {
        title: "Collez et vérifiez l’adresse du PDF",
        description:
          "Saisissez le lien public qui se termine par .pdf ou un lien de partage Google Drive, puis scannez l’aperçu sur un autre appareil pour confirmer l’accès public.",
      },
      {
        title: "Vérifiez que les lecteurs peuvent ouvrir le PDF hébergé",
        description:
          "Scannez le QR code final en données mobiles et vérifiez que le lien direct s’ouvre sans connexion. Utilisez le SVG pour la mise en page imprimée et gardez une adresse lisible en secours pour les documents importants.",
      },
    ],
    howToTitle: "Comment créer un QR code PDF",
    introduction:
      "Générez un QR code pour un document PDF public : brochure, menu de restaurant, guide, CV ou catalogue. Collez une adresse publique directe qui se termine par .pdf, ou un lien Google Drive accessible à tous, pour créer et tester un code statique. Qraftt n’envoie, ne copie, n’héberge ni ne diffuse le fichier PDF lui-même. Pour des notices imprimées, utilisez une adresse publique que vous pourrez garder active lors des mises à jour.",
    label: "Générateur de QR code PDF",
    metaDescription:
      "Générateur de QR code PDF gratuit : transformez un lien PDF public en QR code statique. Ajoutez un logo, téléchargez en PNG ou SVG. Sans inscription.",
    related: [],
    seoTitle: "Générateur de QR code PDF gratuit — Sans inscription",
    slug: "pdf-qr-code-generator",
    type: "pdf-link",
    topic: "QR code PDF",
    useCases: [
      {
        title: "Notices d’utilisation",
        description:
          "Reliez un emballage, une étiquette d’équipement ou une carte d’installation à un mode d’emploi public toujours à jour.",
      },
      {
        title: "Rapports et brochures",
        description:
          "Connectez un support imprimé court à un rapport complet, un catalogue, une fiche technique ou une brochure téléchargeable.",
      },
      {
        title: "Programmes d’événements",
        description:
          "Partagez programmes, notes d’intervenants, plans ou informations d’accessibilité depuis les panneaux du lieu et les badges.",
      },
      {
        title: "Menus de restaurant en PDF",
        description:
          "Ouvrez un menu hébergé depuis les cartes de table, tout en gardant le PDF sous le contrôle du restaurant.",
      },
      {
        title: "CV et portfolios",
        description:
          "Ajoutez un lien direct vers un document sur une carte de visite, un dossier de candidature, un badge ou un portfolio imprimé.",
      },
      {
        title: "Catalogues et tarifs",
        description:
          "Reliez vitrines, flyers et fiches de vente à un catalogue ou une liste de prix publique, facile à ouvrir sur téléphone.",
      },
    ],
  },

  "menu-qr-code-generator": {
    badge: "Gratuit · Sans inscription · Lien direct vers le menu",
    explainer: {
      title: "Transformer un lien de menu public en expérience à scanner",
      description:
        "Un QR code de menu relie un support imprimé à une destination publique que vous gérez déjà. Il peut ouvrir un menu web adapté au mobile, un PDF hébergé ou une page de commande. Qraftt enregistre cette adresse directement et n’héberge ni ne modifie la destination.",
      items: [
        {
          title: "Choisir la meilleure destination",
          description:
            "Utilisez un menu web mobile quand les clients doivent lire vite et naviguer facilement. Un PDF public conserve une mise en page soignée, mais peut demander de zoomer ou de télécharger sur certains téléphones. Une page de commande convient si le prestataire autorise l’accès public.",
        },
        {
          title: "Simplifier le scan pour les clients",
          description:
            "Au scan, le téléphone propose d’ouvrir le lien enregistré. Le menu s’affiche ensuite dans un navigateur ou dans l’application du prestataire. Une connexion internet est nécessaire. Qraftt ne s’interpose pas entre le client et votre menu.",
        },
        {
          title: "Le placer là où se prennent les décisions",
          description:
            "Restaurants et cafés peuvent utiliser chevalets de table, comptoirs, tickets et vitrines. Bars, food trucks, hôtels et autres lieux d’accueil peuvent l’ajouter aux affiches, flyers, emballages, cartes de chambre ou zones de service faciles à scanner.",
        },
        {
          title: "Télécharger et tester le visuel final",
          description:
            "Choisissez le PNG pour les documents courants ou le SVG pour l’impression à l’échelle. Scannez le fichier sur plusieurs téléphones, puis testez une épreuve imprimée à la taille, la distance, l’éclairage et le support réels. Vérifiez que le menu est public, à jour, rapide et lisible sur mobile.",
        },
      ],
    },
    faq: [
      {
        question: "Comment créer un QR code pour un menu ?",
        answer:
          "Publiez le menu en ligne, collez son lien public et testez le code téléchargé.",
      },
      {
        question: "Le QR code de mon menu expire-t-il ?",
        answer:
          "Non. Le code statique n’a ni date d’expiration, ni période d’essai, ni limite de scans. Il fonctionne tant que votre menu reste en ligne à la même adresse publique.",
      },
      {
        question: "Qraftt héberge-t-il le menu de mon restaurant ?",
        answer:
          "Non. Qraftt n’envoie ni n’héberge de menus. Saisissez une page ou un fichier de menu public que vous gérez déjà ; le QR code enregistre cette destination directement.",
      },
      {
        question: "Le menu peut-il changer après l’impression du QR code ?",
        answer:
          "Oui, tant que le menu reste à la même adresse publique. Si votre hébergeur donne un nouveau lien à chaque PDF envoyé, mettez une page de menu permanente sur votre site et mettez à jour le lien du PDF sur cette page. Les cartes de table déjà imprimées continuent d’ouvrir la page du menu.",
      },
      {
        question: "Puis-je lier un menu au format PDF ?",
        answer:
          "Oui. Un QR code de menu peut pointer vers un PDF public. Pour une lecture plus confortable sur mobile, privilégiez un menu web adapté.",
      },
      {
        question: "Les clients passent-ils par une page Qraftt ?",
        answer:
          "Non. Les clients ouvrent directement l’adresse du restaurant ou du menu encodée. Il n’y a aucune redirection Qraftt entre le scan et la destination.",
      },
      {
        question: "Les clients ont-ils besoin d’une application pour scanner le menu ?",
        answer:
          "Non. La plupart des clients peuvent scanner le menu avec l’appareil photo d’un téléphone récent. Le menu s’ouvre ensuite dans un navigateur, selon l’appareil, l’application photo et la destination.",
      },
      {
        question: "Le scan nécessite-t-il internet ?",
        answer:
          "Oui. Une connexion internet est nécessaire pour charger le menu, le PDF ou la page de commande hébergés. Le téléphone reconnaît le motif hors ligne, mais testez la couverture du lieu et le WiFi invité avant de vous y fier.",
      },
      {
        question: "Le QR code peut-il ouvrir directement une page de commande en ligne ?",
        answer:
          "Oui. Le code peut ouvrir directement une page de commande publique. La plateforme de commande contrôle la disponibilité, la connexion, le paiement et le comportement de la page ; Qraftt encode seulement son adresse.",
      },
      {
        question: "Mon menu doit-il être en ligne ?",
        answer:
          "Oui. Le menu doit être accessible par un lien HTTP ou HTTPS public, et vos clients ont besoin d’internet. Qraftt n’envoie ni n’héberge le fichier ou la page.",
      },
      {
        question: "Que se passe-t-il quand un client scanne le QR code du menu ?",
        answer:
          "L’appareil photo ou le scanner compatible lit le lien et propose de l’ouvrir. Le menu public peut s’afficher dans un navigateur, une visionneuse PDF ou un service de commande, selon la destination et l’appareil.",
      },
      {
        question: "Où placer les QR codes de menu ?",
        answer:
          "Choisissez des endroits faciles d’accès : chevalets de table, comptoirs, tickets, affiches, flyers, vitrines, cartes de chambre ou inserts d’emballage. Gardez le motif plat, bien éclairé, sans reflets, et assez grand pour la distance de scan prévue.",
      },
    ],
    faqTitle: "FAQ : QR code de menu",
    guidance: {
      title: "Choisir et dépanner votre menu numérique",
      description:
        "Un menu web mobile est en général le plus simple à mettre à jour et à lire sur téléphone. Les menus PDF et les pages de commande en ligne fonctionnent aussi, mais l’accès, le chargement, l’aperçu et le paiement dépendent du service qui les héberge.",
      items: [
        {
          title: "Préférer un menu web mobile",
          description:
            "Un menu web adapté au mobile se met à jour, se parcourt et se lit en général plus facilement, sans pincer l’écran. Gardez à jour les prix, la disponibilité, les allergènes et les informations alimentaires.",
        },
        {
          title: "Réserver le PDF aux documents fixes",
          description:
            "Un PDF conserve un menu mis en page, mais ses autorisations publiques, son poids, sa lisibilité sur mobile, son aperçu et son téléchargement dépendent de l’hébergeur et de l’appareil.",
        },
        {
          title: "Contrôler l’accès aux pages de commande",
          description:
            "Une page de commande en ligne peut gérer retrait ou service à table, mais la plateforme contrôle les connexions, la disponibilité par région, les cookies, le paiement et son traitement.",
        },
        {
          title: "Dépanner la destination",
          description:
            "Testez les liens privés ou expirés, les connexions inattendues, les adresses modifiées, les redirections et la lenteur de chargement sur une connexion mobile ordinaire.",
        },
        {
          title: "Tester dans le vrai lieu",
          description:
            "Vérifiez la couverture mobile ou le WiFi invité, les reflets sur les supports de table, la distance de scan en position assise, l’éclairage et la taille imprimée finale avant d’afficher le code.",
        },
      ],
    },
    h1: "Générateur de QR code menu restaurant gratuit",
    howTo: [
      {
        title: "Publiez un menu adapté au mobile",
        description:
          "Utilisez une page de restaurant publique, une page de commande ou un fichier de menu que les clients peuvent ouvrir sans se connecter.",
      },
      {
        title: "Collez et testez l’adresse",
        description:
          "Saisissez la destination du menu et scannez l’aperçu sur un téléphone pour vérifier la lisibilité, la vitesse de chargement et les prix actuels.",
      },
      {
        title: "Vérifiez le menu depuis la place du client",
        description:
          "Utilisez le SVG pour une carte de table. Scannez à la vraie distance de lecture et en données mobiles. Contrôlez les prix actuels et vérifiez que le menu s’ouvre sans demander de compte.",
      },
    ],
    howToTitle: "Comment créer un QR code de menu",
    introduction:
      "Créez un QR code de menu de restaurant qui mène vos clients vers un menu numérique public, un PDF hébergé ou une page de commande. Qraftt valide le lien et génère un QR code statique. Le scan ouvre directement la destination, sans inscription, sans envoi de fichier de menu et sans redirection Qraftt.",
    label: "Générateur de QR code menu",
    metaDescription:
      "Générateur de QR code menu gratuit : reliez un menu numérique public, un PDF ou une page de commande, personnalisez et téléchargez en PNG ou SVG.",
    related: [],
    seoTitle: "Générateur de QR code menu restaurant gratuit — Sans inscription",
    slug: "menu-qr-code-generator",
    type: "menu",
    topic: "QR code menu de restaurant",
    useCases: [
      {
        title: "Tables de restaurant",
        description:
          "Aidez les clients installés à ouvrir le menu à jour des plats et des boissons sans attendre un exemplaire imprimé.",
      },
      {
        title: "Comptoirs de vente à emporter",
        description:
          "Reliez panneaux et cartes de comptoir à un menu, aux consignes de retrait ou à une page de commande.",
      },
      {
        title: "Chambres d’hôtel et salles de réception",
        description:
          "Connectez cartes de room service, tables d’événement et supports d’accueil à la bonne page de menu.",
      },
      {
        title: "Vitrines et trottoirs",
        description:
          "Laissez les passants consulter le menu avant d’entrer, à condition que le code soit grand et facile à scanner en sécurité.",
      },
      {
        title: "Bars, cafés et food trucks",
        description:
          "Partagez boissons, plats du jour, options de retrait ou un menu numérique compact depuis les comptoirs, ardoises, emballages et guichets.",
      },
      {
        title: "Flyers, tickets et emballages",
        description:
          "Donnez aux clients fidèles un accès testé au menu actuel depuis les sacs à emporter, les promotions imprimées et les tickets.",
      },
    ],
  },

  "vcard-qr-code-generator": {
    badge: "Partagez vos coordonnées instantanément",
    explainer: {
      title: "Transformer une carte imprimée en contact enregistrable",
      description:
        "Un QR code vCard contient les coordonnées choisies à l’intérieur du symbole. Quand une personne le scanne avec un téléphone compatible, elle peut consulter la fiche contact et décider de l’enregistrer.",
      items: [
        {
          title: "Partager les informations utiles",
          description:
            "Indiquez un nom, une entreprise, un poste, un numéro de mobile, un e-mail et un site web. Laissez vides les champs facultatifs qui ne doivent pas figurer dans le contact enregistré.",
        },
        {
          title: "L’ajouter à une carte de visite",
          description:
            "Imprimez-le sur vos cartes de visite avec assez d’espace libre et de contraste. Une courte invite comme « Scannez pour enregistrer mon contact » explique ce qui va se passer.",
        },
        {
          title: "Laisser le scanner afficher un aperçu",
          description:
            "Le téléphone lit la vCard intégrée et ouvre un aperçu du contact. La personne peut vérifier les informations avant de les ajouter à son répertoire.",
        },
        {
          title: "Télécharger et tester avant l’impression",
          description:
            "Choisissez le PNG pour les documents courants ou le SVG pour une impression à l’échelle. Scannez le fichier exporté, puis testez une épreuve physique à sa taille finale.",
        },
      ],
    },
    faq: [
      {
        question: "Comment créer un QR code vCard ?",
        answer:
          "Saisissez les coordonnées, générez le code et testez l’importation du contact.",
      },
      {
        question: "Quelles informations la vCard peut-elle contenir ?",
        answer:
          "Une vCard Qraftt peut contenir un prénom et un nom, une organisation, un poste, un numéro de mobile international, une adresse e-mail et un site web. Seul le nom est obligatoire ; les champs facultatifs laissés vides sont omis.",
      },
      {
        question: "Quelle version de vCard est générée ?",
        answer:
          "Qraftt génère une vCard 4.0. Les données utilisent des champs de contact standard, un formatage de lignes normalisé et du texte échappé.",
      },
      {
        question: "Puis-je modifier le contact après l’impression ?",
        answer:
          "Non. La vCard imprimée conserve la fiche d’origine. Créez et imprimez un nouveau QR code dès qu’une information change.",
      },
      {
        question: "Qraftt conserve-t-il mes coordonnées ?",
        answer:
          "Les champs de votre vCard sont traités par Qraftt pour générer l’aperçu et les exports. Ils ne sont pas enregistrés comme un design, sauf si vous choisissez de les sauvegarder dans votre compte. Le QR code statique téléchargé contient directement les coordonnées.",
      },
      {
        question: "Cela fonctionne-t-il sur iPhone et sur Android ?",
        answer:
          "Oui. Les vCard standard fonctionnent sur la plupart des iPhone et Android récents. Les libellés, l’ordre des champs et les écrans d’enregistrement varient selon le système, le scanner et l’application de contacts : testez des appareils représentatifs.",
      },
      {
        question: "Le scan enregistre-t-il automatiquement le contact ?",
        answer:
          "Non. Sur les scanners compatibles, le scan ouvre un aperçu ou une invite d’importation. La personne doit vérifier les informations et confirmer l’enregistrement.",
      },
      {
        question: "Puis-je ajouter une photo ou un logo au contact enregistré ?",
        answer:
          "Non. Ce générateur n’intègre ni photo ni logo dans le contact enregistré. Un logo ajouté dans les options de design ne modifie que l’apparence du QR code.",
      },
      {
        question: "Comment saisir le numéro de mobile et l’adresse e-mail ?",
        answer:
          "Utilisez un numéro de mobile complet avec l’indicatif du pays et une adresse e-mail vérifiée avec soin. Qraftt contrôle seulement le format autorisé et la longueur de 7 à 15 chiffres ; il ne vérifie pas que le numéro existe.",
      },
      {
        question: "Les informations d’un QR code vCard sont-elles privées ?",
        answer:
          "Non. Toute personne qui scanne ou décode le code peut lire les champs du contact. N’incluez que des informations destinées au public et évitez les numéros personnels, les boîtes mail privées ou les adresses internes si le code est largement affiché.",
      },
      {
        question: "Le scan d’une vCard nécessite-t-il internet ?",
        answer:
          "Non. La fiche contact intégrée se lit sans contacter Qraftt ni charger de site web. Internet n’est utile que si la personne ouvre un site inclus ou fait une autre action en ligne après l’enregistrement.",
      },
      {
        question: "Puis-je ajouter plusieurs numéros ou adresses e-mail ?",
        answer:
          "Non. Ce générateur prend actuellement en charge un seul numéro de mobile et une seule adresse e-mail par vCard. Choisissez les meilleures coordonnées publiques ou créez des codes distincts selon les rôles.",
      },
      {
        question: "Pourquoi les champs enregistrés s’affichent-ils différemment sur un autre téléphone ?",
        answer:
          "Les applications de contacts interprètent et nomment les champs vCard de façon différente. Testez le code final sur des iPhone et des Android représentatifs et vérifiez le nom, le mobile, l’e-mail, l’organisation, le poste et le site web avant d’imprimer.",
      },
      {
        question: "Comment fonctionne un QR code vCard ?",
        answer:
          "Il stocke directement une fiche contact vCard structurée dans le motif. Un scanner compatible lit la fiche, affiche ses champs et laisse la personne décider de l’enregistrer.",
      },
      {
        question: "Comment générer un QR code pour une carte de visite ?",
        answer:
          "Saisissez les coordonnées à partager, personnalisez le design et téléchargez le PNG ou le SVG. Ajoutez l’image exportée à la carte, gardez une marge claire autour du motif et testez une épreuve imprimée avant de commander les exemplaires.",
      },
    ],
    guidance: {
      title: "Préparer des coordonnées que l’on enregistre en confiance",
      description:
        "Une bonne vCard garde chaque champ exact, reconnaissable et adapté à un partage public. Qraftt encode une fiche vCard 4.0 ; c’est le téléphone qui contrôle l’aperçu, les libellés des champs et la confirmation finale.",
      items: [
        {
          title: "Commencer par un nom reconnaissable",
          description:
            "Saisissez au moins un prénom ou un nom, écrit comme il doit apparaître dans un répertoire. Ajoutez l’organisation et le poste seulement s’ils aident à identifier la personne ou son rôle.",
        },
        {
          title: "Écrire le numéro de mobile au format international",
          description:
            "Incluez l’indicatif du pays pour que le numéro enregistré reste utile partout. Qraftt accepte les espaces et séparateurs courants, contrôle seulement le format autorisé et la longueur de 7 à 15 chiffres, et encode le champ comme numéro mobile ; il ne vérifie pas que le numéro existe.",
        },
        {
          title: "Vérifier l’e-mail caractère par caractère",
          description:
            "Utilisez une boîte actuelle, personnelle, par fonction ou professionnelle, que la personne consulte vraiment. La validation repère les adresses mal formées, mais pas une faute de frappe dans une adresse par ailleurs valide.",
        },
        {
          title: "Utiliser une adresse web publique",
          description:
            "Ajoutez l’adresse complète d’un site ou d’un profil public et testez-la sur mobile. Évitez les tableaux de bord privés, les liens temporaires, les pages sous connexion et les destinations qui exposent des informations internes.",
        },
        {
          title: "Conserver les caractères spéciaux",
          description:
            "Les barres obliques inverses, la ponctuation, les virgules, les points-virgules et les sauts de ligne sont échappés dans le texte de la vCard pour ne pas casser les champs du contact.",
        },
        {
          title: "Tester tout le parcours d’enregistrement",
          description:
            "Scannez si possible sur iPhone et sur Android, ouvrez l’invite de contact, enregistrez un contact de test et contrôlez chaque champ, sans vous contenter de l’aperçu du QR code.",
        },
        {
          title: "Traiter le logo séparément",
          description:
            "Un logo ajouté depuis votre appareil est placé au centre du QR code pour l’image de marque, mais il n’est pas intégré comme photo de profil dans la vCard enregistrée.",
        },
        {
          title: "Protéger la confidentialité du contact",
          description:
            "Chaque champ inclus est lisible dans les données du code statique. Qraftt n’envoie pas la fiche et ne suit pas les scans, mais toute personne qui a accès au code peut décoder et copier les coordonnées.",
        },
        {
          title: "Savoir quand refaire le code imprimé",
          description:
            "Le code téléchargé contient la vCard d’origine et n’utilise aucune redirection Qraftt. Si un mobile, un e-mail, un poste, une entreprise ou un site web change, générez et diffusez un nouveau code.",
        },
      ],
    },
    h1: "Générateur de QR code vCard gratuit pour cartes de visite",
    howTo: [
      {
        title: "Saisissez le nom du contact",
        description:
          "Ajoutez au moins un prénom ou un nom, puis seulement les informations professionnelles ou personnelles que vous voulez partager.",
      },
      {
        title: "Vérifiez le mobile, l’e-mail et le site web",
        description:
          "Contrôlez le format international du numéro de mobile, vérifiez l’e-mail caractère par caractère et ouvrez le site web sur un appareil mobile.",
      },
      {
        title: "Contrôlez les champs avant l’impression",
        description:
          "Téléchargez le QR code vCard en SVG pour une carte de visite ou en PNG pour le partage. Scannez et enregistrez un contact de test sur iPhone et Android pour voir quels champs apparaissent.",
      },
    ],
    howToTitle: "Comment créer un QR code vCard",
    introduction:
      "Utilisez ce générateur de QR code vCard pour partager un contact enregistrable sur une carte de visite, un badge, un CV ou un document remis. Ajoutez un nom, une entreprise, un poste, un téléphone, un e-mail et un site web. Qraftt génère un QR code statique sans inscription, sans redirection et sans suivi des scans ; les aperçus et exports sont traités sur son serveur.",
    label: "Générateur de QR code vCard",
    metaDescription:
      "Générateur de QR code vCard gratuit : mettez un contact enregistrable sur votre carte de visite. Ajoutez nom, téléphone et e-mail, puis téléchargez en PNG ou SVG.",
    related: [],
    seoTitle: "Générateur de QR code vCard gratuit pour carte de visite",
    slug: "vcard-qr-code-generator",
    type: "vcard",
    topic: "QR code vCard",
    useCases: [
      {
        title: "Cartes de visite imprimées",
        description:
          "Ajoutez un contact prêt à enregistrer sans surcharger la carte avec une longue adresse e-mail, un site web, un poste et un numéro de mobile.",
      },
      {
        title: "Cartes de réseautage et badges",
        description:
          "Aidez vos contacts en salon à enregistrer des coordonnées exactes pendant une courte conversation, au lieu de les retaper plus tard.",
      },
      {
        title: "Cartes de freelances et consultants",
        description:
          "Regroupez un mobile direct, une adresse professionnelle, un rôle et l’adresse d’un portfolio dans une seule fiche pour vos futurs clients.",
      },
      {
        title: "Équipes commerciales et service client",
        description:
          "Donnez à chaque collaborateur une carte propre à son rôle qui enregistre le bon contact, et non un simple standard.",
      },
      {
        title: "Accueil et prise de rendez-vous",
        description:
          "Placez un contact public du lieu ou de l’équipe sur les cartes et supports d’accueil, pour les questions et les réservations futures.",
      },
      {
        title: "Portfolios et CV",
        description:
          "Reliez un document de candidature imprimé à une fiche contact structurée, tout en gardant le site ou le portfolio facile à rouvrir.",
      },
    ],
  },

  "image-qr-code-generator": {
    badge: "Gratuit · Sans inscription · Sans expiration",
    explainer: {
      title: "Transformer une photo en QR code",
      description:
        "Un QR code est trop petit pour contenir une photo classique. Il contient donc l’adresse de l’image en ligne. Au scan, le téléphone ouvre cette adresse et affiche la photo.",
      items: [
        {
          title: "Mettre l’image en ligne",
          description:
            "Placez la photo sur votre site ou chez un hébergeur de confiance. Copiez ensuite son lien public direct. Qraftt ne reçoit pas le fichier et ne le stocke pas.",
        },
        {
          title: "Utiliser un lien direct",
          description:
            "L’adresse doit se terminer par .png, .jpg, .jpeg, .webp, .gif ou .avif. Pour un album ou une page contenant plusieurs photos, choisissez le type URL dans le générateur.",
        },
        {
          title: "Penser à l’affichage mobile",
          description:
            "Une image trop lourde s’ouvre lentement. Réduisez son poids et vérifiez-la avec une connexion mobile ordinaire.",
        },
        {
          title: "Télécharger et tester",
          description:
            "Choisissez le PNG pour un document ou le SVG pour l’impression. Scannez le fichier final sur plusieurs téléphones avant de lancer un tirage.",
        },
      ],
    },
    faq: [
      {
        question: "Comment transformer une image en QR code ?",
        answer:
          "Mettez l’image en ligne, copiez son lien public direct et collez-le dans Qraftt. Personnalisez le code, téléchargez-le en PNG ou SVG, puis scannez-le pour vérifier que la bonne photo s’ouvre.",
      },
      {
        question: "Le générateur de QR code image est-il gratuit ?",
        answer:
          "Oui. La création, la personnalisation et le téléchargement sont gratuits et ne demandent pas de compte.",
      },
      {
        question: "Le QR code d’une image expire-t-il ?",
        answer:
          "Non. Le code statique n’a ni date d’expiration ni limite de scans. Il cesse d’être utile seulement si l’image est supprimée, déplacée ou rendue privée.",
      },
      {
        question: "Puis-je importer une photo directement dans Qraftt ?",
        answer:
          "Non. Qraftt n’héberge pas la photo de destination. Elle doit déjà être accessible en ligne, sans connexion à un compte.",
      },
      {
        question: "Comment créer un QR code pour plusieurs photos ?",
        answer:
          "Créez un album ou une galerie en ligne accessible par lien, puis utilisez le type URL. Le type image ouvre un seul fichier.",
      },
      {
        question: "Puis-je changer la photo après l’impression ?",
        answer:
          "Oui, si la nouvelle image garde exactement la même adresse. Si l’adresse change, il faut créer et imprimer un nouveau code.",
      },
      {
        question: "Quelle différence avec l’ajout d’un logo ?",
        answer:
          "Le logo est une décoration placée au centre du QR code. L’image de destination est la photo qui s’ouvre après le scan. L’un ne modifie pas l’autre.",
      },
      {
        question: "Pourquoi ma photo ne s’ouvre-t-elle pas ?",
        answer:
          "Le lien est souvent privé, expiré ou indirect. Ouvrez-le dans une fenêtre de navigation privée : la photo doit s’afficher sans demander de connexion.",
      },
    ],
    guidance: {
      title: "Bien préparer le lien de l’image",
      description:
        "Le résultat dépend surtout du lien. Vérifiez qu’il est public, stable et rapide avant d’imprimer, car un QR code statique garde l’adresse d’origine.",
      items: [
        {
          title: "Vérifier l’accès public",
          description:
            "Ouvrez le lien sur un appareil qui n’est pas connecté à votre compte. Aucun mot de passe ne doit être demandé.",
        },
        {
          title: "Garder une adresse stable",
          description:
            "Évitez les liens temporaires. Si vous déplacez ou supprimez le fichier, le code imprimé mènera à une page introuvable.",
        },
        {
          title: "Protéger les photos privées",
          description:
            "Une image publique peut être vue par toute personne qui a le lien. N’y placez pas de portrait privé ni de document confidentiel.",
        },
        {
          title: "Imprimer assez grand",
          description:
            "Gardez un fort contraste et une marge vide autour du code. Testez-le à la distance réelle de lecture.",
        },
      ],
    },
    h1: "Générateur de QR code image gratuit",
    howTo: [
      {
        title: "Mettez la photo en ligne",
        description:
          "Utilisez votre site ou un hébergeur qui fournit un lien public direct vers le fichier image.",
      },
      {
        title: "Collez le lien de l’image",
        description:
          "Saisissez l’adresse, puis scannez l’aperçu pour confirmer que la bonne photo s’affiche.",
      },
      {
        title: "Téléchargez et testez le QR code",
        description:
          "Exportez en PNG ou SVG. Scannez le fichier final avec un téléphone non connecté à votre compte avant d’imprimer.",
      },
    ],
    howToTitle: "Comment transformer une photo en QR code",
    introduction:
      "Transformez une image en QR code gratuitement, sans inscription. Mettez votre photo en ligne, collez son lien public et téléchargez un QR code qui l’ouvre au scan. Le code est statique : il n’expire pas et ne passe par aucune redirection Qraftt. Les liens PNG, JPG, WebP, GIF et AVIF sont acceptés, ainsi que les liens Google Drive vers une image accessible à tous.",
    label: "Générateur de QR code image",
    metaDescription:
      "Transformez une photo ou une image en QR code gratuit. Collez le lien public, ajoutez un logo et téléchargez en PNG ou SVG. Sans inscription ni expiration.",
    related: [],
    seoTitle: "Image en QR code gratuit — Sans inscription",
    slug: "image-qr-code-generator",
    type: "image-url",
    topic: "QR code image",
    useCases: [
      {
        title: "Expositions et photographes",
        description:
          "Reliez un cartel, une carte ou un tirage à la version numérique d’une photo.",
      },
      {
        title: "Emballages et produits",
        description:
          "Ouvrez un schéma de montage, une photo de détail ou un guide des tailles depuis l’étiquette.",
      },
      {
        title: "Événements",
        description:
          "Partagez l’affiche, le plan du lieu ou une photo souvenir depuis une invitation ou un panneau.",
      },
      {
        title: "Portfolios et cartes de visite",
        description:
          "Montrez une réalisation précise à partir d’un petit support imprimé.",
      },
    ],
  },
  "google-drive-qr-code-generator": {
    "badge": "Gratuit · Sans inscription · Fichiers et dossiers",
    "explainer": {
      "title": "Ce qui se passe au moment du scan",
      "description": "Le code contient le lien Drive lui-même. C’est Google qui décide qui peut l’ouvrir et qui affiche le fichier dans sa visionneuse.",
      "items": [
        {
          "title": "Les fichiers s’ouvrent dans la visionneuse",
          "description": "Les PDF, images, vidéos et présentations s’ouvrent en général dans le navigateur, ou dans l’application Drive si elle est installée. Le visiteur peut télécharger le fichier, sauf si vous avez désactivé cette option."
        },
        {
          "title": "Un dossier montre tout son contenu",
          "description": "Le lien d’un dossier affiche tous ses fichiers, y compris ceux que vous ajoutez plus tard. Vérifiez qu’il ne contient aucun document privé avant d’imprimer."
        },
        {
          "title": "Vos autorisations s’appliquent toujours",
          "description": "Le code ne contourne pas le partage. Si l’accès est limité, le visiteur voit une page de demande d’accès au lieu du fichier."
        }
      ]
    },
    "faq": [
      {
        "question": "Peut-on créer un QR code pour un dossier Google Drive ?",
        "answer": "Oui. Partagez le dossier avec tous les utilisateurs disposant du lien, copiez le lien et collez-le ici. Le scan affiche les fichiers du dossier."
      },
      {
        "question": "Pourquoi mon QR code demande-t-il une autorisation d’accès ?",
        "answer": "Le fichier est en accès limité et le compte de ce téléphone n’est pas autorisé. Ajoutez cette personne dans Partager, ou choisissez Tous les utilisateurs disposant du lien si le fichier peut être public. Scannez ensuite à nouveau. Si le lien est le même, il ne faut pas refaire le code."
      },
      {
        "question": "Puis-je changer le fichier sans changer le QR code ?",
        "answer": "Oui, pour les fichiers importés comme les PDF et les images. Gérer les versions, dans Drive, permet d’importer une nouvelle version sous le même lien. Un document Google Docs ou Slides se met à jour quand vous le modifiez."
      },
      {
        "question": "Faut-il un compte Google pour ouvrir le fichier ?",
        "answer": "Non, si l’accès général est ouvert à tous les utilisateurs disposant du lien. Si le fichier est partagé avec certaines personnes seulement, elles doivent se connecter."
      },
      {
        "question": "Le QR code Google Drive expire-t-il ?",
        "answer": "Le code statique n’a ni date de fin ni limite de scans. Il fonctionne tant que le fichier reste dans Drive et reste partagé."
      },
      {
        "question": "Qraftt voit-il ou garde-t-il mon fichier ?",
        "answer": "Non. Qraftt reçoit seulement le lien, pour dessiner le code. Il ne se connecte pas à Google Drive et ne vérifie pas si le fichier est partagé."
      },
      {
        "question": "Est-ce gratuit ?",
        "answer": "Oui. Vous pouvez créer et télécharger le code sans compte, sans filigrane et sans paiement."
      }
    ],
    "faqTitle": "QR code Google Drive : questions fréquentes",
    "guidance": {
      "title": "Éviter les problèmes courants avec Google Drive",
      "description": "Quand un code Drive ne fonctionne pas, le problème vient presque toujours du partage. Vérifiez ces points avant d’imprimer.",
      "items": [
        {
          "title": "Public ou privé : les deux fonctionnent",
          "description": "Un QR code ne rend pas un fichier public. Avec Tous les utilisateurs disposant du lien, toute personne qui scanne peut l’ouvrir. En accès limité, seules les personnes ajoutées le peuvent, après connexion. Google explique ces options dans Partager des fichiers depuis Google Drive et la mise à jour d’un fichier dans Vérifier l’activité et les versions.",
          "descriptionParts": [
            { "text": "Un QR code ne rend pas un fichier public. Avec Tous les utilisateurs disposant du lien, toute personne qui scanne peut l’ouvrir. En accès limité, seules les personnes ajoutées le peuvent, après connexion. Google explique ces options dans " },
            { "text": "Partager des fichiers depuis Google Drive", "href": "https://support.google.com/drive/answer/2494822?hl=fr" },
            { "text": " et la mise à jour d’un fichier dans " },
            { "text": "Vérifier l’activité et les versions", "href": "https://support.google.com/drive/answer/2409045?hl=fr" },
            { "text": "." },
          ]
        },
        {
          "title": "Testez sans être connecté",
          "description": "Ouvrez le lien dans une fenêtre de navigation privée. Votre compte peut toujours ouvrir le fichier, donc un test en étant connecté cache le problème."
        },
        {
          "title": "Remplacez le fichier, gardez le code",
          "description": "Pour mettre à jour un PDF ou une image, utilisez Gérer les versions dans Drive et importez la nouvelle version. Le lien ne change pas et le code imprimé fonctionne toujours."
        },
        {
          "title": "Ne supprimez pas le fichier",
          "description": "Un code statique garde le lien d’origine. Il cesse de fonctionner si vous supprimez le fichier, le rendez privé ou fermez le compte propriétaire."
        },
        {
          "title": "Comptes professionnels et scolaires",
          "description": "Certaines organisations bloquent le partage public. Si l’option Tous les utilisateurs disposant du lien n’apparaît pas, demandez à l’administrateur."
        },
        {
          "title": "Ne partagez que du contenu public",
          "description": "Toute personne qui photographie le code peut ouvrir le lien. N’utilisez pas cette méthode pour des pièces d’identité, des contrats ou des fichiers clients."
        }
      ]
    },
    "h1": "Créer un QR code pour un fichier ou dossier Google Drive",
    "howTo": [
      {
        "title": "Ouvrez les réglages de partage",
        "description": "Dans Google Drive, faites un clic droit sur le fichier ou le dossier, puis choisissez Partager. Pour un code public, réglez Accès général sur Tous les utilisateurs disposant du lien, avec le rôle Lecteur. Pour un fichier privé, gardez Limité et ajoutez les personnes autorisées."
      },
      {
        "title": "Copiez et collez le lien",
        "description": "Cliquez sur Copier le lien dans Drive, puis collez-le dans le champ ci-dessus. L’aperçu se met à jour avec votre adresse."
      },
      {
        "title": "Testez, puis téléchargez",
        "description": "Scannez l’aperçu avec un téléphone qui n’est pas connecté à votre compte. Si le fichier s’ouvre, téléchargez le SVG pour l’impression ou le PNG pour les écrans."
      }
    ],
    "howToTitle": "Comment créer un QR code pour un fichier Google Drive",
    "introduction": "Transformez un lien de partage Google Drive en QR code qui ouvre votre fichier ou votre dossier sur n’importe quel téléphone : PDF, photos, vidéos, présentations ou dossier complet. Choisissez qui peut l’ouvrir, collez le lien, puis téléchargez un code statique. Qraftt ne se connecte pas à votre compte Google et ne reçoit jamais le fichier.",
    "label": "QR code Google Drive",
    "metaDescription": "Créez un QR code gratuit pour un fichier ou un dossier Google Drive. Collez le lien de partage et téléchargez en PNG, SVG ou PDF. Sans inscription.",
    "related": [
      "pdf-qr-code-generator",
      "image-qr-code-generator",
      "google-docs-qr-code-generator",
      "url-qr-code-generator"
    ],
    "seoTitle": "QR code Google Drive gratuit, fichier ou dossier",
    "slug": "google-drive-qr-code-generator",
    "type": "url",
    "topic": "QR code Google Drive",
    "useCases": [
      {
        "title": "Supports de cours",
        "description": "Affichez un code pour que les élèves ouvrent un dossier d’exercices, de présentations et d’enregistrements."
      },
      {
        "title": "Photos d’événement",
        "description": "Imprimez sur les tables un code qui ouvre un dossier de photos partagé."
      },
      {
        "title": "Notices et certificats",
        "description": "Reliez une étiquette ou un emballage à un PDF que vous pouvez mettre à jour sans réimprimer."
      },
      {
        "title": "Portfolio et CV",
        "description": "Ajoutez à votre carte de visite un code qui ouvre un PDF ou un dossier de réalisations."
      },
      {
        "title": "Documents d’équipe",
        "description": "Affichez dans un atelier ou un magasin un code vers les plannings, formulaires et consignes qui peuvent être publics."
      }
    ]
  },
};
