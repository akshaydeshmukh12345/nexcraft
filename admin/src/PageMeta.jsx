import { useEffect } from "react";

export default function PageMeta({ title, description }) {
  useEffect(() => {
    const previousTitle = document.title;
    const descriptionElement = document.querySelector(
      'meta[name="description"]',
    );
    const previousDescription = descriptionElement?.content;

    document.title = title;
    if (descriptionElement && description) {
      descriptionElement.content = description;
    }

    return () => {
      document.title = previousTitle;
      if (descriptionElement && previousDescription !== undefined) {
        descriptionElement.content = previousDescription;
      }
    };
  }, [description, title]);

  return null;
}
