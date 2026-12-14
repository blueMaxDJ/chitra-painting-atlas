export const regions = {
  central: 'Central India',
  east: 'East India',
  west: 'West India',
  south: 'South India',
  north: 'North India',
  northeast: 'Northeast India',
};

const publicDomain = ['Public domain', 'https://creativecommons.org/publicdomain/mark/1.0/'];
const cc0 = ['CC0', 'https://creativecommons.org/publicdomain/zero/1.0/'];
const shareAlike = (version) => [`CC BY-SA ${version}`, `https://creativecommons.org/licenses/by-sa/${version}/`];
const commons = (file, name, [license, licenseUrl]) => ({
  name, license, licenseUrl,
  source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`,
});
const cleveland = (id, name) => ({
  name: `${name} · Cleveland Museum of Art`,
  source: `https://www.clevelandart.org/art/${id}`,
  license: cc0[0],
  licenseUrl: cc0[1],
});

export const paintings = [
  {
    id: 'gond', name: 'Gond Painting', place: 'Madhya Pradesh', region: 'central', reading: 'https://imp-art.org/articles/gond-painting/',
    alt: 'Patterned deer, birds and trees in a Gond painting',
    summary: 'Forests and animals brought to life in a rhythm of dots, dashes and lines.',
    story: 'Pardhan Gond artists in central India have long decorated the walls and floors of homes for festivals and other occasions. Jangarh Singh Shyam developed a distinct approach on paper and canvas, now known as Jangarh Kalam. In contemporary works, repeating dots and dashes give creatures, plants and spirits their own textures.',
    materials: 'Earth pigments on walls; ink, acrylic or other paints on paper and canvas.',
    motifs: 'Deer, birds, branching trees and fields of dots or dashes.',
    credit: commons('Gond art IMG 8707.jpg', 'Photograph by Sumita Roy Dutta; display crop and tone adjustment', shareAlike('4.0')),
  },
  {
    id: 'mithila', name: 'Madhubani Painting', place: 'Bihar', region: 'east', article: 'Madhubani art', aliases: 'Mithila',
    alt: 'Dense red and black Mithila designs around a vivid circular center', position: '52%',
    summary: 'Intricate lines, ritual symbols and flat color from the Mithila region.',
    story: 'Also called Mithila painting, this tradition grew from paintings on the walls and floors of homes in Bihar and neighboring Nepal. Artists, many of them women, paint auspicious images for weddings and festivals. Moving to paper opened new possibilities while preserving a rich vocabulary of lines, figures and symbols.',
    materials: 'Pigments and ink on walls, floors, paper or cloth.',
    motifs: 'Fish, lotus flowers, wedding imagery, deities and decorative borders.',
    credit: commons('Madhubani Mahavidyas.jpg', 'Photograph by toyin adepoju', shareAlike('3.0')),
  },
  {
    id: 'warli', name: 'Warli Painting', place: 'Maharashtra', region: 'west', article: 'Warli painting',
    alt: 'White geometric figures and animals painted on an earthen red ground',
    summary: 'Simple geometric figures portray the rhythms of village life.',
    story: 'Warli painters from the northern Konkan traditionally painted the walls of homes for weddings and other occasions. Triangles, circles and lines form dancers, farmers, animals and trees. A spiral of figures around a tarpa player is one of the ways artists picture a community in motion.',
    materials: 'A white rice-paste pigment over an earthen ground; also paint on paper and canvas.',
    motifs: 'Triangular bodies, tarpa dances, hunting, farming and wedding squares.',
    credit: commons('Anonymous Warli painting on paper, 64 x 86 cm.jpg', 'Anonymous artist · Wikimedia Commons', publicDomain),
  },
  {
    id: 'pattachitra', name: 'Odisha Pattachitra', place: 'Odisha', region: 'east', article: 'Pattachitra', aliases: 'Patta Chitra Patachitra Orissa',
    alt: 'Radha and Krishna in an elaborately bordered Odisha painting', position: '44%',
    summary: 'Fine outlines and elaborate borders frame stories of Jagannath and Krishna.',
    story: 'The chitrakara painters of Odisha make detailed pictures on prepared cloth. The tradition has strong ties to the Jagannath temple in Puri. Painters also depict episodes from the lives of Krishna and other deities, fitting many figures and ornaments into a carefully framed space.',
    materials: 'Cloth prepared with a chalk and tamarind-seed paste; fine brushes and pigments.',
    motifs: 'Jagannath, Radha and Krishna, floral borders and precise outlines.',
    credit: commons('Odisha Pattachitara Depicting Unconditional Love between Radha Krushna.jpg', 'Satya Narayan Baral', shareAlike('4.0')),
  },
  {
    id: 'kalamkari', name: 'Kalamkari', place: 'Andhra Pradesh', region: 'south', article: 'Kalamkari', aliases: 'Srikalahasti Coromandel Machilipatnam',
    alt: 'Flowering vines and large red blooms on a cream-colored Indian palampore', position: '45%',
    summary: 'Hand-drawn and block-printed designs dyed into cotton cloth.',
    story: 'Kalamkari takes its name from the kalam, or pen. Srikalahasti painters are known for hand-drawn narratives, while centers such as Machilipatnam are known for block-printed textiles. Across the Coromandel Coast, dyed cottons were also made for trade, including large floral hangings called palampores.',
    materials: 'Cotton, a bamboo or reed pen or wood blocks, mordants and dyes.',
    motifs: 'Flowering trees, curling vines, epics and temple stories.',
    credit: commons('Antique Palampore Chintz Indian Textile.jpg', 'Photograph by Jainamishra', shareAlike('4.0')),
  },
  {
    id: 'tanjore', name: 'Thanjavur Painting', place: 'Tamil Nadu', region: 'south', article: 'Tanjore painting', aliases: 'Tanjore',
    alt: 'Child Krishna seated under a gilded arch in a Thanjavur painting', position: '47%',
    summary: 'Gilded panels with raised ornament and richly dressed deities.',
    story: 'Thanjavur painters create devotional panels in which a deity often sits in a central shrine-like setting. Raised decoration and gold foil catch the light, giving jewelry, crowns and architectural details a physical presence. Images of Krishna as a child are among the best-known subjects.',
    materials: 'Cloth-covered wooden panels, relief paste, pigments and gold leaf or foil.',
    motifs: 'Child Krishna, gilded arches, beaded ornaments and symmetrical figures.',
    credit: commons('Navaneeta Krishna - Google Art Project.jpg', 'Navaneeta Krishna · anonymous artist', publicDomain),
  },
  {
    id: 'phad', name: 'Phad Painting', place: 'Rajasthan', region: 'west', article: 'Phad painting',
    alt: 'Long ochre Phad scroll filled with narrative figures',
    summary: 'Painted cloth scrolls that accompany performances of local epics.',
    story: 'A phad is both a painted scroll and a backdrop for storytelling. Bhopas and bhopis use the figures on the cloth as they sing through episodes from the lives of folk deities such as Pabuji or Devnarayan. The scenes need not run from left to right; the performance guides the viewer.',
    materials: 'Pigments on hand-prepared cloth.',
    motifs: 'Mounted heroes, shrines, court scenes and many small episodes.',
    credit: commons('Pabuji ka phad 02.JPG', 'Photograph by Nomu420', shareAlike('3.0')),
  },
  {
    id: 'pichwai', name: 'Pichwai Painting', place: 'Rajasthan', region: 'west', article: 'Pichhwai', aliases: 'Pichvai Pichhwai Nathdwara',
    alt: 'Devotees gather around Shrinathji on a painted cloth hanging',
    summary: 'Devotional hangings made for the shrine of Shrinathji at Nathdwara.',
    story: 'Pichwais are large cloth hangings placed behind the image of Shrinathji, a form of Krishna, in the Pushtimarg tradition. Different hangings evoke the seasons and festivals of the temple year. Outside the shrine, they are also collected and displayed as paintings.',
    materials: 'Pigments on cloth, sometimes with gold or silver accents.',
    motifs: 'Shrinathji, cows, blooming lotuses and festival scenes.',
    credit: cleveland('1937.454', 'Pichvai with the Worship of Shri Nathaji'),
  },
  {
    id: 'kalighat', name: 'Kalighat Painting', place: 'West Bengal', region: 'east', article: 'Kalighat painting',
    alt: 'Colorful figures outlined with bold brushstrokes in a Kalighat painting',
    summary: 'Bold brushwork and keen observation from nineteenth-century Kolkata.',
    story: 'Kalighat painting developed around the Kali temple in nineteenth-century Kolkata. Painters sold sheets to pilgrims and city residents, depicting both gods and ordinary people. Some pictures gently mock fashionable elites or dramatize current events.',
    materials: 'Ink and watercolor on paper.',
    motifs: 'Sweeping outlines, broad shapes, deities and scenes of urban life.',
    credit: cleveland('2003.123', 'Rai Raja'),
  },
  {
    id: 'cheriyal', name: 'Cheriyal Scroll Painting', place: 'Telangana', region: 'south', article: 'Cheriyal scroll painting', aliases: 'Cherial Nakashi',
    alt: 'Stacked painted scenes on a deep red Cheriyal scroll',
    summary: 'Crimson narrative scrolls made to be unrolled as a story unfolds.',
    story: 'Cheriyal scroll painters in Telangana depict episodes from oral epics and the stories of occupational communities. Traveling storytellers traditionally revealed the scenes in sequence, using the scroll to accompany a recitation or performance.',
    materials: 'Prepared cotton cloth painted with brushes and pigments.',
    motifs: 'Red grounds, stacked episodes, village occupations and expressive faces.',
    credit: commons('Cherial 1.jpg', 'Photograph by Rangan Datta Wiki', shareAlike('3.0')),
  },
  {
    id: 'kerala', name: 'Kerala Mural Painting', place: 'Kerala', region: 'south', article: 'Kerala mural painting',
    alt: 'Golden and green figures in the Gajendra Moksham mural',
    summary: 'Large temple and palace murals in a palette of earth colors.',
    story: 'Muralists in Kerala decorated temple walls and palace interiors with scenes from Hindu stories. The Gajendra Moksham mural at Krishnapuram Palace represents the rescue of the elephant Gajendra. Color, ornament and gesture help make densely composed scenes legible.',
    materials: 'Traditionally, mineral and plant pigments over prepared lime plaster.',
    motifs: 'Ochre and green tones, rounded forms, mythological figures and leafy detail.',
    credit: commons('Gajendramoksham High Resolution.jpg', 'Photograph by Essarpee1', shareAlike('3.0')),
  },
  {
    id: 'saura', name: 'Saura Painting', place: 'Odisha', region: 'east', article: 'Saura painting', aliases: 'Sora Idital Ikon',
    alt: 'A densely patterned stylized tree in a Saura painting',
    summary: 'Ritual wall painting with delicate figures and rhythmic patterns.',
    story: 'The Saura people of Odisha make ritual paintings sometimes called iditals or ikons. In homes these images can be part of ceremonies honoring ancestors or spirits. Contemporary paintings also carry the tradition’s fine lines and repeated figures onto portable surfaces.',
    materials: 'White pigment on earthen walls; also ink and paint on paper or cloth.',
    motifs: 'The tree of life, people, animals and repeated geometric borders.',
    credit: commons('Saura painting of Odisha DSCN1052 05.jpg', 'Photograph by Sumita Roy Dutta', shareAlike('4.0')),
  },
  {
    id: 'rajput', name: 'Rajput Miniature Painting', place: 'Rajasthan', region: 'west', article: 'Rajput painting', aliases: 'Rajasthani Kota Kotah Mewar Bundi Kishangarh',
    alt: 'Krishna plays a flute in a grove, surrounded by figures in a Kota miniature',
    summary: 'Distinct court schools shaped lyrical paintings of music, poetry and devotion.',
    story: 'Rajasthan’s courts supported several distinct schools, from Mewar and Kishangarh to Bundi and Kota. Artists painted poetry, royal life and musical modes. This ragamala page renders a melody as a scene with Krishna and musicians.',
    materials: 'Opaque watercolor, ink and sometimes gold on paper.',
    motifs: 'Court figures, monsoon landscapes, Krishna and musical modes.',
    credit: commons('4 Malar Ragini - Krishna Playing the Flute to Seven Gopis Holding Musical Instruments, from the Ragamala Series. Kotah, ок.1760. Cleveland MOA.jpg', 'Malar Ragini · anonymous artist, Cleveland Museum of Art', publicDomain),
  },
  {
    id: 'mughal', name: 'Mughal Miniature Painting', place: 'Delhi & Agra', region: 'north', article: 'Mughal painting',
    alt: 'Figures and palace architecture in a densely painted Mughal manuscript page',
    summary: 'Delicate manuscript illustrations and court portraiture.',
    story: 'Workshops at the Mughal courts brought together artists trained in Persian and South Asian traditions. They illustrated chronicles, fables and epic translations. Court portraiture and close studies of plants and animals also became important parts of the style.',
    materials: 'Ink, opaque watercolor and sometimes gold on paper.',
    motifs: 'Court scenes, detailed architecture, portraits and natural history.',
    credit: commons('Krishna-kills-the-evil-king-of-Mathura-Kansa---Mughal-Painting-c1590 V & A.jpg', 'Krishna killing Kansa · Victoria and Albert Museum', shareAlike('4.0')),
  },
  {
    id: 'pahari', name: 'Pahari Miniature Painting', place: 'Himachal Pradesh', region: 'north', article: 'Pahari painting', aliases: 'Kangra Guler Basohli Chamba Mankot',
    alt: 'Women in bright garments gather in a green landscape in a Pahari miniature',
    summary: 'Foothill court painting, from Basohli’s strong colors to Kangra’s soft landscapes.',
    story: 'Pahari refers to a family of schools that developed across Himalayan foothill kingdoms. Painters illustrated devotional and romantic texts, using everything from the brilliant backgrounds of Basohli to the subtly layered landscapes associated with Guler and Kangra.',
    materials: 'Fine brushwork in opaque pigments on paper.',
    motifs: 'Lovers, flowing water, hill landscapes and scenes from poetry.',
    credit: cleveland('2018.91', 'A group of women in ecstasy before Madhava'),
  },
  {
    id: 'mysore', name: 'Mysore Painting', place: 'Karnataka', region: 'south', article: 'Mysore painting',
    alt: 'Saraswati holds a veena against a dark green background in a Mysore painting',
    summary: 'Devotional images with delicate gold ornament and restrained relief.',
    story: 'Mysore painting flourished under the patronage of the Wodeyar court. Artists painted deities and devotional scenes using delicate shading and careful gold detailing. The gilding often accents small features such as crowns, jewelry and arches.',
    materials: 'Paint on prepared paper or board, gesso relief and gold.',
    motifs: 'Saraswati, decorated halos, ornate garments and fine gold lines.',
    credit: commons('Mysore Painting.jpg', 'Durgada Krishnappa', publicDomain),
  },
  {
    id: 'ajanta', name: 'Ajanta Cave Murals', place: 'Maharashtra', region: 'west', article: 'Ajanta Caves',
    alt: 'The crowned Bodhisattva Padmapani in an ancient Ajanta mural', position: '37%',
    summary: 'Buddhist murals in rock-cut caves, painted on layers of plaster.',
    story: 'The rock-cut caves at Ajanta preserve some of India’s best-known early paintings. Murals tell stories from the lives of the Buddha, including the Jataka tales, and portray richly dressed Bodhisattvas. Many of the surviving paintings date to the fifth century CE.',
    materials: 'Pigments applied to prepared layers of plaster over rock.',
    motifs: 'Bodhisattvas, lotus flowers, princely figures and expressive gestures.',
    credit: commons('Ajanta Padmapani.jpg', 'Bodhisattva Padmapani · anonymous artist', publicDomain),
  },
  {
    id: 'sohrai', name: 'Sohrai & Khovar', place: 'Jharkhand', region: 'east', article: 'Sohrai and Khovar painting', aliases: 'Kohbar Khovar Hazaribagh',
    alt: 'An example of the Sohrai and Khovar painting traditions of Jharkhand',
    summary: 'Earthen wall paintings associated with harvests and marriages.',
    story: 'In villages around Hazaribagh, women have passed down the skills of Sohrai and Khovar wall painting. Sohrai is associated with the harvest and cattle festival, while Khovar decorates spaces for weddings. Designs vary among communities and can be brushed, finger-painted or comb-cut.',
    materials: 'Natural earth colors; brushes, fingers or combs.',
    motifs: 'Animals, birds, flowers and contrasting bands or combed lines.',
    credit: commons('Sohrai and Kohbar Paintings 01.jpg', 'Photograph by Pratha Bopche', cc0),
  },
  {
    id: 'rogan', name: 'Rogan Painting', place: 'Gujarat', region: 'west', article: 'Rogan painting', aliases: 'Kutch Kachchh Nirona',
    alt: 'A brightly colored Tree of Life Rogan painting on dark cloth',
    summary: 'Glossy, threadlike patterns drawn on cloth with colored castor-oil paste.',
    story: 'In Kutch, Rogan artisans draw on cloth with a thick paste made from processed castor oil and pigment. A small metal stylus lifts a strand of color, which the artist guides over the surface. Folding the cloth can transfer a design to make a mirror image.',
    materials: 'Pigmented castor-oil paste, a metal stylus and cloth.',
    motifs: 'Symmetrical trees of life, flowers and intricate mirrored patterns.',
    credit: commons('Rogan-art-Tree-of-Life-Abdul-Gafur-Khatri-29-12-2013.jpg', 'Abdul Gafur Khatri · photograph by Wiki-uk', shareAlike('3.0')),
  },
  {
    id: 'bengal', name: 'Bengal Patua Scrolls', place: 'West Bengal', region: 'east', reading: 'https://imp-art.org/articles/patua/', aliases: 'Banglar Patachitra Patua Chitrakar',
    alt: 'Painted narrative scenes by Pampa Chitrakar',
    summary: 'Paintings unrolled by storytellers as they sing their way through the scenes.',
    story: 'Patua artists, also called chitrakars, paint narrative scrolls known as pats. A performer unrolls the scroll as they sing a corresponding song. Subjects range from religious tales to contemporary events and messages about public life.',
    materials: 'Pigments on paper, often reinforced with cloth.',
    motifs: 'Stacked scenes, vivid colors and figures outlined for a distant audience.',
    credit: commons('Patachitra by Pampa Chitrakar.jpg', 'Pampa Chitrakar · photograph by Rahil2306', shareAlike('4.0')),
  },
  {
    id: 'assam', name: 'Assamese Manuscript Painting', place: 'Assam', region: 'northeast', reading: 'https://imp-art.org/perspectives/dispatches/ananda-lahari-manuscript-depiction-of-female-divinity-in-assamese-neo-vaishnavite-painting/', aliases: 'Satra Sattra Majuli Sanchipat',
    alt: 'Palace buildings against a deep blue sky in an Assamese Katha Bhagawat folio',
    summary: 'Illustrated folios shaped by Assamese monasteries and court workshops.',
    story: 'Assamese manuscript painters illustrated works such as the Ramayana and the Bhagavata Purana. Satras, Vaishnava monastic institutions, were important centers for preserving and making illustrated manuscripts. Figures were often arranged across elongated folios.',
    materials: 'Natural pigments on prepared sanchi bark or other writing surfaces.',
    motifs: 'Long-format compositions, narrative figures and bold areas of color.',
    credit: commons('A painting from Katha Bhagawat manuscript of Punia Satra, Jorhat.jpg', 'Photograph by ComparingQuantities', shareAlike('4.0')),
  },
  {
    id: 'pithora', name: 'Pithora Painting', place: 'Madhya Pradesh & Gujarat', region: 'central', alsoRegions: ['west'], reading: 'https://imp-art.org/articles/pithora-painting/', aliases: 'Bhil Bhilala Rathwa Rathva',
    alt: 'Rows of painted horses and small figures in a Pithora mural',
    summary: 'Ceremonial murals filled with horses, riders and figures from community life.',
    story: 'Pithora is a ceremonial wall-painting tradition practiced by communities including the Rathwa, Bhil and Bhilala. The murals are often commissioned in connection with a vow. Painters arrange groups of horses and riders alongside animals, people and scenes from daily life.',
    materials: 'Colored pigments painted over a prepared interior wall.',
    motifs: 'Rows of horses and riders, deities, animals and village scenes.',
    credit: commons('Pithora Painting at Crafts Museum.jpg', 'Photograph by Anilbhardwajnoida', shareAlike('3.0')),
  },
  {
    id: 'thangka', name: 'Himalayan Thangka', place: 'Sikkim', region: 'northeast', alsoRegions: ['north'], article: 'Thangka', aliases: 'Tibetan Buddhist Ralang Vajrayana',
    alt: 'A painted thangka of Vaishravana at Ralang Monastery in Sikkim',
    summary: 'Buddhist paintings mounted as scrolls and used for devotion and teaching.',
    story: 'Thangkas are portable devotional images in Tibetan Buddhist traditions across the Himalayas, including in Sikkim and Ladakh. Painters use established proportions and symbols so a viewer can recognize a deity or follow a sacred narrative. This example at Ralang Monastery depicts Vaishravana.',
    materials: 'Pigments on prepared cloth, often mounted in silk brocade.',
    motifs: 'Deities, protective figures, halos and highly structured compositions.',
    credit: commons('Thangka at Ralang Monastery sikkim.jpg', 'Photograph by Prof Ranga Sai', shareAlike('4.0')),
  },
];

export const paintingRegions = (item) => [item.region, ...(item.alsoRegions ?? [])];
export const readingUrl = (item) => item.reading ??
  `https://en.wikipedia.org/wiki/${encodeURIComponent(item.article.replaceAll(' ', '_'))}`;
const normalize = (text) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
const indexes = new Map(paintings.map((item) => [item.id, normalize([
  item.name, item.place, ...paintingRegions(item).map((region) => regions[region]),
  item.aliases, item.summary, item.story, item.materials, item.motifs,
].join(' '))]));

export function findPaintings(query = '', region = '') {
  const terms = normalize(query).match(/[\p{Letter}\p{Number}]+/gu) ?? [];
  if (query.trim() && !terms.length) return [];
  return paintings.filter((item) =>
    (!region || paintingRegions(item).includes(region)) && terms.every((term) => indexes.get(item.id).includes(term)));
}
