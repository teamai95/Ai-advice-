import type { MDXComponents } from "mdx/types";

/** Legal pages are MDX. Headings/paragraphs map to the site's existing prose styles. */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: (props) => <h3 {...props} />,
    ...components,
  };
}
