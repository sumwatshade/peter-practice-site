# CMS (Sanity) setup

This project recommends Sanity.io for content editing by non-technical users.

Quick steps for editors/setup:

1. Create a Sanity project at https://www.sanity.io/ and note the `projectId` and `dataset`.
2. Install the Sanity studio locally or use the hosted studio.
3. Create schemas for `practitionerProfile`, `publicPage`, `condition`, `testimonial`, and `consentRecord` per `specs/001-patient-website/spec.md`.
4. Grant editor access to non-technical users and provide the `specs/001-patient-website/quickstart.md` onboarding doc (to be created).

Running the studio (local, minimal):

```bash
cd cms
# optional: npm install
npm run start  # runs `npx sanity@latest start`
```

Environment variables:
- `SANITY_PROJECT_ID` — your Sanity project id (optional for local studio)
- `SANITY_DATASET` — dataset name (defaults to `production`)

Notes:
- The studio is bootstrapped to use the schemas in `cms/schemas/`. You will still need to configure or connect a Sanity project for hosted workflows.
# CMS (Sanity) setup

This project recommends Sanity.io for content editing by non-technical users.

Quick steps for editors/setup:

1. Create a Sanity project at https://www.sanity.io/ and note the `projectId` and `dataset`.
2. Install the Sanity studio locally or use the hosted studio.
3. Create schemas for `practitionerProfile`, `publicPage`, `condition`, `testimonial`, and `consentRecord` per `specs/001-patient-website/spec.md`.
4. Grant editor access to non-technical users and provide the `specs/001-patient-website/quickstart.md` onboarding doc (to be created).

If you want, I can scaffold example Sanity schemas in `cms/schemas/` next.

Running the studio (local, minimal):

```bash
cd cms
npm install    # optional; scripts use npx so install is not required
npm run start  # runs `npx sanity@latest start`
```

Environment variables:
- `SANITY_PROJECT_ID` — your Sanity project id (optional for local studio)
- `SANITY_DATASET` — dataset name (defaults to `production`)

Notes:
- The studio is bootstrapped to use the schemas in `cms/schemas/`. You will still need to configure or connect a Sanity project for hosted workflows.
