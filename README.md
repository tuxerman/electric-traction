# WAP-4 vs WAP-7

An interactive guide to two Indian Railways electric locomotives. The WAP-4 uses a tap changer and DC motors. The WAP-7 uses IGBT converters and three-phase motors. Live at https://etraction.sriramp.me/.

It is a small static site. The home page lists the parts: how each loco works, the DC link, motoring and braking, feedback loops, a side-by-side driving simulator and an About page.

The simulator is a rough model built from published ratings. It is not a certified simulation.

## Running it

Open `index.html` in a browser, or serve the folder with any static file server. There is no build step.

## Files

- `index.html` (home), `wap-4.html`, `wap-7.html`, `dc-link.html`, `power.html`, `feedback.html`, `drive.html` (simulator), `about.html`. The navigation and `<head>` are repeated in each page, so change them everywhere.
- `index.md`: a plain Markdown version of all the text. Update it by hand when the copy changes.
- `style.css`: styles and colour tokens.
- `hero.js`: home page artwork. `layout.js`: floor plans and cabinet. `dclink.js`: line-voltage slider. `flow.js`: motoring and braking. `loops.js`: feedback diagrams. `sim.js`: the simulator. `common.js`: shared SVG helpers and side views.
- `og.png`: share image.

## Sources

Specs come from these documents:

- [CLW / Hind Rectifiers IGBT propulsion manual](https://clw.indianrailways.gov.in/uploads/3phase/Operatinal%20%26%20maintance%20%26%20troubleshoting%20manual.pdf)
- [IRIMEE, Introduction to Electric Locomotive](https://rskr.irimee.in/sites/default/files/Electric%20Locomotive.pdf)
- [CLW WAG9 main transformer specification](https://clw.indianrailways.gov.in/uploads/Specification%20Main%20Trasformer%206531%20KVA.pdf)
- [RDSO loco specification](https://rdso.indianrailways.gov.in/uploads/files/Specification%20No%20RDSO_2008_EL_SPEC_0066_%20Rev_%200%20Low%20Speed%20FRIEGHT%20(1).pdf)
- [RDSO, Head on Generation paper](https://rskr.irimee.in/sites/default/files/Paper%20on%20HOG.pdf)
- [Medha hotel load converter presentation](https://rskr.irimee.in/sites/default/files/MEDHA%20HOTEL%20LOAD%20.pdf)
- [IRFCA, Inside WAP-4](https://irfca.org/members/sites/zubin/WAP4.html)
- [IRFCA, Electric Loco Tap Changer Operation](https://irfca.org/docs/tapchanger.html)
- [IRFCA, cab photos of electric locomotives](https://irfca.org/gallery/Locos/Electric/electric_cab_photos)
