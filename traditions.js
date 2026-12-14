import { paintings } from './catalog.js';

const film = (id, title, source, type = 'Demonstration') => ({
  url: `https://www.youtube.com/watch?v=${id}`, title, source, type,
});

export const traditionNotes = {
  gond: {
    states: ['MP'],
    process: 'On paper or canvas, the artist outlines the animal, plant or spirit, then breaks the silhouette into areas of color. Repeated dots, dashes or curved lines fill each area. The direction of these marks can make a branch seem to grow or a bird’s feathers seem to ripple.',
    videos: [film('ZB7nlOPm16M', 'Gond art with Durgabai Vyam', 'Floating Canvas Company', 'Artist at work')],
  },
  mithila: {
    states: ['BR'],
    process: 'A painter typically places the main figure or ritual symbol first and draws a border around the composition. Color-filled bharni work and line-based kachni work use different ways of building up the spaces. In both, small details inside and around the figures reward a close look.',
    videos: [film('7Y82AaKAopo', 'Madhubani painting in the making', 'Culturebox')],
  },
  warli: {
    states: ['MH'],
    process: 'Traditionally an earthen wall is the ground for white lines brushed on with rice paste. A head can be a circle, a torso and hips two triangles, and limbs single strokes. Changing the angle of a few strokes turns standing figures into dancers, farmers or hunters.',
    videos: [
      film('zg2xukdWkzk', 'Warli painting: the artists and their landscape', 'Sahapedia', 'Field documentary'),
      film('DEwJWdjlP8Q', 'Paint a Warli-style dance scene', 'Children’s Art Museum of India', 'Modern classroom exercise'),
    ],
  },
  pattachitra: {
    states: ['OD'],
    process: 'Painters stiffen the cloth with a chalk and tamarind-seed preparation and polish it smooth. They lay out the composition, fill in areas of color, then define faces, jewelry and ornamental borders with fine brushwork.',
    videos: [film('0jZ3oigkdoE', 'Pattachitra making in Raghurajpur', 'IndiTales', 'Artisan village demonstration')],
  },
  kalamkari: {
    states: ['AP'],
    process: 'In Srikalahasti the artist draws on prepared cotton with a kalam. Mordants help color bind to specific areas, while washing and dyeing between stages develops the final palette. Machilipatnam artisans are known for applying designs with carved blocks instead.',
    videos: [film('IqPm26Bd6VM', 'Kalamkari with master artist Sudheer', 'MeMeraki', 'Artist at work')],
  },
  tanjore: {
    states: ['TN'],
    process: 'The painter transfers the image to a cloth-covered board and builds raised areas for crowns, jewelry or the shrine. Gold foil goes over the relief, and painted color brings the face, clothing and background into focus.',
    videos: [film('piQm6w4S1W0', 'Thanjavur painting with Shikha Bajaj', 'Plano Public Library', 'Artist demonstration')],
  },
  phad: {
    states: ['RJ'],
    process: 'The cloth is prepared and smoothed before figures and settings are laid out across it. Flat areas of pigment establish the scenes; outlines and features make them legible at a distance. In performance, the storyteller points to different scenes as the epic unfolds.',
    videos: [film('851emSB7H_s', 'Phad painting with Kalyan Joshi', 'SPIC MACAY', 'Artist demonstration')],
  },
  pichwai: {
    states: ['RJ'],
    process: 'A painter sketches the arrangements of figures, flowers and architecture on cotton, then builds them with flat colors and fine outlines. The design often reflects the festival or season when the cloth would hang behind Shrinathji.',
    videos: [film('2XeetxcP6T8', 'Raghunandan Sharma and Pichwai artists from Nathdwara', 'Nita Mukesh Ambani Cultural Centre', 'Artist feature')],
  },
  kalighat: {
    states: ['WB'],
    process: 'Sweeping brush lines define figures quickly on paper. Tints model a cheek or the folds of a sari while the background often stays bare. Compare the long, flexible outlines in this style with the dense ornament in a narrative scroll.',
    videos: [
      film('D1ZEfX4IEQQ', 'Kalighat Pat painting', 'Shilpo Proyas'),
      film('kxv-gsVwitk', 'Meet Kalighat artist Uttam Chitrakar', 'MeMeraki', 'Artist profile'),
    ],
  },
  cheriyal: {
    states: ['TG'],
    process: 'Painters coat cotton to make a smooth surface, then organize the story in sections. Red grounds help the colorful figures stand out; profiles, gestures and painted borders make an episode recognizable when that part of the scroll is unrolled.',
    videos: [film('h5PXPi7Q0KA', 'Inside a Cheriyal painting family', 'Jasti', 'Workshop documentary')],
  },
  kerala: {
    states: ['KL'],
    process: 'A drawing is laid out on prepared plaster or, for portable work, a canvas. In many examples, painters build up color gradually with narrow strokes and dots, then sharpen the contours and ornaments against the earth-colored ground.',
    videos: [film('uoVD0wyc_oI', 'Kerala mural painting workshop', 'Embassy of India, Tokyo', 'Workshop')],
  },
  saura: {
    states: ['OD'],
    process: 'A traditional wall painting can start with an ochre earth ground. Fine light-colored strokes make people, animals and plants, sometimes enclosed in a border. Each figure contributes to the scene and its ritual meaning; the portable drawing in the collection is a separate format.',
    reading: 'https://dsource.in/resource/saura-painting-raghurajpur-orissa/video-0/saura-painting-raghurajpur-orissa',
    videos: [
      film('3MbD2h6sUeQ', 'Lakhmi Sabara on Lanjia Saura murals', 'Virasat E Foundation', 'Artist interview'),
      film('huBIioX0O6s', 'A drawn study of Saura imagery', 'Imagination Gallery', 'Modern study; not a ritual demonstration'),
    ],
  },
  rajput: {
    states: ['RJ'],
    process: 'Miniature painters prepare a sheet of paper, lay out the composition, and apply pigments in layers. Once the main shapes are in place, the smallest brushes can pick out leaves, textiles and facial features. Look at how much information is compressed into each small area.',
    videos: [
      film('vbuQFmv87N8', 'Pigments and fine brushes at Ashoka Arts, Udaipur', 'Sammy and Tommy', 'Workshop visit'),
      film('KzTbYkp_FRg', 'The delicate beauty of Indian miniature painting', 'Doordarshan National', 'Historical context'),
    ],
  },
  mughal: {
    states: ['DL', 'UP'],
    process: 'Painted manuscript pages were often the work of several specialists. They prepared fine pigments with a binder and used small brushes to apply color and detail. Some areas might be burnished for a sheen, while others were left matte.',
    videos: [
      film('T98lFmoCWbU', 'Paint and paper in Shah Jahan’s Padshahnama', 'Royal Collection Trust curator · OpenArtsArchive', 'Curator’s close-up'),
      film('w8PnBYmxHi4', 'Shahzia Sikander prepares paper and layers color', 'Art21', 'Related manuscript techniques · modern demonstration'),
    ],
  },
  pahari: {
    states: ['HP', 'JK'],
    process: 'Painters worked on small sheets with layers of opaque color and fine brush lines. In a Kangra landscape, look for the way overlapping hills, small trees and figures guide the eye. Early Basohli examples often treat space and color quite differently.',
    videos: [film('Vskmx7kncQg', 'Pahari miniature painting: the technique', 'Sarang Sharma', 'Technique film')],
  },
  mysore: {
    states: ['KA'],
    process: 'An artist lays down the figure and its surrounding ornament, then uses a relief paste on selected lines or details. Gold foil is applied to those raised areas. Shading and brushwork finish the figure, while the areas of relief remain comparatively delicate.',
    videos: [film('6uVhnfJqrqc', 'Starting a Mysore painting', 'Art Club', 'Studio tutorial')],
  },
  ajanta: {
    states: ['MH'],
    process: 'The rock was leveled with plaster and given a finer surface to paint on. Painters outlined figures, applied pigments and modeled faces and bodies through changes in tone. The finished murals survive on walls and ceilings; a modern painted copy is not the ancient plaster technique.',
    videos: [
      film('m3S2Gpnku3I', 'Benoy K. Behl on documenting the Ajanta murals', 'Sangam Talks', 'Historical context'),
      film('J2q1QbscWzg', 'Painting a study of Ajanta’s Padmapani', 'jameel arts', 'Modern copy; not ancient wall technique'),
    ],
  },
  sohrai: {
    states: ['JH'],
    process: 'Sohrai painters can apply earth colors directly with fingers or brushes. In one Khovar technique, a pale slip is spread over a darker dried layer. A comb or fingers scrape through the wet top coat to reveal the dark pattern below.',
    reading: 'https://www.irci.jp/rdb/item/13898',
    videos: [
      film('6gv0rBYat1o', 'Putli Devi paints a Sohrai mural', 'Basanti Soren · Video Volunteers', 'Artist at work'),
      film('R4OsFwSAp-c', 'Sohrai: Murals of Memory', 'Contact Base · UNESCO ICHCAP', 'Field documentary'),
    ],
  },
  rogan: {
    states: ['GJ'],
    process: 'The artist works a small amount of colored castor-oil paste in the palm, lifts a strand with a metal rod and guides it onto the cloth. The rod need not touch the fabric. Folding the cloth while the paste is wet can transfer a mirror image.',
    videos: [film('H3Den05Q_D0', 'Rogan painting with the Khatri family in Nirona', 'Business Insider', 'Workshop documentary')],
  },
  bengal: {
    states: ['WB'],
    process: 'Painters arrange a narrative across successive scenes on a long scroll, often outlining the figures before adding color and fine details. When it is performed, the painter-singer reveals the sections one at a time in rhythm with the song.',
    videos: [
      film('wO2kI63t1bg', 'Bengal Pattachitra with Manoranjan Chitrakar', 'MeMeraki', 'Artist feature'),
      film('tOkCqJ4vu7M', 'Yakub Chitrakar performs his Ramayana scroll', 'The Indian Express', 'Scroll performance'),
    ],
  },
  assam: {
    states: ['AS'],
    process: 'For a sanchipat manuscript, painters work on narrow sheets prepared from the bark of the sanchi tree. They fit figures, architecture and text to that horizontal format. Other Assamese manuscripts use different supports, including prepared cotton sheets.',
    videos: [film('sW1YQql9k80', 'Mridul and Julie Barua keep Majuli’s manuscript art alive', 'PTI News', 'Workshop documentary')],
  },
  pithora: {
    states: ['MP', 'GJ'],
    process: 'The wall is prepared before specialist painters lay out the border and arrange horses, riders and other forms in rows. In a ritual setting, making the picture is only part of the work: a specialist reads and consecrates the painted wall.',
    videos: [film('VloCpGnFdtw', 'Pithora painting and Rathwa chitrakala', 'Milind Misal’s Picasso Art Studio', 'Field feature')],
  },
  thangka: {
    states: ['SK', 'LA', 'HP'],
    process: 'A grid helps the artist place a deity’s features and gestures in prescribed proportions on prepared cloth. Inking, blocks of pigment, shading and gold detail build up the figure before the painting is mounted in fabric.',
    reading: 'https://livingbuddhistart.com/',
    videos: [
      film('pX5DPAKEyC0', 'Dr. Sarika Singh on Buddhist thangka painting', 'TEDxDharamshala', 'Artist talk'),
      film('G4eNaxg2-TE', 'A Sikkim thangka mandala workshop', 'Nabojit Kar', 'Drawing demonstration'),
    ],
  },
};

export function paintingsInState(state) {
  return paintings.filter((item) => traditionNotes[item.id]?.states.includes(state));
}
