# Design and content

## Look
- Choose the preset from the blueprint, then change its `--m-*` values to the brand's colours. Check body text contrast is at least 4.5:1, including text on buttons (`--on-primary`).
- One heading face and one body face. The presets use system fonts so nothing is downloaded; use a web font only if the user names one or has a brand.
- Vary the rhythm: alternate split, grid, full-width and centred sections, and use `.section.alt` for every second or third one. Three card grids in a row read as a template.
- One main action per page, worded the same everywhere.

## Pictures
- Use the user's own. List the folder before deciding there are none.
- Without pictures: for a product screen or one hero subject, draw a simple SVG (an app window with labelled sample rows, clearly marked "Sample data"; a few flat shapes for food or place). For photography, people or anything a drawing would cheapen, use `.photo` blocks that say what picture belongs there. Never present drawings as the business's own work. Do not hotlink images from other sites.
- Every image gets `width`, `height` and `alt`; decorative ones get `alt=""`.

## Words
- Write from the facts supplied. Name the customer's problem and the outcome in plain words.
- Never invent features, testimonials, client names, awards, years in business, prices, statistics, addresses or phone numbers. A visitor would believe them. Where a fact is needed and missing, write `<span class="todo">[[opening hours]]</span>` and list every one in your reply.
- Headings say something ("Bread baked before 6am"), not labels ("Our services").

## Basics every site gets
- `lang`, a unique `<title>` and meta description per page, one `h1`, headings in order.
- Open Graph title, description and image once there is a real image and address.
- Forms need a real destination. With no backend use `mailto:` or a form service the user chooses, and never display success that did not happen.
- Analytics, cookies and third-party embeds only if asked, since they bring consent duties.
- A privacy page when the site collects any personal data; flag it for the owner to review.
