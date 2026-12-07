import { Container } from "@inglorious/ui/container"

/** The class of every page root: the Plenaria ui theme (see `styles/theme.css`). */
export const THEME = "iw-theme-plenaria"

/**
 * The page column: a ui Container as wide as `--maxw`, with the page gutter.
 */
export const Wrap = {
  /**
   * @param {import("@inglorious/ui/container").ContainerProps & { className?: string }} props
   */
  render({ className = "", ...props }) {
    return Container.render({
      maxWidth: "var(--maxw)",
      padding: "none",
      ...props,
      className: `wrap ${className}`,
    })
  },
}
