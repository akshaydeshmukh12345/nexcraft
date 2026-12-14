import { PageHeader } from "./ui";

export default function AdminPageHeader({ eyebrow, title, description, actions, meta }) {
  return (
    <PageHeader
      eyebrow={eyebrow}
      title={title}
      description={description}
      actions={actions}
      meta={meta}
    />
  );
}
