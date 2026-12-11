import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  trailingSlash: "always",
  integrations: [
    starlight({
      title: "Survey & Geomatics Technical Manual",
      customCss: ["./src/styles/custom.css"],
      sidebar: [
        { label: "Manual overview", link: "/" },
        {
          label: "Introduction",
          items: [{ autogenerate: { directory: "introduction" } }],
        },
      ],
    }),
  ],
});
