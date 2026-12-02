import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { s3Storage } from "@payloadcms/storage-s3";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";

import { Events } from "./collections/Events";
import { Gallery, Partners, TourStops } from "./collections/Campus";
import { Media } from "./collections/Media";
import { News } from "./collections/News";
import { Newsletters } from "./collections/Newsletters";
import { People } from "./collections/People";
import { Programmes } from "./collections/Programmes";
import { Publications, ResearchCentres, ResearchProjects } from "./collections/Research";
import { Scholarships } from "./collections/Scholarships";
import { Schools } from "./collections/Schools";
import { Stories } from "./collections/Stories";
import { Users } from "./collections/Users";
import { Vacancies } from "./collections/Vacancies";
import { pageGlobals } from "./globals/Pages";
import { Navigation, SiteSettings } from "./globals/Settings";
import { withGlobalSiteSync, withSiteSync } from "./cms/sync/hooks";
import { siteSnapshotEndpoint } from "./cms/endpoints/site-snapshot";
import { migrations } from "./migrations";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

// Uploads go to S3-compatible storage (Cloudflare R2 or AWS S3) once S3_BUCKET is set.
// Without it, files are saved on the server's disk: MEDIA_DIR, or ./media by default.
// On cPanel, MEDIA_DIR should point outside the app's folder so redeploys never remove uploads.
const useS3 = Boolean(process.env.S3_BUCKET);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: " | KCU Admin" },
  },
  // The order here is the order of the admin sidebar.
  collections: [
    News,
    Events,
    Newsletters,
    Schools,
    Programmes,
    Publications,
    ResearchCentres,
    ResearchProjects,
    People,
    Stories,
    Scholarships,
    Vacancies,
    Gallery,
    Partners,
    TourStops,
    Media,
  ]
    // Saving content refreshes the website (see src/cms/sync/hooks.ts). Users are not site content.
    .map(withSiteSync)
    .concat(Users),
  globals: [...pageGlobals, SiteSettings, Navigation].map(withGlobalSiteSync),
  endpoints: [siteSnapshotEndpoint],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || "",
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || "" },
    migrationDir: path.resolve(dirname, "migrations"),
    // In production the schema is only changed by migrations (npm run payload migrate:create), applied on start-up.
    // In development Payload keeps updating the schema as collections change.
    prodMigrations: migrations,
  }),
  sharp,
  plugins: [
    s3Storage({
      enabled: useS3,
      collections: { media: true },
      bucket: process.env.S3_BUCKET || "",
      config: {
        endpoint: process.env.S3_ENDPOINT || undefined,
        region: process.env.S3_REGION || "auto",
        forcePathStyle: true,
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || "",
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || "",
        },
      },
    }),
  ],
});
