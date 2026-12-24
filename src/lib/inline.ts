// Renders a short string with Markdown-style links ([text](url)) to safe HTML.
const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function inlineLinks(text: string): string {
  return escape(text).replace(
    /\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g,
    (_, label, href) => `<a href="${href}">${label}</a>`,
  );
}
