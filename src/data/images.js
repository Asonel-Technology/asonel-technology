// Image paths for the static site.
// Leave a src empty to use the built-in placeholder visual.
// To use a photograph, add the file under public/images and set src to its public path,
// for example "/images/hero/hero.jpg". Do not paste remote image URLs here.
//
// Logo: add the file at public/images/logo/logo.svg (or change src to the real filename).
// Navbar and footer should both read images.logo so the file can be replaced without
// editing those components.

export const images = {
  logo: {
    src: "/images/logo/ASONEL Logo.png",
    alt: "Asonel Technology",
    width: 160,
    height: 40,
  },
  hero: {
    src: "/images/hero/hero-team.jpg",
    alt: "Asonel Technology collaborators working on a software project",
  },
  about: {
    src: "",
    alt: "People in conversation about a project at Asonel Technology",
    video: import.meta.env.VITE_CLOUDINARY_ABOUT_VIDEO_URL || "",
  },
  team: {
    src: "/images/team/team-main.jpg",
    alt: "The Asonel Technology team working together",
  },
  aboutVideo: {
    src: import.meta.env.VITE_CLOUDINARY_ABOUT_VIDEO_URL || "",
    poster: "/images/about/user1.jpg",
  },
};
