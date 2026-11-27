# A Walk Through Baku

A small walking guide in English and Azerbaijani for CMPS 570 Software Architecture, Fall 2026. The route starts in Baku’s Old City, passes Maiden Tower and ends at Seaside Boulevard. Use the language buttons at the top to switch the whole guide, including photo descriptions and navigation labels.

[Open the walking guide](https://uzeyiragazadeh-tech.github.io/a-walk-through-baku/) · [Read the architecture report (PDF)](docs/architecture-report.pdf)

![The English guide showing the language buttons, Old City street photograph, three walking stops and visitor notes.](docs/guide-screenshot.jpg)

## How the language switch works

1. `index.html` holds the page structure. Text positions have names such as `data-text="towerHeading"`. `styles.css` controls the layout on phones and larger screens.
2. On first load, `app.js` reads `translations.json`. Each top-level key represents a language. The script creates a button using that language’s own name.
3. When a visitor selects a button, the script fills the named positions with the chosen translation, updates the page language and marks the active button. The selection goes into the URL, so refreshing or sharing `?lang=az` opens the Azerbaijani version. English is the default.

## Adding a language

Copy a complete language entry in `translations.json`. Give it a new language code, set `languageName` and translate the values while keeping the field names. Refresh the page to see the new button. In a separate test copy, adding `tr` produced a working **Türkçe** button and the heading **Bakü’de yürüyüş**. Only the translation file changed.

## Run locally

From the repository folder, run `python -m http.server 8000` and open `http://localhost:8000`. The local server lets the browser read the JSON over HTTP. GitHub Pages serves the same files from the root of `main`.

## Tools and checks

The site uses plain HTML, CSS and JavaScript. OpenAI ChatGPT/Codex assisted with coding, bilingual copy, testing and documentation. Playwright checked English and Azerbaijani at widths of 320, 390, 768 and 1,366 pixels, including language selection with Enter, refresh, text and image descriptions. ReportLab generated the PDF. DM Sans and Playfair Display are served locally with their SIL Open Font Licenses in `assets/fonts/`.

## Photographs and reading

The original photographs are linked below. The site uses resized WebP copies, cropped in the page layout. The adapted photographs retain their listed licenses.

| Photograph | Photographer | License |
| --- | --- | --- |
| [Old City lane](https://commons.wikimedia.org/wiki/File:%C4%B0%C3%A7%C9%99ri%C5%9F%C9%99h%C9%99r_1.jpg) | Samir Rəsulov | Public domain |
| [View from Maiden Tower](https://commons.wikimedia.org/wiki/File:View_From_Maidens_Tower_%28221090097%29.jpeg) | Francisco Anzola | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [Maiden Tower](https://commons.wikimedia.org/wiki/File:Torre_de_la_Doncella,_Baku,_Azerbaiy%C3%A1n,_2016-09-26,_DD_212-214_HDR.jpg) | [Diego Delso](https://delso.photo/) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [Seaside Boulevard](https://commons.wikimedia.org/wiki/File:Baku_Seaside_Bulevard.JPG) | Khortan | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |

Visitor and landmark information comes from the [Icherisheher State Reserve](https://icherisheher.gov.az/en/faq), the [Presidential Library of Azerbaijan](https://bakucity.preslib.az/en/page/7eSskpB6tX), and Azerbaijan Travel’s guides to the [Old City](https://azerbaijan.travel/explore-bakus-old-city) and [Baku Boulevard](https://azerbaijan.travel/feel-bakus-mediterranean-atmosphere-stroll-along-the-boulevard-19909).
