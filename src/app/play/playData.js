import { IMAGES } from "../../../public/images";
import { SPATIAL } from "../../../public/images/SpatialAge";

// Categories for the play lab. Colors are non-text marks (≥3:1 on black).
export const PLAY_CATEGORIES = {
  digital: { label: "Digital", color: "#3d6fd6" },
  object: { label: "Objects", color: "#c8701a" },
  web: { label: "Web", color: "#8a8a8a" },
  wood: { label: "Wood", color: "#9a6b3f" },
};
export const PLAY_CATEGORY_ORDER = ["digital", "object", "web", "wood"];

// Builds: larger, named projects shown "on the bench".
// To add one, copy an entry and fill it in:
//   cover   – an image import (e.g. IMAGES.PLAY_LAMP) or a "/path.jpg" string.
//             Leave it out to show a dot-grid placeholder.
//   status  – "in-progress" or "done"
//   link    – optional URL; the card becomes a link when set
export const PLAY_BUILDS = [
  {
    id: "lamp",
    title: "Lamp",
    category: "object",
    note: "Physical product exploration",
    materials: ["3D print", "Wood", "LED"],
    status: "in-progress",
  },
  {
    id: "website",
    title: "Website",
    category: "web",
    note: "Playful web design project",
    materials: ["Figma", "React"],
    status: "in-progress",
  },
  {
    id: "woodworking",
    title: "Woodworking",
    category: "wood",
    note: "Furniture and small objects",
    materials: ["Hardwood", "Hand tools"],
    status: "in-progress",
  },
];

// Features: standalone projects with their own section.
//   rows    – rows of images for the bento, each with its shape (ratio)
//   link    – optional { label, href } shown as a button under the text
export const PLAY_FEATURES = [
  {
    id: "dtla-artist-spotlight",
    title: "DTLA Marriott Artist Spotlight",
    kind: "Public art",
    category: "digital",
    rows: [
      [{
        video: "/Media/DTLAMarriott/MarriotHero.mp4",
        alt: "DTLA Artist Spotlight animation on the Marriott display near LA Live",
        ratio: 1900 / 1080,
        naturalHeight: true,
      }],
      [{
        video: "/Media/DTLAMarriott/MarriotFinalVidMain.mp4",
        alt: "Final render of the DTLA Artist Spotlight animation",
        ratio: 16 / 9,
      }],
      [{
        video: "/Media/DTLAMarriott/MarriotProcess.mp4",
        alt: "Process behind the DTLA Artist Spotlight animation",
        ratio: 2128 / 640,
      }],
    ],
    description:
      "Selected to create a custom animation interspersed between advertisements on a large-scale display in downtown Los Angeles near LA Live. The goal was to bring a sense of joy, wonder, and beauty back into the urban landscape. In a world where our attention is constantly harvested for capitalistic gain, it's vital not to lose these qualities and to pause amidst the chaos and allow our imagination to run free.",
    context:
      "Los Angeles maintains a public art fund dedicated to spotlighting local artists throughout the city, bringing creative works to prominent urban spaces and fostering cultural engagement within the community. This initiative provided the opportunity to bring an original animation to a large-scale display near LA Live, reaching thousands of people each day.",
    meta: ["Fall 2025", "3D Artist", "Blender"],
  },
  {
    id: "stitch-creator",
    title: "Stitch",
    kind: "Art tools",
    category: "digital",
    description:
      "Stitch is a cross-stitch art creator for composing designs on a stitch grid. Build a pattern with thread colors, motifs, and layers, then export a chart.",
    link: {
      label: "Open Stitch",
      href: "https://stitch-creator.vercel.app/",
    },
    gallery: [
      {
        video: "/images/stitch/stitch-editor-demo.mp4",
        poster: "/images/stitch/stitch-editor-demo-poster.webp",
        alt: "Screen recording of a pink feather pattern being edited in the Stitch cross-stitch editor",
        width: 1920,
        height: 1070,
        layout: "hero",
        tone: "screen",
      },
      {
        src: "/images/stitch/cross-stitch-chart.png",
        alt: "Cross-stitch chart for a pink feather, with grid coordinates, stitch symbols, and a thread key",
        width: 1439,
        height: 1589,
        layout: "pair",
        tone: "paper",
      },
      {
        src: "/images/stitch/pink-feather-hoop.webp",
        alt: "Pink feather cross-stitch framed by black bows in a wooden hoop",
        width: 1254,
        height: 1254,
        layout: "pair",
        tone: "paper",
      },
      {
        src: "/images/stitch/navy-hounds-medallion.webp",
        alt: "Navy cross-stitch of three hounds inside an oval border",
        width: 1064,
        height: 1479,
        layout: "portrait-pair",
        tone: "paper",
      },
      {
        src: "/images/stitch/cross-stitch-artwork.webp",
        alt: "Blue and gray stitched portrait with a framed detail and globe motif",
        width: 1879,
        height: 2304,
        layout: "portrait-pair",
        tone: "paper",
      },
      {
        src: "/images/stitch/memento-hoop.webp",
        alt: "Blue stitched portrait, framed head, and globe worked on fabric in a wooden hoop",
        width: 1086,
        height: 1448,
        layout: "memento-pair",
        tone: "paper",
      },
      {
        src: "/images/stitch/pug-cross-stitch.webp",
        alt: "Framed cross-stitch portrait of a pug with pink decorative borders and script lettering",
        width: 1254,
        height: 1254,
        layout: "memento-pair",
        tone: "paper",
      },
    ],
  },
  {
    id: "spatial-age",
    compact: true,
    title: "The Spatial Age",
    kind: "Research",
    category: "digital",
    rows: [[{ src: SPATIAL.SPINNING_BENCH, alt: "Spinning bench captured as a radiance field", ratio: 16 / 9 }]],
    description:
      "How spatialization is redefining our reality, memory, and experience. A speculative look at radiance fields and what it means to capture a moment in three dimensions.",
    meta: ["October 2022"],
    link: {
      label: "Read the article",
      href: "https://radiancefields.com/unlocking-the-spatial-age-how-nerf-technology-is-redefining-our-reality-memory-and-experience/",
    },
  },
  {
    id: "posters",
    compact: true,
    title: "Poster animation",
    kind: "Posters",
    category: "digital",
    rows: [
      [
        { src: IMAGES.PLAY_30, alt: "Animated rave poster for Section Studio at François Ghebaly", ratio: 331 / 414 },
        { video: "/Media/Play/canary-poster.mp4", alt: "Poster animation for The Canary Test", ratio: 720 / 1280 },
      ],
    ],
    description:
      "Animated posters for events and shows, including a rave for Section Studio at François Ghebaly and a poster animation for The Canary Test.",
    meta: ["2021–2023"],
  },
  {
    id: "planstrument",
    title: "Planstrument",
    kind: "Musical instrument",
    category: "object",
    rows: [
      [
        {
          embed: "https://www.youtube.com/embed/QPqFVQ77BWg",
          alt: "Playing Planstrument with plants, fruit, and touch controls",
          ratio: 16 / 9,
        },
      ],
      [
        {
          embed: "https://www.youtube.com/embed/MfHfZkrkM6s",
          alt: "Planstrument final performance",
          ratio: 16 / 9,
        },
      ],
    ],
    description:
      "A custom plant-based musical instrument that turns touch into sound and animation. Plants, fruit, and other water- or metal-based objects act as touch sensors, triggering notes in a C major scale and visuals in Processing. A slider controls the octave, while knobs adjust how each note begins and fades.",
    meta: ["Fall 2021", "Arduino, MPR121 capacitive touch sensor, Processing"],
  },
];

// Experiments: quick studies shown in the mosaic. Add a `category` to
// file new ones under Objects, Web, or Wood.
export const PLAY_EXPERIMENTS = [
  IMAGES.PLAY_18,
  IMAGES.PLAY_1,
  IMAGES.PLAY_2,
  IMAGES.PLAY_3,
  IMAGES.PLAY_32,
  IMAGES.PLAY_4,
  IMAGES.PLAY_6,
  IMAGES.PLAY_10,
  IMAGES.PLAY_12,
  IMAGES.PLAY_13,
  IMAGES.PLAY_14,
  IMAGES.PLAY_7,
  IMAGES.PLAY_15,
  IMAGES.PLAY_5,
  IMAGES.PLAY_35,
  IMAGES.PLAY_17,
  IMAGES.PLAY_11,
  IMAGES.PLAY_19,
  IMAGES.PLAY_20,
  IMAGES.PLAY_33,
  IMAGES.PLAY_21,
  IMAGES.PLAY_36,
  IMAGES.PLAY_22,
  IMAGES.PLAY_23,
  IMAGES.PLAY_34,
  IMAGES.PLAY_24,
  IMAGES.PLAY_27,
  IMAGES.PLAY_26,
  IMAGES.PLAY_25,
  IMAGES.PLAY_28,
  IMAGES.PLAY_37,
  IMAGES.PLAY_29,
  IMAGES.PLAY_31,
].map((src, i) => ({ id: `exp-${i + 1}`, src, category: "digital" }));
