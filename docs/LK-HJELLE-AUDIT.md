# LK Hjelle catalogue audit — 30 November 2026

Audited the current linked NOVOOI products against their Drive sources using the production LibreDWG extractor. Original Drive files have not been changed or removed. The presentation manifest is `public/hjelle-catalog.js`.

## Verified primary sources

| Store product ID | Product | Catalogue behaviour |
|---|---|---|
| 57636 | Arena | One DWG archive; 2-/3-seater changes geometry, 14 cm arms. Representative lengths 198/223 cm; actual file dimensions remain visible. Excludes chaise/corner/ottoman models from this product. |
| 58080 | Hal | One DWG archive; 200 cm 2-seater / 230 cm 3-seater. Excludes chair and ottoman. |
| 57717 | Kavai | Metal-leg chair DWG from the working archive. |
| 58153 | Boy | Single Boy DWG. |
| 62839 | Gaia | Single 3-seater DWG. |
| 65828 | Modell 711 | Single walnut-frame chair DWG; separate upholstery and frame. |
| 73613 | Siesta Classic | High-back chair with arms only; excludes Trio, Fiora, low chairs and footstool combinations. |

All listed entries were parsed successfully; their meshes were also rendered for inspection. Textile and wood finishes are approximations, not manufacturer-certified colour matches. Arena, Hal, Kavai and Boy textile family names resolve to the colour numbers specified on its NOVOOI page: Bardal 110, Capture 4301, Hallingdal 227 and Remix 762. The store does not specify exact colour numbers for every other product's textile family; do not present a guessed colour as an exact match.

## Replacement source files required

| Store product ID | Product | Finding |
|---|---|---|
| 56517 | Sia coffee table | Available DWG contains no mesh the current importer can read. |
| 57461 | Falcon First | High-/low-back DWGs contain no readable mesh. |
| 58001 | Falcon First footstool | Ottoman DWG contains no readable mesh. |
| 57462 | Frí | DWGs use unsupported ACIS solid geometry. |
| 58111 | Mio | Both glass/wood DWGs contain no readable mesh. |
| 58132 | AMI | DWGs use unsupported ACIS solid geometry. |
| 61604 | Lobby | DWGs use unsupported ACIS solid geometry. |

These products show an unavailable-model notice rather than broken model buttons. To restore them, obtain GLB, FBX, OBJ with its materials, 3DS, or a mesh-based DWG exported from the supplier's original model. Revit/ArchiCAD archives are not a working substitute in the current browser importer. Do not substitute another product's geometry.

Several generic/2020 photo ZIPs are truncated at approximately 50 MB in Drive itself and have no ZIP directory. Scanning their intact local records recovered photographs, not usable model files. These must not be offered as primary 3D files.

Less (70754) remains outside the linked catalogue because its WooCommerce product is unavailable.

## Validation

- Real supplier DWGs parsed, not filename-only checks.
- Manifest tests cover product-family isolation, geometry swaps and unavailable sources.
- Full application tests, production build and Cloudflare deployment dry run.

## Textile follow-up, version 1.9.11

Swatches, saved selections and the Hjelle renderer now share a product-aware material identifier. English Textile has the same priority as Tekstil, keeping Siesta upholstery separate from its frame. Selecting upholstery after Originalfil re-enables the chosen finish. Gaia has no colour numbers on the store page: its generic family finish remains illustrative and must not be called an exact match.
