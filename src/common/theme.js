import { Container } from "@inglorious/ui/container"

/** The classes of every page root: the ui Bootstrap theme with Plenaria's tokens (see `styles/theme.css`). */
export const THEME = "iw-theme-bootstrap iw-theme-plenaria"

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
