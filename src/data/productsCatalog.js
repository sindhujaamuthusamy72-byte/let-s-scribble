import { PRODUCT_CATEGORIES } from '@/data/productCategories';

const DEFAULT_VARIANTS = {
  pens: { brand: "let's scribble.", colors: ['Signature Ink'], sizes: ['0.5 mm'] },
  notebooks: { brand: "let's scribble.", colors: ['Warm Cream Pages'], sizes: ['A5'] },
  pencils: { brand: "let's scribble.", colors: ['Studio Finish'], sizes: ['Standard'] },
  highlighters: { brand: "let's scribble.", colors: ['Pastel Ink'], sizes: ['Chisel Tip'] },
  planners: { brand: "let's scribble.", colors: ['Cream 100gsm'], sizes: ['A5'] },
  journals: { brand: "let's scribble.", colors: ['Ivory 120gsm'], sizes: ['A5'] },
  erasers: { brand: "let's scribble.", colors: ['Dust-Free Soft'], sizes: ['Standard'] },
  'memo-pads': { brand: "let's scribble.", colors: ['Pastel Paper'], sizes: ['76×76 mm'] },
  'geometry-sets': { brand: "let's scribble.", colors: ['Clear Metric'], sizes: ['15 cm Scale'] },
  'art-supplies': { brand: "let's scribble.", colors: ['Studio Pigment'], sizes: ['Studio Pack'] },
  'pencil-cases': { brand: "let's scribble.", colors: ['Muted Woven'], sizes: ['Standard Pouch'] },
};

function makeSlug(name) {
  return name
    .toLowerCase()
    .replace(/–/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const CATALOG_ROWS = {
  pens: [
    ['Rose Pink Ballpoint Pen', 25, 80, 'Ballpoint Pen', 'Single pen', 'Smooth rose-barrel pocket ballpoint pen with brass clip and effortless everyday ink flow.'],
    ['Sage Green Gel Pen', 30, 65, 'Gel Pen', 'Single pen', 'Muted sage matte barrel pen filled with crisp quick-dry gel ink for neat class notes.'],
    ['Ivory Fountain Pen', 99, 25, 'Fountain Pen', '1 pen + ink cartridge', 'Cream ivory fountain pen crowned with gold accents and an engraved steel nib for warm letters.'],
    ['Lavender Fine-tip Pen', 35, 50, 'Fineliner', 'Single 0.4 mm pen', 'Delicate soft lilac fine-tip pen crafted for tidy planner lines and margin doodles.'],
    ['Champagne Gold Ballpoint Pen', 79, 30, 'Ballpoint Pen', 'Single gift pen', 'Satin champagne-gold metal pen balanced cleanly for signatures and keepsake gifts.'],
    ['Pastel Blue Rollerball Pen', 49, 45, 'Rollerball', 'Single pen', 'Powder-blue rollerball delivering rich liquid-ink strokes with a cool chrome trim.'],
    ['Blush Brush Pen', 59, 35, 'Brush Pen', 'Single brush pen', 'Flexible felt brush tip dressed in soft blush pink for gentle modern calligraphy.'],
    ['Cream Fineliner', 39, 50, 'Fineliner', 'Single 0.38 mm pen', 'Warm cream minimalist micro-liner engineered for smear-free journaling over grid sheets.'],
    ['Wooden Ballpoint Pen', 69, 30, 'Ballpoint Pen', 'Single wooden pen', 'Turned natural walnut-tone wooden barrel accented with warm brass knock button and clip.'],
    ['Multicolour Retractable Pen', 49, 40, 'Multicolour Pen', '4-in-1 pastel pen', 'Four pastel ink colours tucked cleanly inside one frosted lavender-grip retractable pen.'],
  ],
  notebooks: [
    ['Sage Hardcover Notebook', 129, 35, 'Hardcover', '192-page A5 notebook', 'Woven muted-sage cloth cover with matching elastic closure and smooth cream ruled sheets.'],
    ['Blush Spiral Notebook', 89, 45, 'Spiral', '160-page twin-wire notebook', 'Soft dusty-blush matte cover bound on champagne twin-wire coils for flat 180-degree opening.'],
    ['Ivory Softcover Notebook', 59, 60, 'Softcover', '120-page stitched notebook', 'Lightweight ivory flexible card notebook with exposed minimal spine stitching.'],
    ['Kraft Recycled Notebook', 49, 55, 'Recycled', '100-page A5 notebook', 'Warm natural kraft paper cover housing creamy unbleached sheets for daily thoughts.'],
    ['Lavender Pocket Notebook', 39, 50, 'Pocket', '96-page A6 pocket book', 'Palm-sized soft lilac hardcover notebook ready to tuck into coat pockets and pouches.'],
    ['Cream Dotted Notebook', 119, 30, 'Dotted', '160-page dotted A5 book', 'Subtle 5mm warm dot-grid spreads designed for bullet layouts, charts, and sketches.'],
    ['Blue Composition Notebook', 69, 45, 'Composition', '140-page textured book', 'Powder-blue speckled cloth spine composition notebook with crisp college-ruled ivory sheets.'],
    ['Botanical Notebook', 99, 35, 'Botanical', '160-page floral notebook', 'Cream cover printed with delicate sage-and-gold botanical sprigs on thick bleed-free pages.'],
    ['Beige A4 Notebook', 89, 40, 'A4 Notebook', '160-page A4 notebook', 'Generous A4 warm oatmeal notebook offering wide margins for lecture diagrams and essays.'],
    ['Peach Top-bound Notebook', 79, 40, 'Spiral', '120-sheet top-spiral pad', 'Flip-top gold wire-bound peach notebook kept tidy on narrow study desks.'],
  ],
  pencils: [
    ['Natural Wood HB Pencil', 10, 100, 'Graphite', 'Single HB wood pencil', 'Untreated natural cedar pencil topped with a brass ferrule and soft pink eraser tip.'],
    ['Blush Mechanical Pencil', 39, 50, 'Mechanical', '0.5 mm mechanical pencil', 'Soft blush metallic knurled-grip drafting pencil calibrated for crisp 0.5 mm lead precision.'],
    ['Sage Graphite Pencil', 10, 90, 'Graphite', 'Single HB wood pencil', 'Matte sage-green lacquered barrel with break-resistant HB graphite core and pink eraser end.'],
    ['Lavender Drafting Pencil', 59, 35, 'Mechanical', '0.5 mm fine drafting pencil', 'Balanced lilac architectural pencil crafted for crisp geometric lines and ledger notes.'],
    ['Cream Carpenter Pencil', 15, 60, 'Graphite', 'Single flat-barrel pencil', 'Warm cream octagonal wide-core pencil designed for expressive broad tonal shading strokes.'],
    ['Charcoal Sketching Pencil', 25, 50, 'Sketching', 'Single matte charcoal', 'Deep matte charcoal core producing rich velvety shadows across textured sketch pads.'],
    ['Pastel Colour Pencils – Set of 6', 79, 35, 'Coloured', 'Set of 6 pastel pencils', 'Half-dozen curated muted blush, apricot, butter, sage, sky, and lavender colouring pencils.'],
    ['Natural Wood 2B Pencil', 15, 80, 'Graphite', 'Single 2B drawing pencil', 'Smooth raw cedar 2B dark graphite pencil balanced cleanly for sketching and shading.'],
    ['Blue Mechanical Pencil', 35, 50, 'Mechanical', '0.7 mm mechanical pencil', 'Powder-blue knurled metal grip mechanical pencil topped with a concealed cap eraser.'],
    ['White Charcoal Pencil', 29, 40, 'Sketching', 'Single highlight pencil', 'Smooth opaque white charcoal pencil ideal for soft highlights on kraft and toned paper.'],
  ],
  highlighters: [
    ['Blush Chisel-tip Highlighter', 35, 50, 'Chisel-tip', 'Single blush highlighter', 'Iconic pastel chisel highlighter laying soft dusty-blush bands cleanly over printed text.'],
    ['Sage Slim Highlighter', 29, 60, 'Slim', 'Single pocket highlighter', 'Minimalist slender sage marker clipping comfortably into notebooks and journal loops.'],
    ['Lavender Dual-tip Highlighter', 49, 40, 'Dual-tip', '1 broad + fine marker', 'Double-ended soft lilac marker combining broad chisel emphasis with neat thin underlining.'],
    ['Ivory Yellow Highlighter', 35, 50, 'Chisel-tip', 'Single butter-cream marker', 'Gentle butter-yellow pastel tint bright enough to scan quickly without harsh glare.'],
    ['Peach Brush Highlighter', 39, 45, 'Brush', 'Single brush highlighter', 'Supple felt brush tip in warm peach apricot for curved study underlines and lettering.'],
    ['Blue Mini Highlighter', 25, 60, 'Mini', 'Single pocket mini', 'Compact powder-blue pocket marker tailored for tiny pouches and lecture-hall notes.'],
    ['Mint Retractable Highlighter', 49, 35, 'Retractable', 'Single click highlighter', 'One-handed click-to-highlight mint marker with airtight tip seal so caps never get lost.'],
    ['Rose Gel Highlighter', 59, 30, 'Gel', 'Single twist gel stick', 'Solid smooth-gliding rosy gel highlighter that never smudges ink or bleeds through thin pages.'],
    ['Cream Precision Highlighter', 45, 40, 'Precision', '1 gold-cap fine marker', 'Gold-capped ivory pen highlighter shaped specifically for delicate slim textbook underlining.'],
    ['Pastel Highlighter Set – Pack of 3', 99, 30, 'Highlighter Set', 'Pack of 3 highlighters', 'Curated trio in blush pink, soft sage, and lavender housed in sleek matching matte caps.'],
  ],
  planners: [
    ['Ivory Weekly Desk Planner', 149, 25, 'Weekly', '52-sheet easel stand', 'Freestanding brass twin-wire desk planner laying out seven spacious weekday columns clearly.'],
    ['Sage Daily Planner', 179, 20, 'Daily', '192-page layflat planner', 'Open flat-lay daily schedule and checklist planner bound in soothing muted sage cloth.'],
    ['Blush Monthly Planner', 149, 25, 'Monthly', '128-page cloth planner', 'Soft dusty-blush linen monthly planner keeping long-term projects serene and uncluttered.'],
    ['Undated Weekly Planner Pad', 99, 35, 'Weekly', '52-sheet tear-off pad', 'Flexible undated Monday-to-Sunday desk pad ready to begin cleanly any week of the year.'],
    ['Beige Ring-bound Academic Planner', 229, 20, 'Academic', '6-ring brass refillable', 'Snap-tabbed warm taupe cover bound on polished gold rings with movable semester dividers.'],
    ['Lavender Pocket Planner', 79, 35, 'Pocket', '96-page A6 planner', 'Petite lilac clothbound pocket diary tucking effortlessly inside everyday tote bags.'],
    ['Kraft Meal Planner', 89, 30, 'Weekly', '50-sheet kraft tear-pad', 'Warm natural kraft weekly menu planner featuring a perforated grocery list side strip.'],
    ['Blue Productivity Planner', 159, 25, 'Daily', '160-page muted-blue book', 'Powder-blue elastic-closure daily focus book structured for clear priority blocks.'],
    ['Habit Tracker Pad', 79, 35, 'Habit', '50-sheet dot-matrix pad', 'Minimalist ivory checkbox tracker card aligning daily routines neatly across each month.'],
    ['Peach Monthly Desk Calendar', 129, 30, 'Monthly', '12-month flip stand', 'Apricot-peach easel flip calendar printed in calm editorial numerals for quiet desks.'],
  ],
  journals: [
    ['Sage Clothbound Journal', 149, 30, 'Clothbound', '192-page ruled journal', 'Tactile olive-sage linen wrap journal fitted with matching woven satin ribbon page marker.'],
    ['Blush Floral Journal', 179, 25, 'Floral', '176-page illustrated book', 'Delicate botanical wildflowers illustrated across a soft blush hardcover keepsake edition.'],
    ['Ivory Ribbon Journal', 169, 25, 'Ribbon', '160-page tied journal', 'Supple cream faux-leather journal finished with a long ivory satin wrap-tie closure.'],
    ['Kraft Travel Journal', 119, 35, 'Travel', '120-page kraft notebook', 'Rounded-corner kraft diary cinched tight with espresso elastic for train notes and tickets.'],
    ['Lavender Bullet Journal', 159, 30, 'Bullet', '180-page dotted journal', 'Subtle lilac dot-grid hardcover journal tailored for custom trackers and creative layouts.'],
    ['Cream Gratitude Journal', 149, 25, 'Gratitude', '160-page minimal art cover', 'Serene warm sand-line sunset motif guiding daily reflections and quiet appreciation lists.'],
    ['Blue Pocket Diary', 89, 40, 'Pocket', '120-page stitched diary', 'Dusky cornflower-blue pocket journal built cleanly for morning walks and bedside thoughts.'],
    ['Beige Refillable Journal', 199, 20, 'Refillable', 'Gold 5-disc cream book', 'Modular cream-beige brass disc-bound journal letting you reorder or add fresh sheets easily.'],
    ['Peach Botanical Journal', 159, 25, 'Botanical', '176-page embossed cover', 'Blind-embossed sprig silhouette on warm peach boards celebrating slow, mindful writing.'],
    ['Classic Brown Leatherette Journal', 199, 20, 'Leatherette', '200-page wrap-tie book', 'Supple saddle-tan leatherette journal closed gracefully with a double suede wrap tie.'],
  ],
  erasers: [
    ['Blush Block Eraser', 10, 90, 'Block', 'Single soft PVC-free eraser', 'Smooth dusty-pink rectangular vinyl block erasing graphite cleanly with gentle pressure.'],
    ['Sage Rounded Eraser', 15, 80, 'Rounded', 'Single comfort-edge eraser', 'Ergonomic sage-green pebble eraser crafted to rest comfortably between fingertips.'],
    ['Ivory Classic Eraser', 10, 100, 'Classic', '1 sleeved white block', 'Crisp cream polymer eraser tucked in a recycled white paper sleeve for spotless pages.'],
    ['Lavender Oval Eraser', 15, 75, 'Oval', 'Single smooth oval eraser', 'Muted pastel lilac oval pebble designed for broad sweeping erasures on sketch pads.'],
    ['Retractable Pen Eraser', 39, 40, 'Retractable', '1 click stick + refill', 'Warm ivory pen-style pocket click eraser holding a slim clean core for tidy corrections.'],
    ['Kneaded Artist Eraser', 35, 35, 'Kneaded', '1 pliable grey putty eraser', 'Mouldable charcoal and graphite lifting putty leaving zero crumbs across heavy rag paper.'],
    ['Blue Triangular Eraser', 15, 70, 'Triangular', 'Single 3-corner eraser', 'Powder-blue triangular eraser placing three crisp sharp points ready for tight detail fixes.'],
    ['Peach Dust-free Eraser', 15, 75, 'Dust-free', 'Single rolled-crumb block', 'Soft terracotta-peach polymer gathering eraser dust into one clean strand without smearing.'],
    ['Precision Stick Eraser', 49, 30, 'Precision', '1 knurled-grip micro stick', 'Machined metallic-grip ultra-slim stick eraser engineered for technical dots and letter fixes.'],
    ['Pastel Eraser Set – Pack of 3', 39, 45, 'Eraser Set', '3 geometric mini blocks', 'Charming blush cube, butter cylinder, and sage wedge trio brightening study pouches.'],
  ],
  'memo-pads': [
    ['Blush Sticky Memo Pad', 29, 65, 'Sticky Notes', '100 sticky sheets (76×76 mm)', 'Velvet-matte pastel rose sticky square block lifting cleanly without curling corner ink.'],
    ['Sage Lined Memo Pad', 39, 50, 'Lined', '80 lined sheets', 'Soothing muted sage tear-off lined notes built for calm desk reminders and phone logs.'],
    ['Ivory Daily Memo Pad', 49, 45, 'Daily Pad', '100 top-bound cream sheets', 'Heavyweight 100gsm smooth ivory desk pad offering clean unruled space for quick drafts.'],
    ['Lavender Mini Memo Pad', 25, 65, 'Sticky Notes', '100 mini sticky notes', 'Petite lilac square sticky block tucking seamlessly beside textbook chapters and tabs.'],
    ['Kraft Checklist Pad', 39, 50, 'Checklist', '80 kraft checkbox sheets', 'Crisp printed checkboxes on warm kraft cardstock turning scattered chores into tidy progress.'],
    ['Peach Floral Memo Pad', 49, 40, 'Floral', '80 illustrated sheets', 'Apricot-peach frame bordered with painted blossoms made for thoughtful gift enclosures.'],
    ['Blue Top-bound Memo Pad', 39, 45, 'Top-bound', '80 powder-blue sheets', 'Minimal steel-blue glue-bound sheet block adding gentle colour to crisp desk layouts.'],
    ['Shopping List Memo Pad', 49, 40, 'Checklist', '80 ivory checkbox sheets', 'Long cream errand pad with crisp ruled rows ready to slip cleanly inside purse pockets.'],
    ['Pastel Page Marker Set', 39, 60, 'Page Markers', '150 pastel index tabs', 'Five calming pastel colour flag stacks kept organized on an ivory card backing strip.'],
    ['Cream Grid Memo Pad', 35, 50, 'Grid', '100 square 5mm grid sheets', 'Faint beige graph squares tailored for quick floorplans, equations, and margin layouts.'],
  ],
  'geometry-sets': [
    ['Lavender Zipper Geometry Kit', 149, 25, 'Instrument Kit', '5-piece clear zipper pouch', 'Piped pastel lavender zip case holding metal compass, ruler, protractor, and set square.'],
    ['Sage Compact Geometry Set', 119, 35, 'Instrument Kit', '6-piece sage snap tin', 'Muted eucalyptus-green hinge tin fitted with custom tray recesses for compass and protractor.'],
    ['Ivory Metal Geometry Box', 149, 30, 'Metal Box', '7-piece cream enamel box', 'Minimal cream metal box housing precision bow compass, steel sharpener, eraser, and scales.'],
    ['Blush Transparent Geometry Kit', 129, 30, 'Instrument Kit', '5-piece blush crystal case', 'Sheer dusty-blush pencil-case box displaying translucent geometric drafting instruments inside.'],
    ['Blue School Geometry Set', 99, 40, 'Student Kit', '5-piece open school kit', 'Dusty sky-blue compass, mechanical pencil, 180° protractor, triangle, ruler, and block eraser.'],
    ['Metal Drawing Compass Set', 79, 45, 'Compass', '4-piece silver pocket tin', 'Brushed aluminum case containing locked bow compass, lead refills, pencil, and eraser.'],
    ['Protractor and Triangle Ruler Set', 49, 55, 'Rulers', '4-piece optical clear pack', 'Four crystal-clear 180° protractor, 45°, 60° set squares, and 15 cm metric rule.'],
    ['Kraft Drafting Tool Kit', 199, 20, 'Drafting Kit', 'Studio canvas wrap kit', 'Woven canvas button pouch carrying twin precision metal compasses, drafting pen, and scales.'],
    ['Purple Mini Geometry Kit', 79, 40, 'Mini Kit', '5-piece lilac pocket box', 'Compact lavender travel box keeping essential exam compass, scale, and eraser rattle-free.'],
    ['Peach Complete Geometry Set', 179, 25, 'Complete Kit', '9-piece blush tray box', 'Full studio tray presenting tinted peach compass, pencil, sharpener, leads, protractor, and triangles.'],
  ],
  'art-supplies': [
    ['Compact Watercolour Palette', 149, 30, 'Watercolours', '12-pan tin + brush', 'Pocket cream enamel tin stocked with 12 pigmented re-wettable pans and travel brush.'],
    ['Pastel Coloured Pencil Tin', 179, 25, 'Pencils', '10 pastel tin pencils', 'Chalk-soft botanical tones housed neatly inside a slim protective silver studio tin.'],
    ['Soft Pastel Stick Set', 99, 35, 'Pastels', 'Box of 6 chalk pastels', 'Six velvety blendable pastel chalk sticks in rose, apricot, butter, sage, sky, and lilac.'],
    ['Gouache Paint Set', 199, 20, 'Gouache', '6 tubes × 12 ml opaque', 'Rich matte mineral gouache tubes drying to flat velvety finishes on heavy cotton sheets.'],
    ['Wooden Paintbrush Set', 89, 40, 'Brushes', 'Set of 6 assorted brushes', 'Smooth birchwood handles paired with fine rounds, wash flat, filbert, and delicate fan head.'],
    ['Cream Spiral Sketchpad', 99, 45, 'Sketchpad', '60-sheet 160gsm cream pad', 'Brass wire-bound ivory sketching pad textured for pencil hatching and ink washes.'],
    ['Watercolour Brush Pen Set', 149, 30, 'Brush Pens', '6 refillable pastel water pens', 'Translucent water-reservoir brush markers offering instant wash gradients without cups.'],
    ['Charcoal Drawing Pencil Set', 99, 35, 'Charcoal', 'Tin of 6 charcoal grades', 'Graded matte charcoal sticks from crisp outlines to rich smoky still-life shading.'],
    ['Acrylic Paint Tube Set', 199, 25, 'Acrylics', '6 pastel tubes × 18 ml', 'Opaque quick-drying satin acrylic tubes in cream ivory, dusty rose, ochre, sage, sky, and lilac.'],
    ['Ceramic Mixing Palette', 129, 25, 'Palette', '7-well glaze porcelain flower', 'Heavy glazed ceramic daisy dish preventing bead separation so paint mixes effortlessly.'],
  ],
  'pencil-cases': [
    ['Blush Oval Pencil Case', 129, 35, 'Fabric Pouch', 'Single structured zip pouch', 'Soft dusty-rose woven canvas oval pencil pouch finished with warm antique brass pull.'],
    ['Sage Canvas Pencil Pouch', 99, 40, 'Canvas Pouch', 'Single slim canvas bag', 'Minimal olive-sage heavy organic canvas pouch built for effortless everyday tote storage.'],
    ['Cream Mesh Pencil Pouch', 89, 45, 'Mesh Pouch', 'Single sheer grid case', 'Airy ivory nylon mesh pouch with cream piping so pens and paper clips stay visible.'],
    ['Lavender Hard-shell Pencil Case', 179, 25, 'Hard-shell', 'Crush-proof EVA case', 'Smooth matte lavender moulded shell protecting delicate fountain pen nibs and compass needles.'],
    ['Beige Roll-up Pencil Organiser', 149, 30, 'Roll-up', 'Tie-closure canvas wrap', 'Oatmeal textured fabric roll finished with a sweet bow tie keeping 18 pencils tidy.'],
    ['Blue Silicone Pencil Pouch', 129, 35, 'Silicone', 'Wipe-clean matte pouch', 'Powder-blue soft-touch waterproof silicone zipper case shielding bags from stray pen leaks.'],
    ['Peach Quilted Pencil Case', 159, 30, 'Quilted', 'Padded cotton zip pouch', 'Plush diamond-stitched apricot quilted pouch adding extra cushioning for glass ink bottles.'],
    ['Brown Leatherette Pencil Sleeve', 119, 35, 'Sleeve', 'Slim 3-pen leatherette pouch', 'Saddle-brown slim stitched sleeve made to carry two fountain pens and an archival fineliner.'],
    ['Ivory Expandable Pencil Pouch', 199, 25, 'Expandable', 'Stand-up telescope pouch', 'Thick cream canvas pouch standing upright on desks then zipping compactly down for travel.'],
    ['Pink Double-compartment Pencil Case', 199, 25, 'Compartment Case', 'Twin-zipper blush pouch', 'Spacious dusty-pink twin-zipper canvas organiser separating daily study pens from bulky rulers.'],
  ],
};

const CATEGORY_LABEL_MAP = Object.fromEntries(
  PRODUCT_CATEGORIES.map((c) => [c.id, c.label])
);

export const PRODUCTS_CATALOG = Object.entries(CATALOG_ROWS).flatMap(([catSlug, rows]) => {
  const catLabel = CATEGORY_LABEL_MAP[catSlug] || catSlug;
  const defaults = DEFAULT_VARIANTS[catSlug] || { brand: "let's scribble.", colors: ['Default'], sizes: ['Standard'] };

  return rows.map((row, idx) => {
    const [name, price, stock, type, packSize, description] = row;
    const slug = makeSlug(name);
    const id = `${catSlug}-${String(idx + 1).padStart(2, '0')}`;
    const image = `/images/products/${catSlug}/${slug}.jpg`;

    return {
      id,
      slug,
      name,
      category: catSlug,
      categoryLabel: catLabel,
      brand: defaults.brand,
      type,
      packSize,
      price,
      stock,
      image,
      colors: defaults.colors,
      sizes: defaults.sizes,
      description,
      keywords: `${name} ${catLabel} ${type} ${packSize} ${description}`.toLowerCase(),
    };
  });
});

export function getCategoryMeta(categorySlug) {
  if (!categorySlug || categorySlug === 'all') {
    return {
      id: 'all',
      label: 'All Stationery',
      to: '/products/category/all',
    };
  }
  return (
    PRODUCT_CATEGORIES.find((c) => c.id === categorySlug) || {
      id: categorySlug,
      label: categorySlug,
      to: `/products/category/${categorySlug}`,
    }
  );
}

export function getProductsByCategory(categorySlug) {
  if (!categorySlug || categorySlug === 'all') {
    return PRODUCTS_CATALOG;
  }
  return PRODUCTS_CATALOG.filter((item) => item.category === categorySlug);
}

export function getProductBySlugOrId(identifier) {
  return (
    PRODUCTS_CATALOG.find(
      (item) => item.slug === identifier || item.id === identifier
    ) || null
  );
}

export function searchCatalog(query, products = PRODUCTS_CATALOG) {
  const q = (query || '').trim().toLowerCase();
  if (!q) return products;
  const terms = q.split(/\s+/).filter(Boolean);
  return products.filter((item) => terms.every((t) => item.keywords.includes(t)));
}

export function formatINR(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
}

