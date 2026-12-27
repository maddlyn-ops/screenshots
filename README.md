# Screenshots (Rainette)

App web qui range tes captures d'écran. Elle s'installe sur l'écran d'accueil de l'iPhone, sans App Store et sans compilation.

- On choisit des captures, l'app les avale, lit leur texte, leur donne un titre et les range par étagère.
- On les retrouve par jour, par étagère ou en posant une question.
- Les doublons sont repérés et supprimés de l'app en maintenant un bouton.

## Données

Tout reste sur l'appareil (IndexedDB). La lecture du texte se fait aussi sur l'appareil. Aucune capture n'est envoyée ni stockée dans ce dépôt.
Supprimer l'app de l'écran d'accueil efface les captures qu'elle contient. Les originales restent dans Photos.

## Installer sur iPhone

1. Dans le dépôt : Settings, Pages, « Deploy from a branch », branche `main`, dossier `/ (root)`.
2. Ouvrir l'adresse obtenue dans Safari, puis Partager, « Sur l'écran d'accueil ».

## Fichiers

- `index.html` : écrans et styles
- `app.js` : interface, animations, import, doublons
- `local.js` : stockage et lecture sur l'appareil, recherche par mots
- `icons.js` : icônes
- `sw.js` : fonctionnement sans réseau (réseau d'abord, donc les mises à jour arrivent à l'ouverture)
- `lib/` : Tesseract.js et le modèle de français, `fonts/` : Instrument Sans

Les mêmes fichiers servent à la version hébergée dans Claude. Là, `app.js` utilise le stockage de Claude et Claude lit les images.

## Taille d'écran sur iPhone

- La mise en page suit la hauteur réellement visible (`#fit`), jamais `screen.height`.
- La barre d'état est opaque (`black`). La version translucide raccourcit l'app installée sur iOS 26 et 27 (WebKit 301108, 301994).
- Les marges suivent les zones sûres (`--st` en haut, `--sb` en bas). Tout élément collé à un bord doit les utiliser.

## Licences

Tesseract.js : Apache 2.0. Icônes Lucide : ISC. Instrument Sans : SIL OFL 1.1.
