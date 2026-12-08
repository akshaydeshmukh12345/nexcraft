# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## NexCraft business pages

The client includes routes for About, Services, Portfolio, Reviews, FAQs,
Process, Contact, Start a Project, Privacy, Terms, and the enquiry confirmation
screen. Portfolio and testimonial content are intentionally empty until
approved records are supplied. The existing homepage work illustrations are
labelled as concepts rather than client projects.

### Enquiry submission integration

The Start a Project form currently validates fields in the browser only. It
does not transmit or persist form data, and it must not be presented as a
working submission flow until a backend endpoint is implemented.

The Express server currently exposes health endpoints only. Before enabling
submissions, add a validated `POST /api/enquiries` endpoint that:

- validates and limits all submitted fields server-side;
- applies appropriate spam controls and rate limiting;
- persists enquiries only after the MongoDB connection is confirmed;
- returns a success response and reference only after persistence succeeds;
- returns clear non-success responses on validation or storage failures.

Only navigate to the enquiry confirmation page after that successful response.
Before launch, confirm data retention, access controls, privacy wording, CORS
origins, and any verified notification recipient/configuration. Do not put
credentials in the client or add an external form/email provider without
approval.
