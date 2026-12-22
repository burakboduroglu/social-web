# Brand assets

The social-web mark is an arched doorway with a speech bubble inside: a private room you enter by invitation. It uses light ink (`#eeedf5`) and lavender (`#b8abff`) on a full-bleed deep violet plate (`#17102e`). It is native SVG geometry with no font or image service dependency.

- `public/assets/social-web-mark.svg`: square 1024 x 1024 mark; used in the shared Brand component (corners rounded in CSS), the favicon and the README.
- `public/assets/social-web-wordmark.svg`: optional horizontal lockup with a rounded plate. Its text uses system fonts; the application itself uses live text for accessible, responsive branding.
- `src/brand.tsx`: shared accessible navigation brand for the auth screens and app sidebar.
- `public/assets/social-preview.svg`: source of the 1280 x 640 GitHub social preview card; `social-preview.png` next to it is the render. Its sign-up panel is a simplified illustration of `src/pages/auth.tsx`. Re-render with `rsvg-convert -w 1280 -h 640 public/assets/social-preview.svg -o public/assets/social-preview.png`, then upload the PNG by hand under **Settings > General > Social preview** (GitHub has no API for it).

The geometry was traced from a Gemini concept in the studio workspace. Exported project assets are stored in this repository and do not depend on the studio workspace at runtime.

## Pixel illustration sources

UI icons use the MIT-licensed Pixelarticons library. Empty states, error scenes and seeded avatars are native pixel components (`src/components/illustration.tsx`, `src/components/pixel-character.tsx`), so they stay crisp, themeable and dependency-free.

Reference and stock sources for new pixel artwork:

| Source | Use | Licence note |
| --- | --- | --- |
| <https://www.istockphoto.com/tr/illüstrasyon/pixel-art> | Paid stock illustrations | Per-asset iStock licence. Do not hotlink or redistribute previews. |
| <https://pixeliconlibrary.com> | Free pixel icon sets | Check each set's licence; some require attribution. |
| <https://www.magnific.com/free-photos-vectors/pixel-illustration> | Free vectors and photos (Freepik family) | Free tier usually requires attribution; paid plans differ. |

Download chosen assets into the repository, record the source and licence next to the file, and match the existing dark palette (`#b8abff`, `#eeedf5`). Prefer native pixel components for small UI states; use raster or vector art only when it earns the extra weight.
