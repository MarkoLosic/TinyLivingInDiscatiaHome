import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("blog", "routes/blog.tsx"),
  route("blog/:slug", "routes/post.tsx"),
  route("nasa-kuca", "routes/house.tsx"),
  route("okolina", "routes/surroundings.tsx"),
  route("strucnjaci", "routes/professionals.tsx"),
  route("galerija", "routes/gallery.tsx"),
  route("o-meni", "routes/about.tsx"),
  route("kontakt", "routes/contact.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
