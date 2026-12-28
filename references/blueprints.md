# Page plans

Pick the closest one. When facts are missing:
- **Needed for the main action** (contact, address, opening hours; price on a pricing page): keep the section and mark `[[...]]`.
- **Optional** (team, story, testimonials, client logos, extra pricing tiers, FAQ): leave it out and mention it in the report. A page full of yellow placeholders looks unfinished.
- **What the product or business offers**, when not supplied: ask. If building straight away, write only what is typical for that kind of business, add `<span class="todo">confirm</span>` once on the section, and list it.
- **Phone or email missing:** never write `tel:[[...]]`. Point the button at the contact section, which shows the placeholder.
 Codes such as 4a are effects from the menu in SKILL.md.

## Agency, studio or freelancer (preset `studio`)
Goal: an enquiry. Pages: Home, Work, a page per case study, About, Contact.
| Section | Content | Motion |
|---|---|---|
| Hero | a specific claim, two buttons | 3c drifting word |
| Selected work | 3-4 projects with real pictures | 1c stacked cards or 6c preview list |
| Services | 3-6, each with the outcome | 1a |
| Process | 3-5 steps | 1a, or 4a if the work section is not 1c |
| Contact | form plus email | 7a, 7c |

## Product or SaaS (preset `product`)
Goal: sign-up, download or purchase. Pages: Home, Features, Pricing, Docs or Help, Contact.
| Section | Content | Motion |
|---|---|---|
| Hero | what it does, main action, screenshot | 6a rising screen (no pin) |
| Features | 3 features with screenshots | 4b reel |
| How it works | 3 steps | 1a |
| Proof | only real quotes, logos or numbers | 1d, or leave out |
| Pricing | real plans | 5c spotlight |
| Questions | real objections | 7d |
| Last call | the same main action | 1b |

## Local business: cafe, clinic, salon, trades (preset `local`)
Goal: a call, visit or booking, mostly from a phone. Pages: Home, Menu or Services, Visit or Contact.
| Section | Content | Motion |
|---|---|---|
| Hero | what and where, with Call and Directions buttons | 3d slow picture |
| What we offer | items with prices if given | 1a |
| About | the people and the place | 6d collage, only with real photos |
| Visit | address, opening hours, map link, phone as `tel:` | none |
| Questions | parking, booking, payment | 7d |

Keep it calm: no pinned scenes or cursor effects. Add the phone action bar from `sections.md`, since most visitors are on phones. A menu or price list uses `.list`. Add `LocalBusiness` structured data using only supplied facts.

## Blog or publication (preset `editorial`)
Goal: reading and subscribing. Pages: Home, Article, Topic, About.
Home: lead article, recent list, topics. Article: title, author, date, a readable column of about 65 characters, related posts. Motion: 2a, 4d progress, 7b. Nothing moves beside running text.

## Portfolio (preset `editorial` for photography and writing, `studio` for design and code)
Goal: show work and get contacted. Pages: Home, Work, a page per project, About, Contact.
| Section | Content | Motion |
|---|---|---|
| Hero | the best single picture, name, craft (`.cover`) | none, or 3d |
| Selected work | 3-6 thumbnails linking to pages | 2b, 5b "View", 1a |
| About | short, first person, approved by the owner | 1a |
| Project page | hero picture, what was needed, result, gallery | 2b, 6e |
| Contact | form plus email | 7a |

## Anything else (shop, event, charity)
Order the page as the visitor's questions: what is this, is it for me, can I trust it, what does it cost, what do I do now. A shop needs a real commerce service for payments; build the pages and say what still has to be connected.
