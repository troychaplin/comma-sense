/**
 * Comma Sense — table and pagination customizer modal.
 *
 * Controls on the left write to the `commaSenseStyles` attribute; the preview
 * on the right renders a sample of the linked CSV with the same CSS custom
 * properties the frontend uses, so what you see matches the published table.
 */

import {
  // eslint-disable-next-line @wordpress/no-unsafe-wp-apis -- No stable equivalent; matches core's own color controls.
  __experimentalColorGradientSettingsDropdown as ColorGradientSettingsDropdown,
  // eslint-disable-next-line @wordpress/no-unsafe-wp-apis -- No stable equivalent; matches core's own color controls.
  __experimentalUseMultipleOriginColorsAndGradients as useMultipleOriginColorsAndGradients,
  RichText,
} from "@wordpress/block-editor";
import {
  Button,
  Modal,
  // eslint-disable-next-line @wordpress/no-unsafe-wp-apis -- ToolsPanel has no stable export yet.
  __experimentalToolsPanel as ToolsPanel,
  // eslint-disable-next-line @wordpress/no-unsafe-wp-apis -- ToolsPanel has no stable export yet.
  __experimentalToolsPanelItem as ToolsPanelItem,
  // eslint-disable-next-line @wordpress/no-unsafe-wp-apis -- No stable equivalent.
  __experimentalUnitControl as UnitControl,
} from "@wordpress/components";
import { __ } from "@wordpress/i18n";

import { getStyleVars } from "../appearance";

const PREVIEW_ROWS = 6;

/**
 * Replicates core's private ColorToolsPanel wrapper (as in Priority Plus
 * Navigation) for the contiguous bordered colour-group appearance.
 */
function ColorToolsPanel({ label, resetAll, children }) {
  return (
    <ToolsPanel
      label={label}
      resetAll={resetAll}
      hasInnerWrapper
      className="color-block-support-panel"
      __experimentalFirstVisibleItemClass="first"
      __experimentalLastVisibleItemClass="last"
    >
      <div className="color-block-support-panel__inner-wrapper">{children}</div>
    </ToolsPanel>
  );
}

function TablePreview({ head, body, className, styleVars }) {
  const rows = (body || []).slice(0, PREVIEW_ROWS);
  const isStriped = (className || "").includes("is-style-stripes");

  return (
    <>
      <figure
        className={`comma-sense${isStriped ? " is-style-stripes" : ""}`}
        style={styleVars}
      >
        <table>
          {head?.length > 0 && (
            <thead>
              {head.map((row, r) => (
                <tr key={r}>
                  {row.cells.map((cell, c) => (
                    <RichText.Content
                      key={c}
                      tagName="th"
                      value={cell.content}
                    />
                  ))}
                </tr>
              ))}
            </thead>
          )}
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.cells.map((cell, c) => (
                  <RichText.Content key={c} tagName="td" value={cell.content} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <nav className="comma-sense-pagination" aria-hidden="true">
          <span className="comma-sense-pagination__btn">
            {__("Previous", "comma-sense")}
          </span>
          <span className="comma-sense-pagination__pages">
            {[1, 2, 3].map((page) => (
              <span
                key={page}
                className={`comma-sense-pagination__page${
                  page === 1 ? " comma-sense-pagination__page--active" : ""
                }`}
              >
                {page}
              </span>
            ))}
          </span>
          <span className="comma-sense-pagination__btn">
            {__("Next", "comma-sense")}
          </span>
        </nav>
      </figure>
      <p className="comma-sense-customizer__preview-note">
        {__(
          "Preview shows the first rows of your CSV. Your theme’s table styles may add to this on the site.",
          "comma-sense",
        )}
      </p>
    </>
  );
}

export function CustomizerModal({ attributes, setAttributes, onClose }) {
  const { commaSenseStyles: styles = {}, head, body, className } = attributes;
  const colorSettings = useMultipleOriginColorsAndGradients();

  const setStyle = (key, value) => {
    const next = { ...styles };
    if (value) {
      next[key] = value;
    } else {
      delete next[key];
    }
    setAttributes({ commaSenseStyles: next });
  };

  const resetKeys = (keys) => {
    const next = { ...styles };
    keys.forEach((key) => delete next[key]);
    setAttributes({ commaSenseStyles: next });
  };

  const colorItem = (key, label) => ({
    label,
    colorValue: styles[key],
    onColorChange: (color) => setStyle(key, color),
    resetAllFilter: () => resetKeys([key]),
    enableAlpha: true,
    isShownByDefault: true,
  });

  const colorDropdown = (items) => (
    <ColorGradientSettingsDropdown
      __experimentalIsRenderedInSidebar
      settings={items}
      {...colorSettings}
      gradients={[]}
      disableCustomGradients
    />
  );

  const tableColorKeys = [
    "headerBackground",
    "headerText",
    "stripeBackground",
    "rowHoverBackground",
  ];
  const paginationColorKeys = [
    "paginationBackground",
    "paginationText",
    "paginationActiveBackground",
    "paginationActiveText",
    "paginationBorderColor",
  ];

  return (
    <Modal
      title={__("Customize table", "comma-sense")}
      onRequestClose={onClose}
      className="comma-sense-customizer"
      size="fill"
    >
      <div className="comma-sense-customizer__layout">
        <div className="comma-sense-customizer__controls">
          <ColorToolsPanel
            label={__("Table colors", "comma-sense")}
            resetAll={() => resetKeys(tableColorKeys)}
          >
            {colorDropdown([
              colorItem(
                "headerBackground",
                __("Header background", "comma-sense"),
              ),
              colorItem("headerText", __("Header text", "comma-sense")),
              colorItem(
                "stripeBackground",
                __("Stripe background", "comma-sense"),
              ),
              colorItem(
                "rowHoverBackground",
                __("Row hover background", "comma-sense"),
              ),
            ])}
          </ColorToolsPanel>

          <ToolsPanel
            label={__("Table spacing", "comma-sense")}
            resetAll={() => resetKeys(["cellPadding"])}
          >
            <ToolsPanelItem
              label={__("Cell padding", "comma-sense")}
              hasValue={() => !!styles.cellPadding}
              onDeselect={() => resetKeys(["cellPadding"])}
              isShownByDefault
            >
              <UnitControl
                label={__("Cell padding", "comma-sense")}
                value={styles.cellPadding || ""}
                onChange={(val) => setStyle("cellPadding", val)}
                units={[
                  { value: "px", label: "px", default: 8 },
                  { value: "em", label: "em", default: 0.5 },
                  { value: "rem", label: "rem", default: 0.5 },
                ]}
                min={0}
                __next40pxDefaultSize
              />
            </ToolsPanelItem>
          </ToolsPanel>

          <ColorToolsPanel
            label={__("Pagination colors", "comma-sense")}
            resetAll={() => resetKeys(paginationColorKeys)}
          >
            {colorDropdown([
              colorItem(
                "paginationBackground",
                __("Button background", "comma-sense"),
              ),
              colorItem("paginationText", __("Button text", "comma-sense")),
              colorItem(
                "paginationActiveBackground",
                __("Current page background", "comma-sense"),
              ),
              colorItem(
                "paginationActiveText",
                __("Current page text", "comma-sense"),
              ),
              colorItem(
                "paginationBorderColor",
                __("Button border", "comma-sense"),
              ),
            ])}
          </ColorToolsPanel>

          <ToolsPanel
            label={__("Pagination style", "comma-sense")}
            resetAll={() => resetKeys(["paginationRadius"])}
          >
            <ToolsPanelItem
              label={__("Button radius", "comma-sense")}
              hasValue={() => !!styles.paginationRadius}
              onDeselect={() => resetKeys(["paginationRadius"])}
              isShownByDefault
            >
              <UnitControl
                label={__("Button radius", "comma-sense")}
                value={styles.paginationRadius || ""}
                onChange={(val) => setStyle("paginationRadius", val)}
                units={[
                  { value: "px", label: "px", default: 3 },
                  { value: "em", label: "em", default: 0.25 },
                  { value: "%", label: "%", default: 50 },
                ]}
                min={0}
                __next40pxDefaultSize
              />
            </ToolsPanelItem>
          </ToolsPanel>
        </div>

        <div className="comma-sense-customizer__preview">
          <TablePreview
            head={head}
            body={body}
            className={className}
            styleVars={getStyleVars(styles)}
          />
        </div>
      </div>

      <div className="comma-sense-customizer__footer">
        <Button
          variant="tertiary"
          isDestructive
          onClick={() => setAttributes({ commaSenseStyles: {} })}
        >
          {__("Reset to defaults", "comma-sense")}
        </Button>
        <Button variant="primary" onClick={onClose}>
          {__("Done", "comma-sense")}
        </Button>
      </div>
    </Modal>
  );
}
