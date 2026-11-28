/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/appearance.js"
/*!***************************!*\
  !*** ./src/appearance.js ***!
  \***************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   STYLE_VARS: () => (/* binding */ STYLE_VARS),
/* harmony export */   getStyleVars: () => (/* binding */ getStyleVars)
/* harmony export */ });
/**
 * Comma Sense — customizable appearance.
 *
 * Keys of the `commaSenseStyles` attribute and the CSS custom property each one
 * sets on the table's <figure>. Mirrored in includes/render.php
 * (comma_sense_style_vars) for the frontend, and consumed by _appearance.scss.
 */
const STYLE_VARS = {
  headerBackground: '--comma-sense-header-bg',
  headerText: '--comma-sense-header-color',
  stripeBackground: '--comma-sense-stripe-bg',
  rowHoverBackground: '--comma-sense-row-hover-bg',
  cellPadding: '--comma-sense-cell-padding',
  paginationBackground: '--comma-sense-pagination-bg',
  paginationText: '--comma-sense-pagination-color',
  paginationActiveBackground: '--comma-sense-pagination-active-bg',
  paginationActiveText: '--comma-sense-pagination-active-color',
  paginationBorderColor: '--comma-sense-pagination-border-color',
  paginationRadius: '--comma-sense-pagination-radius'
};

/**
 * Convert the `commaSenseStyles` attribute into a React style object of CSS
 * custom properties. Unset values are left out so the stylesheet defaults apply.
 *
 * @param {Object} styles The commaSenseStyles attribute.
 * @return {Object} Style object, e.g. { '--comma-sense-header-bg': '#000' }.
 */
function getStyleVars(styles) {
  const vars = {};
  Object.entries(STYLE_VARS).forEach(([key, cssVar]) => {
    if (styles?.[key]) {
      vars[cssVar] = styles[key];
    }
  });
  return vars;
}

/***/ },

/***/ "./src/components/customizer-modal.js"
/*!********************************************!*\
  !*** ./src/components/customizer-modal.js ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CustomizerModal: () => (/* binding */ CustomizerModal)
/* harmony export */ });
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _appearance__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../appearance */ "./src/appearance.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/**
 * Comma Sense — table and pagination customizer modal.
 *
 * Controls on the left write to the `commaSenseStyles` attribute; the preview
 * on the right renders a sample of the linked CSV with the same CSS custom
 * properties the frontend uses, so what you see matches the published table.
 */






const PREVIEW_ROWS = 6;

/**
 * Replicates core's private ColorToolsPanel wrapper (as in Priority Plus
 * Navigation) for the contiguous bordered colour-group appearance.
 */
function ColorToolsPanel({
  label,
  resetAll,
  children
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.__experimentalToolsPanel, {
    label: label,
    resetAll: resetAll,
    hasInnerWrapper: true,
    className: "color-block-support-panel",
    __experimentalFirstVisibleItemClass: "first",
    __experimentalLastVisibleItemClass: "last",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
      className: "color-block-support-panel__inner-wrapper",
      children: children
    })
  });
}
function TablePreview({
  head,
  body,
  className,
  styleVars
}) {
  const rows = (body || []).slice(0, PREVIEW_ROWS);
  const isStriped = (className || "").includes("is-style-stripes");
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("figure", {
      className: `comma-sense${isStriped ? " is-style-stripes" : ""}`,
      style: styleVars,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("table", {
        children: [head?.length > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("thead", {
          children: head.map((row, r) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("tr", {
            children: row.cells.map((cell, c) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__.RichText.Content, {
              tagName: "th",
              value: cell.content
            }, c))
          }, r))
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("tbody", {
          children: rows.map((row, r) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("tr", {
            children: row.cells.map((cell, c) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__.RichText.Content, {
              tagName: "td",
              value: cell.content
            }, c))
          }, r))
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("nav", {
        className: "comma-sense-pagination",
        "aria-hidden": "true",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          className: "comma-sense-pagination__btn",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Previous", "comma-sense")
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          className: "comma-sense-pagination__pages",
          children: [1, 2, 3].map(page => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
            className: `comma-sense-pagination__page${page === 1 ? " comma-sense-pagination__page--active" : ""}`,
            children: page
          }, page))
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          className: "comma-sense-pagination__btn",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Next", "comma-sense")
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
      className: "comma-sense-customizer__preview-note",
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Preview shows the first rows of your CSV. Your theme’s table styles may add to this on the site.", "comma-sense")
    })]
  });
}
function CustomizerModal({
  attributes,
  setAttributes,
  onClose
}) {
  const {
    commaSenseStyles: styles = {},
    head,
    body,
    className
  } = attributes;
  const colorSettings = (0,_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__.__experimentalUseMultipleOriginColorsAndGradients)();
  const setStyle = (key, value) => {
    const next = {
      ...styles
    };
    if (value) {
      next[key] = value;
    } else {
      delete next[key];
    }
    setAttributes({
      commaSenseStyles: next
    });
  };
  const resetKeys = keys => {
    const next = {
      ...styles
    };
    keys.forEach(key => delete next[key]);
    setAttributes({
      commaSenseStyles: next
    });
  };
  const colorItem = (key, label) => ({
    label,
    colorValue: styles[key],
    onColorChange: color => setStyle(key, color),
    resetAllFilter: () => resetKeys([key]),
    enableAlpha: true,
    isShownByDefault: true
  });
  const colorDropdown = items => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__.__experimentalColorGradientSettingsDropdown, {
    __experimentalIsRenderedInSidebar: true,
    settings: items,
    ...colorSettings,
    gradients: [],
    disableCustomGradients: true
  });
  const tableColorKeys = ["headerBackground", "headerText", "stripeBackground", "rowHoverBackground"];
  const paginationColorKeys = ["paginationBackground", "paginationText", "paginationActiveBackground", "paginationActiveText", "paginationBorderColor"];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Modal, {
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Customize table", "comma-sense"),
    onRequestClose: onClose,
    className: "comma-sense-customizer",
    size: "fill",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "comma-sense-customizer__layout",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "comma-sense-customizer__controls",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(ColorToolsPanel, {
          label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Table colors", "comma-sense"),
          resetAll: () => resetKeys(tableColorKeys),
          children: colorDropdown([colorItem("headerBackground", (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Header background", "comma-sense")), colorItem("headerText", (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Header text", "comma-sense")), colorItem("stripeBackground", (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Stripe background", "comma-sense")), colorItem("rowHoverBackground", (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Row hover background", "comma-sense"))])
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.__experimentalToolsPanel, {
          label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Table spacing", "comma-sense"),
          resetAll: () => resetKeys(["cellPadding"]),
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.__experimentalToolsPanelItem, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Cell padding", "comma-sense"),
            hasValue: () => !!styles.cellPadding,
            onDeselect: () => resetKeys(["cellPadding"]),
            isShownByDefault: true,
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.__experimentalUnitControl, {
              label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Cell padding", "comma-sense"),
              value: styles.cellPadding || "",
              onChange: val => setStyle("cellPadding", val),
              units: [{
                value: "px",
                label: "px",
                default: 8
              }, {
                value: "em",
                label: "em",
                default: 0.5
              }, {
                value: "rem",
                label: "rem",
                default: 0.5
              }],
              min: 0,
              __next40pxDefaultSize: true
            })
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(ColorToolsPanel, {
          label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Pagination colors", "comma-sense"),
          resetAll: () => resetKeys(paginationColorKeys),
          children: colorDropdown([colorItem("paginationBackground", (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Button background", "comma-sense")), colorItem("paginationText", (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Button text", "comma-sense")), colorItem("paginationActiveBackground", (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Current page background", "comma-sense")), colorItem("paginationActiveText", (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Current page text", "comma-sense")), colorItem("paginationBorderColor", (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Button border", "comma-sense"))])
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.__experimentalToolsPanel, {
          label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Pagination style", "comma-sense"),
          resetAll: () => resetKeys(["paginationRadius"]),
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.__experimentalToolsPanelItem, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Button radius", "comma-sense"),
            hasValue: () => !!styles.paginationRadius,
            onDeselect: () => resetKeys(["paginationRadius"]),
            isShownByDefault: true,
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.__experimentalUnitControl, {
              label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Button radius", "comma-sense"),
              value: styles.paginationRadius || "",
              onChange: val => setStyle("paginationRadius", val),
              units: [{
                value: "px",
                label: "px",
                default: 3
              }, {
                value: "em",
                label: "em",
                default: 0.25
              }, {
                value: "%",
                label: "%",
                default: 50
              }],
              min: 0,
              __next40pxDefaultSize: true
            })
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "comma-sense-customizer__preview",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(TablePreview, {
          head: head,
          body: body,
          className: className,
          styleVars: (0,_appearance__WEBPACK_IMPORTED_MODULE_3__.getStyleVars)(styles)
        })
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "comma-sense-customizer__footer",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
        variant: "tertiary",
        isDestructive: true,
        onClick: () => setAttributes({
          commaSenseStyles: {}
        }),
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Reset to defaults", "comma-sense")
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
        variant: "primary",
        onClick: onClose,
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Done", "comma-sense")
      })]
    })]
  });
}

/***/ },

/***/ "./src/editor.js"
/*!***********************!*\
  !*** ./src/editor.js ***!
  \***********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/api-fetch */ "@wordpress/api-fetch");
/* harmony import */ var _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/compose */ "@wordpress/compose");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var papaparse__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! papaparse */ "./node_modules/.pnpm/papaparse@5.7.1/node_modules/papaparse/papaparse.min.js");
/* harmony import */ var papaparse__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(papaparse__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _appearance__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./appearance */ "./src/appearance.js");
/* harmony import */ var _components_customizer_modal__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./components/customizer-modal */ "./src/components/customizer-modal.js");
/* harmony import */ var _editor_scss__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./editor.scss */ "./src/editor.scss");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/**
 * Comma Sense — Editor-side BlockEdit filter.
 *
 * Adds the CSV Data Source inspector panel and header accessibility notice.
 */














/**
 * Mirrors the private @wordpress/block-editor utility of the same name.
 * Ensures ToolsPanel dropdown menus are positioned correctly in the sidebar.
 */

function useToolsPanelDropdownMenuProps() {
  const isMobileViewport = (0,_wordpress_compose__WEBPACK_IMPORTED_MODULE_1__.useViewportMatch)("medium", "<");
  return isMobileViewport ? {} : {
    popoverProps: {
      placement: "left-start",
      offset: 259
    }
  };
}

/**
 * Parse CSV text into core/table head and body attribute format.
 */
function parseCsvToTableAttributes(csvText, hasHeader = true) {
  const result = papaparse__WEBPACK_IMPORTED_MODULE_7___default().parse(csvText, {
    skipEmptyLines: true
  });
  if (!result.data || result.data.length === 0) {
    return null;
  }

  // The first row sets the column count whether or not it is the header.
  const firstRow = result.data[0];
  const bodyRows = hasHeader ? result.data.slice(1) : result.data;
  const head = hasHeader ? [{
    cells: firstRow.map(cell => ({
      content: cell.trim(),
      tag: "th"
    }))
  }] : [];
  const body = bodyRows.map(row => {
    // Pad or trim to match the first row's column count.
    const cells = firstRow.map((_, colIndex) => ({
      content: (row[colIndex] || "").trim(),
      tag: "td"
    }));
    return {
      cells
    };
  });
  return {
    head,
    body
  };
}

/**
 * Copy a table row, switching every cell to the given tag (th/td).
 */
function retagRow(row, tag) {
  return {
    cells: (row?.cells || []).map(cell => ({
      ...cell,
      tag
    }))
  };
}

/**
 * Fetch a CSV attachment from the REST API and parse it into table attributes.
 *
 * @param {number}  attachmentId Media Library attachment ID.
 * @param {boolean} hasHeader    Whether the first row is the header row.
 * @return {{ parsed: Object, fileName: string }}
 */
async function fetchCsvData(attachmentId, hasHeader = true) {
  const response = await _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `/wp/v2/media/${attachmentId}`
  });
  const csvResponse = await fetch(response.source_url);
  const csvText = await csvResponse.text();
  const parsed = parseCsvToTableAttributes(csvText, hasHeader);
  if (!parsed) {
    throw new Error((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Could not parse CSV file.", "comma-sense"));
  }
  return {
    parsed,
    fileName: response.title?.rendered || ""
  };
}

/**
 * Placeholder shown when no CSV is linked yet.
 *
 * Calls useBlockProps() so the editor can track this element for selection,
 * focus, and block spacing — the same role useBlockProps() plays inside
 * the core/table BlockEdit when the table is rendered.
 */
function CommaSensePlaceholder({
  onSelect,
  isLoading,
  error,
  onDismissError
}) {
  const blockProps = (0,_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__.useBlockProps)();
  if (isLoading) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("div", {
      ...blockProps,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.Placeholder, {
        icon: "editor-table",
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Comma Sense", "comma-sense"),
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.Spinner, {})
      })
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("div", {
    ...blockProps,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__.MediaPlaceholder, {
      icon: "editor-table",
      labels: {
        title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Comma Sense", "comma-sense"),
        instructions: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Upload a CSV file or select one from your media library.", "comma-sense")
      },
      onSelect: onSelect,
      allowedTypes: ["text/csv"],
      accept: "text/csv,.csv",
      notices: error ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.Notice, {
        status: "error",
        isDismissible: true,
        onDismiss: onDismissError,
        children: error
      }) : undefined
    })
  });
}

/**
 * CSV Data Source inspector panels.
 *
 * Renders two ToolsPanel sections: one for the linked CSV file, one for
 * pagination settings. Only shown once a CSV is linked.
 */
function CsvDataSourcePanel({
  attributes,
  setAttributes,
  clientId
}) {
  const {
    commaSenseCsvId,
    commaSenseFileName,
    commaSensePaginationEnabled,
    commaSenseRowsPerPage,
    commaSenseHasHeader,
    commaSenseStickyHeader,
    head
  } = attributes;
  const stickyActive = commaSenseStickyHeader !== false;
  const resetDisplay = () => {
    setAttributes({
      commaSenseStickyHeader: true
    });
  };
  const [isLoading, setIsLoading] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_5__.useState)(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_5__.useState)(false);
  const [error, setError] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_5__.useState)("");
  const hasHeader = Array.isArray(head) && head.length > 0;
  const hasCsv = commaSenseCsvId > 0;
  const paginationActive = commaSensePaginationEnabled !== false;
  const dropdownMenuProps = useToolsPanelDropdownMenuProps();
  const fetchAndParseCsv = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_5__.useCallback)(async (attachmentId, fileName) => {
    setIsLoading(true);
    setError("");
    try {
      const {
        parsed,
        fileName: fetchedName
      } = await fetchCsvData(attachmentId, commaSenseHasHeader !== false);
      setAttributes({
        commaSenseCsvId: attachmentId,
        commaSenseFileName: fileName || fetchedName,
        head: parsed.head,
        body: parsed.body
      });
    } catch (err) {
      setError(err.message || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Failed to load CSV file.", "comma-sense"));
    }
    setIsLoading(false);
  }, [setAttributes, commaSenseHasHeader]);
  const onSelectMedia = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_5__.useCallback)(media => {
    if (!media || !media.id) {
      return;
    }
    fetchAndParseCsv(media.id, media.filename || media.title);
  }, [fetchAndParseCsv]);

  // Detach from the CSV source: drop the variation flag so the block
  // becomes a plain core/table, keeping the already-parsed head/body data.
  // Clearing commaSenseVariation makes the HOC stop wrapping the block, and
  // clearing commaSenseCsvId makes the render_block filter stop intercepting,
  // so the full table renders statically from the saved markup.
  const onDetach = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_5__.useCallback)(() => {
    setAttributes({
      commaSenseVariation: false,
      commaSenseCsvId: 0,
      commaSenseFileName: "",
      commaSensePaginationEnabled: true,
      commaSenseRowsPerPage: 25,
      commaSenseHasHeader: true,
      commaSenseStickyHeader: true,
      commaSenseStyles: {}
    });
  }, [setAttributes]);
  const onRefresh = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_5__.useCallback)(() => {
    if (commaSenseCsvId) {
      fetchAndParseCsv(commaSenseCsvId, commaSenseFileName);
    }
  }, [commaSenseCsvId, commaSenseFileName, fetchAndParseCsv]);
  const resetCsv = () => {
    setAttributes({
      commaSenseCsvId: 0,
      commaSenseFileName: ""
    });
  };
  const resetPagination = () => {
    setAttributes({
      commaSensePaginationEnabled: true,
      commaSenseRowsPerPage: 25
    });
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__.InspectorControls, {
    children: [!hasHeader && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.Notice, {
      status: "warning",
      isDismissible: false,
      className: "comma-sense-header-notice",
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Table headers are recommended for accessibility. They help screen reader users understand the data in each column.", "comma-sense")
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.__experimentalToolsPanel, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("CSV Data Source", "comma-sense"),
      resetAll: resetCsv,
      panelId: `${clientId}-csv`,
      dropdownMenuProps: dropdownMenuProps,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.__experimentalToolsPanelItem, {
        panelId: `${clientId}-csv`,
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("CSV file", "comma-sense"),
        hasValue: () => hasCsv,
        onDeselect: resetCsv,
        isShownByDefault: true,
        children: [error && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.Notice, {
          status: "error",
          isDismissible: true,
          onDismiss: () => setError(""),
          className: "comma-sense-error-notice",
          children: error
        }), isLoading ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.Spinner, {}) : hasCsv ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
          className: "comma-sense-panel-controls",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.BaseControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Linked file", "comma-sense"),
            __nextHasNoMarginBottom: true,
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
              className: "comma-sense-filename",
              children: commaSenseFileName
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("div", {
            className: "comma-sense-file-actions",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
              variant: "secondary",
              size: "compact",
              onClick: onRefresh,
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Refresh", "comma-sense")
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__.MediaUploadCheck, {
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__.MediaUpload, {
                onSelect: onSelectMedia,
                allowedTypes: ["text/csv"],
                value: commaSenseCsvId,
                render: ({
                  open
                }) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
                  variant: "secondary",
                  size: "compact",
                  onClick: open,
                  children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Replace", "comma-sense")
                })
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
              variant: "secondary",
              size: "compact",
              isDestructive: true,
              onClick: onDetach,
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Detach", "comma-sense")
            })]
          })]
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__.MediaUploadCheck, {
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__.MediaUpload, {
            onSelect: onSelectMedia,
            allowedTypes: ["text/csv"],
            render: ({
              open
            }) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
              variant: "secondary",
              onClick: open,
              __next40pxDefaultSize: true,
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Select CSV file", "comma-sense")
            })
          })
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.__experimentalToolsPanel, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Pagination", "comma-sense"),
      resetAll: resetPagination,
      panelId: `${clientId}-pagination`,
      dropdownMenuProps: dropdownMenuProps,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.__experimentalToolsPanelItem, {
        panelId: `${clientId}-pagination`,
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Enable pagination", "comma-sense"),
        hasValue: () => !paginationActive,
        onDeselect: () => setAttributes({
          commaSensePaginationEnabled: true
        }),
        isShownByDefault: true,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.ToggleControl, {
          label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Enable pagination", "comma-sense"),
          checked: paginationActive,
          onChange: val => setAttributes({
            commaSensePaginationEnabled: val
          }),
          __nextHasNoMarginBottom: true
        })
      }), paginationActive && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.__experimentalToolsPanelItem, {
        panelId: `${clientId}-pagination`,
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Rows per page", "comma-sense"),
        hasValue: () => commaSenseRowsPerPage !== 25,
        onDeselect: () => setAttributes({
          commaSenseRowsPerPage: 25
        }),
        isShownByDefault: true,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.RangeControl, {
          label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Rows per page", "comma-sense"),
          value: commaSenseRowsPerPage,
          min: 5,
          max: 100,
          step: 1,
          onChange: val => setAttributes({
            commaSenseRowsPerPage: val ?? 25
          }),
          __nextHasNoMarginBottom: true,
          __next40pxDefaultSize: true
        })
      })]
    }), hasHeader && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.__experimentalToolsPanel, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Sticky header", "comma-sense"),
      resetAll: resetDisplay,
      panelId: `${clientId}-display`,
      dropdownMenuProps: dropdownMenuProps,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.__experimentalToolsPanelItem, {
        panelId: `${clientId}-display`,
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Sticky header", "comma-sense"),
        hasValue: () => !stickyActive,
        onDeselect: () => setAttributes({
          commaSenseStickyHeader: true
        }),
        isShownByDefault: true,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.ToggleControl, {
          label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Sticky header", "comma-sense"),
          help: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Keeps the header row visible while scrolling through the table.", "comma-sense"),
          checked: stickyActive,
          onChange: val => setAttributes({
            commaSenseStickyHeader: val
          }),
          __nextHasNoMarginBottom: true
        })
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.__experimentalToolsPanel, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Appearance", "comma-sense"),
      resetAll: () => setAttributes({
        commaSenseStyles: {}
      }),
      panelId: `${clientId}-appearance`,
      dropdownMenuProps: dropdownMenuProps,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.__experimentalToolsPanelItem, {
        panelId: `${clientId}-appearance`,
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Table & pagination styles", "comma-sense"),
        hasValue: () => Object.keys(attributes.commaSenseStyles || {}).length > 0,
        onDeselect: () => setAttributes({
          commaSenseStyles: {}
        }),
        isShownByDefault: true,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
          variant: "primary",
          onClick: () => setIsCustomizerOpen(true),
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Customize table", "comma-sense")
        })
      })
    }), isCustomizerOpen && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_components_customizer_modal__WEBPACK_IMPORTED_MODULE_9__.CustomizerModal, {
      attributes: attributes,
      setAttributes: setAttributes,
      onClose: () => setIsCustomizerOpen(false)
    })]
  });
}

/**
 * Static, non-interactive pagination preview shown below the table while a CSV
 * is attached and pagination is active. It does not drive anything — it just
 * represents the frontend pagination so the editor conveys that only the first
 * page of rows is being shown. Rendered with spans (not buttons) and hidden
 * from assistive tech; the real, working pagination is generated on the
 * frontend by includes/render.php.
 *
 * Prop: `totalPages` — number of pages the frontend will produce.
 */
function PaginationPlaceholder({
  totalPages,
  style
}) {
  // Keep the strip compact for large tables: 1 2 3 … N.
  const pages = totalPages <= 7 ? Array.from({
    length: totalPages
  }, (_, i) => i + 1) : [1, 2, 3, "…", totalPages];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)("nav", {
    className: "comma-sense-pagination comma-sense-pagination--editor",
    style: style,
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
      className: "comma-sense-pagination__btn comma-sense-pagination__prev",
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Previous", "comma-sense")
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
      className: "comma-sense-pagination__pages",
      children: pages.map((page, i) => page === "…" ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
        className: "comma-sense-pagination__ellipsis",
        children: "…"
      }, `gap-${i}`) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
        className: `comma-sense-pagination__page${page === 1 ? " comma-sense-pagination__page--active" : ""}`,
        children: page
      }, page))
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("span", {
      className: "comma-sense-pagination__btn comma-sense-pagination__next",
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Next", "comma-sense")
    })]
  });
}

/**
 * Inner component for the Comma Sense block edit view.
 *
 * Two mutually exclusive states:
 * - No CSV linked → CommaSensePlaceholder (which owns useBlockProps()).
 * - CSV linked    → core/table's real BlockEdit, so every core control
 *                   (alignment, color, border, typography, spacing, toolbar)
 *                   stays available, alongside our CSV/pagination inspector.
 *
 * While a CSV is linked the table is read-only in two layers:
 * 1. The setAttributes handed to BlockEdit drops any head/body change, so the
 *    CSV data can't be edited or corrupted (covers cell edits, paste, and the
 *    insert/delete row/column toolbar). All other attributes pass through, so
 *    the style/support controls keep working.
 * 2. A `comma-sense-readonly` class (added via editor.BlockListBlock) makes the
 *    cells pointer-transparent, so clicking selects the block instead of
 *    placing an editing caret.
 *
 * To edit by hand, Detach first — that clears commaSenseVariation and the block
 * becomes an unmodified, fully editable core/table.
 */
function CommaTableEdit({
  BlockEdit,
  ...props
}) {
  const {
    commaSenseCsvId
  } = props.attributes;
  const [isPlaceholderLoading, setIsPlaceholderLoading] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_5__.useState)(false);
  const [placeholderError, setPlaceholderError] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_5__.useState)("");
  const onPlaceholderSelect = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_5__.useCallback)(async media => {
    if (!media?.id) {
      return;
    }
    setIsPlaceholderLoading(true);
    setPlaceholderError("");
    try {
      const {
        parsed,
        fileName: fetchedName
      } = await fetchCsvData(media.id);
      props.setAttributes({
        commaSenseCsvId: media.id,
        commaSenseFileName: media.filename || media.title || fetchedName,
        head: parsed.head,
        body: parsed.body
      });
    } catch (err) {
      setPlaceholderError(err.message || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Failed to load CSV file.", "comma-sense"));
    }
    setIsPlaceholderLoading(false);
  }, [props.setAttributes]);

  // Read-only guard: block head/body changes from core/table's edit while a
  // CSV is linked (cell typing, paste, insert/delete row/column), but let every
  // other attribute through so the style/support controls still work.
  //
  // A `head` change is the Header section toggle. Core's own values are
  // ignored (toggling on would add empty cells); instead the CSV's first row
  // moves between head and body. Reads the full, unsliced props.attributes.
  const readOnlySetAttributes = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_5__.useCallback)(next => {
    if (!next || !("head" in next || "body" in next)) {
      props.setAttributes(next);
      return;
    }
    const rest = {
      ...next
    };
    delete rest.head;
    delete rest.body;
    if ("head" in next) {
      const {
        head = [],
        body = []
      } = props.attributes;
      const turningOn = Array.isArray(next.head) && next.head.length > 0;
      if (turningOn && head.length === 0 && body.length > 0) {
        Object.assign(rest, {
          commaSenseHasHeader: true,
          head: [retagRow(body[0], "th")],
          body: body.slice(1)
        });
      } else if (!turningOn && head.length > 0) {
        Object.assign(rest, {
          commaSenseHasHeader: false,
          head: [],
          body: [retagRow(head[0], "td"), ...body]
        });
      }
    }
    if (Object.keys(rest).length > 0) {
      props.setAttributes(rest);
    }
  }, [props.setAttributes, props.attributes]);

  // --- Placeholder: shown until a CSV is linked ---
  // CommaSensePlaceholder calls useBlockProps() so the editor can track
  // this element for selection and apply block spacing.
  if (!commaSenseCsvId) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(CommaSensePlaceholder, {
      onSelect: onPlaceholderSelect,
      isLoading: isPlaceholderLoading,
      error: placeholderError,
      onDismissError: () => setPlaceholderError("")
    });
  }

  // --- CSV linked: core's real (read-only) table edit + our inspector ---
  const {
    commaSensePaginationEnabled,
    commaSenseRowsPerPage,
    body
  } = props.attributes;
  const maxRows = 100;
  const totalRows = Array.isArray(body) ? body.length : 0;
  const isPaginationActive = commaSensePaginationEnabled !== false;
  // Mirror the frontend: force pagination on when rows exceed the hard cap.
  const forcePagination = !isPaginationActive && totalRows > maxRows;
  const effectiveRowsPerPage = forcePagination ? maxRows : Math.min(commaSenseRowsPerPage || 25, maxRows);
  const showPagination = (isPaginationActive || forcePagination) && totalRows > effectiveRowsPerPage;
  const totalPages = Math.max(1, Math.ceil(totalRows / effectiveRowsPerPage));

  // Slice the body for DISPLAY only, so the editor shows just the first page —
  // matching the rows-per-page the frontend will show. This is safe even
  // though the original data-loss bug was caused by a sliced body: the
  // read-only guard drops every head/body write, so the slice can never be
  // written back. The full body stays in the saved attributes untouched.
  let editProps = props;
  if (Array.isArray(body)) {
    let displayBody = body;
    if (showPagination) {
      displayBody = body.slice(0, effectiveRowsPerPage);
    } else if (body.length > maxRows) {
      displayBody = body.slice(0, maxRows);
    }
    if (displayBody !== body) {
      editProps = {
        ...props,
        attributes: {
          ...props.attributes,
          body: displayBody
        }
      };
    }
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(BlockEdit, {
      ...editProps,
      setAttributes: readOnlySetAttributes
    }), showPagination && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(PaginationPlaceholder, {
      totalPages: totalPages,
      style: (0,_appearance__WEBPACK_IMPORTED_MODULE_8__.getStyleVars)(props.attributes.commaSenseStyles)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(CsvDataSourcePanel, {
      attributes: props.attributes,
      setAttributes: props.setAttributes,
      clientId: props.clientId
    })]
  });
}

/**
 * Wrap the core/table BlockEdit component to add Comma Sense behaviour.
 */
const withCsvInspectorControls = (0,_wordpress_compose__WEBPACK_IMPORTED_MODULE_1__.createHigherOrderComponent)(BlockEdit => {
  return props => {
    if (props.name !== "core/table" || !props.attributes.commaSenseVariation) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(BlockEdit, {
        ...props
      });
    }

    // Attached variation: wrap core's real BlockEdit so it stays
    // read-only while keeping every core control. Detaching clears
    // commaSenseVariation, so the block falls through to the branch
    // above and renders as an unmodified, fully editable core/table.
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(CommaTableEdit, {
      BlockEdit: BlockEdit,
      ...props
    });
  };
}, "withCsvInspectorControls");
(0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_2__.addFilter)("editor.BlockEdit", "comma-sense/csv-inspector-controls", withCsvInspectorControls);

/**
 * Add a `comma-sense-readonly` class to the block wrapper while a CSV is linked.
 * The class makes the table cells pointer-transparent (see editor.scss) so
 * clicks select the block instead of placing an editing caret — the visual half
 * of the read-only behaviour. The data half is the setAttributes guard in
 * CommaTableEdit.
 */
const withReadOnlyClass = (0,_wordpress_compose__WEBPACK_IMPORTED_MODULE_1__.createHigherOrderComponent)(BlockListBlock => {
  return props => {
    const isAttached = props.name === "core/table" && props.attributes?.commaSenseVariation && props.attributes?.commaSenseCsvId > 0;
    if (!isAttached) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(BlockListBlock, {
        ...props
      });
    }
    const {
      head,
      commaSenseStickyHeader,
      commaSenseStyles
    } = props.attributes;
    const isSticky = commaSenseStickyHeader !== false && Array.isArray(head) && head.length > 0;
    const className = [props.className, "comma-sense", "comma-sense-readonly", isSticky && "has-sticky-header"].filter(Boolean).join(" ");

    // Customized styles as CSS custom properties on the figure (see
    // _appearance.scss), so the canvas matches the frontend.
    const wrapperProps = {
      ...props.wrapperProps,
      style: {
        ...props.wrapperProps?.style,
        ...(0,_appearance__WEBPACK_IMPORTED_MODULE_8__.getStyleVars)(commaSenseStyles)
      }
    };
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(BlockListBlock, {
      ...props,
      className: className,
      wrapperProps: wrapperProps
    });
  };
}, "withReadOnlyClass");
(0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_2__.addFilter)("editor.BlockListBlock", "comma-sense/readonly-class", withReadOnlyClass);

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _editor__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./editor */ "./src/editor.js");
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./style.scss */ "./src/style.scss");
/**
 * Comma Sense — Block variation registration and attribute extension.
 */







/**
 * Extend core/table attributes with Comma Sense custom attributes.
 */
(0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__.addFilter)('blocks.registerBlockType', 'comma-sense/extend-attributes', (settings, name) => {
  if (name !== 'core/table') {
    return settings;
  }
  return {
    ...settings,
    attributes: {
      ...settings.attributes,
      commaSenseCsvId: {
        type: 'number',
        default: 0
      },
      commaSenseFileName: {
        type: 'string',
        default: ''
      },
      commaSensePaginationEnabled: {
        type: 'boolean',
        default: true
      },
      commaSenseRowsPerPage: {
        type: 'number',
        default: 25
      },
      commaSenseHasHeader: {
        type: 'boolean',
        default: true
      },
      commaSenseStickyHeader: {
        type: 'boolean',
        default: true
      },
      commaSenseStyles: {
        type: 'object',
        default: {}
      },
      commaSenseVariation: {
        type: 'boolean',
        default: false
      }
    }
  };
});

/**
 * Register the Comma Sense block variation.
 */
(0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__.registerBlockVariation)('core/table', {
  name: 'comma-sense',
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Comma Sense', 'comma-sense'),
  description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('A table synced from a CSV data source.', 'comma-sense'),
  icon: 'editor-table',
  // Inserter only: do not offer a block transform. Converting an existing,
  // populated core/table into the variation would set commaSenseVariation
  // with no CSV linked, replacing the table with our upload placeholder.
  scope: ['inserter'],
  keywords: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('csv', 'comma-sense'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('data', 'comma-sense'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('table', 'comma-sense'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('spreadsheet', 'comma-sense')],
  attributes: {
    commaSenseVariation: true,
    commaSenseCsvId: 0
  },
  isActive: blockAttributes => {
    return blockAttributes.commaSenseVariation === true;
  }
});

/***/ },

/***/ "./src/editor.scss"
/*!*************************!*\
  !*** ./src/editor.scss ***!
  \*************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "./src/style.scss"
/*!************************!*\
  !*** ./src/style.scss ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "./node_modules/.pnpm/papaparse@5.7.1/node_modules/papaparse/papaparse.min.js"
/*!************************************************************************************!*\
  !*** ./node_modules/.pnpm/papaparse@5.7.1/node_modules/papaparse/papaparse.min.js ***!
  \************************************************************************************/
(module, exports) {

var __WEBPACK_AMD_DEFINE_FACTORY__, __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;/* @license
Papa Parse
v5.7.1
https://github.com/mholt/PapaParse
License: MIT
*/
((e,t)=>{ true?!(__WEBPACK_AMD_DEFINE_ARRAY__ = [], __WEBPACK_AMD_DEFINE_FACTORY__ = (t),
		__WEBPACK_AMD_DEFINE_RESULT__ = (typeof __WEBPACK_AMD_DEFINE_FACTORY__ === 'function' ?
		(__WEBPACK_AMD_DEFINE_FACTORY__.apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__)) : __WEBPACK_AMD_DEFINE_FACTORY__),
		__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__)):0})(this,function r(){var n="undefined"!=typeof self?self:"undefined"!=typeof window?window:void 0!==n?n:{};var s=!n.document&&!!n.postMessage,a=n.IS_PAPA_WORKER||!1,o={},h=0,w={};function q(e){return 65279===e.charCodeAt(0)?e.slice(1):e}function u(e){this._handle=null,this._finished=!1,this._completed=!1,this._halted=!1,this._input=null,this._baseIndex=0,this._partialLine="",this._rowCount=0,this._start=0,this._nextChunk=null,this.isFirstChunk=!0,this._completeResults={data:[],errors:[],meta:{}},function(e){var t=E(e);t.chunkSize=parseInt(t.chunkSize),e.step||e.chunk||(t.chunkSize=null);this._handle=new i(t),(this._handle.streamer=this)._config=t}.call(this,e),this.parseChunk=function(t,e){var i=parseInt(this._config.skipFirstNLines)||0;if(this.isFirstChunk&&0<i){let e=this._config.newline;e||(r=this._config.quoteChar||'"',e=this._handle.guessLineEndings(t,r)),t=[...t.split(e).slice(i)].join(e)}this.isFirstChunk&&U(this._config.beforeFirstChunk)&&void 0!==(r=this._config.beforeFirstChunk(t))&&(t=r),this.isFirstChunk=!1,this._halted=!1;var i=this._partialLine+t,r=(this._partialLine="",this._handle.parse(i,this._baseIndex,!this._finished));if(!this._handle.paused()&&!this._handle.aborted()){t=r.meta.cursor,i=(this._finished||(this._partialLine=i.substring(t-this._baseIndex),this._baseIndex=t),r&&r.data&&(this._rowCount+=r.data.length),this._finished||this._config.preview&&this._rowCount>=this._config.preview);if(a)n.postMessage({results:r,workerId:w.WORKER_ID,finished:i});else if(U(this._config.chunk)&&!e){if(this._config.chunk(r,this._handle),this._handle.paused()||this._handle.aborted())return void(this._halted=!0);this._completeResults=r=void 0}return this._config.step||this._config.chunk||(this._completeResults.data=this._completeResults.data.concat(r.data),this._completeResults.errors=this._completeResults.errors.concat(r.errors),this._completeResults.meta=r.meta),this._completed||!i||!U(this._config.complete)||r&&r.meta.aborted||(this._config.complete(this._completeResults,this._input),this._completed=!0),i||r&&r.meta.paused||this._nextChunk(),r}this._halted=!0},this._sendError=function(e){U(this._config.error)?this._config.error(e):a&&this._config.error&&n.postMessage({workerId:w.WORKER_ID,error:e,finished:!1})}}function d(e){var r;(e=e||{}).chunkSize||(e.chunkSize=w.RemoteChunkSize),u.call(this,e),this._nextChunk=s?function(){this._readChunk(),this._chunkLoaded()}:function(){this._readChunk()},this.stream=function(e){this._input=e,this._nextChunk()},this._readChunk=function(){if(this._finished)this._chunkLoaded();else{if(r=new XMLHttpRequest,this._config.withCredentials&&(r.withCredentials=this._config.withCredentials),s||(r.onload=m(this._chunkLoaded,this),r.onerror=m(this._chunkError,this)),r.ontimeout=m(this._chunkTimeout,this),r.open(this._config.downloadRequestBody?"POST":"GET",this._input,!s),this._config.downloadTimeout&&!s&&(r.timeout=this._config.downloadTimeout),this._config.downloadRequestHeaders){var e,t=this._config.downloadRequestHeaders;for(e in t)r.setRequestHeader(e,t[e])}var i;this._config.chunkSize&&(i=this._start+this._config.chunkSize-1,r.setRequestHeader("Range","bytes="+this._start+"-"+i));try{r.send(this._config.downloadRequestBody)}catch(e){this._chunkError(e.message)}s&&0===r.status&&this._chunkError()}},this._chunkLoaded=function(){4===r.readyState&&(r.status<200||400<=r.status?this._chunkError():(this._start+=this._config.chunkSize||r.responseText.length,this._finished=!this._config.chunkSize||this._start>=(e=>null!==(e=e.getResponseHeader("Content-Range"))?parseInt(e.substring(e.lastIndexOf("/")+1)):-1)(r),this.parseChunk(r.responseText)))},this._chunkError=function(e){e=r.statusText||e;this._sendError(new Error(e))},this._chunkTimeout=function(){this._chunkError("Request timed out after "+this._config.downloadTimeout+"ms")}}function l(e){(e=e||{}).chunkSize||(e.chunkSize=w.LocalChunkSize),u.call(this,e);var i,r,n="undefined"!=typeof FileReader;this.stream=function(e){this._input=e,r=e.slice||e.webkitSlice||e.mozSlice,n?((i=new FileReader).onload=m(this._chunkLoaded,this),i.onerror=m(this._chunkError,this)):i=new FileReaderSync,this._nextChunk()},this._nextChunk=function(){this._finished||this._config.preview&&!(this._rowCount<this._config.preview)||this._readChunk()},this._readChunk=function(){var e=this._input,t=(this._config.chunkSize&&(t=Math.min(this._start+this._config.chunkSize,this._input.size),e=r.call(e,this._start,t)),i.readAsText(e,this._config.encoding));n||this._chunkLoaded({target:{result:t}})},this._chunkLoaded=function(e){this._start+=this._config.chunkSize,this._finished=!this._config.chunkSize||this._start>=this._input.size,this.parseChunk(e.target.result)},this._chunkError=function(){this._sendError(i.error)}}function f(e){var i;u.call(this,e=e||{}),this.stream=function(e){return i=e,this._nextChunk()},this._nextChunk=function(){var e,t;if(!this._finished)return e=this._config.chunkSize,i=e?(t=i.substring(0,e),i.substring(e)):(t=i,""),this._finished=!i,this.parseChunk(t)}}function c(e){u.call(this,e=e||{});var t=[],i=!0,r=!1;this.pause=function(){u.prototype.pause.apply(this,arguments),this._input.pause()},this.resume=function(){u.prototype.resume.apply(this,arguments),this._input.resume()},this.stream=function(e){this._input=e,this._input.on("data",this._streamData),this._input.on("end",this._streamEnd),this._input.on("error",this._streamError)},this._checkIsFinished=function(){r&&1===t.length&&(this._finished=!0)},this._nextChunk=function(){this._checkIsFinished(),t.length?this.parseChunk(t.shift()):i=!0},this._streamData=m(function(e){try{t.push("string"==typeof e?e:e.toString(this._config.encoding)),i&&(i=!1,this._checkIsFinished(),this.parseChunk(t.shift()))}catch(e){this._streamError(e)}},this),this._streamError=m(function(e){this._streamCleanUp(),this._sendError(e)},this),this._streamEnd=m(function(){this._streamCleanUp(),r=!0,this._streamData("")},this),this._streamCleanUp=m(function(){this._input.removeListener("data",this._streamData),this._input.removeListener("end",this._streamEnd),this._input.removeListener("error",this._streamError)},this)}function i(m){var n,s,a,t,o=Math.pow(2,53),h=-o,u=/^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,d=/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,i=this,r=0,l=0,f=!1,e=!1,c=[],p={data:[],errors:[],meta:{}};function y(e){return"greedy"===m.skipEmptyLines?""===e.join("").trim():1===e.length&&0===e[0].length}function _(){if(p&&a&&(k("Delimiter","UndetectableDelimiter","Unable to auto-detect delimiting character; defaulted to '"+w.DefaultDelimiter+"'"),a=!1),m.skipEmptyLines&&(p.data=p.data.filter(function(e){return!y(e)})),g()){if(p)if(Array.isArray(p.data[0])){for(var e=0;g()&&e<p.data.length;e++)p.data[e].forEach(t);p.data.splice(0,1)}else p.data.forEach(t);function t(e){c.push(e)}}function i(e,t){for(var i=m.header?{}:[],r=0;r<e.length;r++){var n=r,s=e[r],s=((e,t)=>(e=>(m.dynamicTypingFunction&&void 0===m.dynamicTyping[e]&&(m.dynamicTyping[e]=m.dynamicTypingFunction(e)),!0===(m.dynamicTyping[e]||m.dynamicTyping)))(e)?"true"===t||"TRUE"===t||"false"!==t&&"FALSE"!==t&&((e=>{if(u.test(e)){e=parseFloat(e);if(h<e&&e<o)return 1}})(t)?parseFloat(t):d.test(t)?new Date(t):""===t?null:t):t)(n=m.header?r>=c.length?"__parsed_extra":c[r]:n,s=m.transform?m.transform(s,n):s);"__parsed_extra"===n?(i[n]=i[n]||[],i[n].push(s)):i[n]=s}return m.header&&(r>c.length?k("FieldMismatch","TooManyFields","Too many fields: expected "+c.length+" fields but parsed "+r,l+t):r<c.length&&k("FieldMismatch","TooFewFields","Too few fields: expected "+c.length+" fields but parsed "+r,l+t)),i}var r;p&&(m.header||m.dynamicTyping||m.transform)&&(r=1,!p.data.length||Array.isArray(p.data[0])?(p.data=p.data.map(i),r=p.data.length):p.data=i(p.data,0),m.header&&p.meta&&(p.meta.fields=c),l+=r)}function g(){return m.header&&0===c.length}function k(e,t,i,r){e={type:e,code:t,message:i};void 0!==r&&(e.row=r),p.errors.push(e)}U(m.step)&&(t=m.step,m.step=function(e){p=e,g()?_():(_(),0!==p.data.length&&(r+=e.data.length,m.preview&&r>m.preview?s.abort():(p.data=p.data[0],t(p,i))))}),this.parse=function(e,t,i){var r=m.quoteChar||'"',r=(m.newline||(m.newline=this.guessLineEndings(e,r)),a=!1,m.delimiter?U(m.delimiter)&&(m.delimiter=m.delimiter(e),p.meta.delimiter=m.delimiter):((r=((e,t,i,r,n)=>{var s,a,o,h;n=n||[",","\t","|",";",w.RECORD_SEP,w.UNIT_SEP];for(var u=0;u<n.length;u++){for(var d,l=n[u],f=0,c=0,p=0,_=(o=void 0,new b({comments:r,delimiter:l,newline:t,preview:10}).parse(e)),g=0;g<_.data.length;g++)i&&y(_.data[g])?p++:(d=_.data[g].length,c+=d,void 0===o?o=d:0<d&&(f+=Math.abs(d-o),o=d));0<_.data.length&&(c/=_.data.length-p),1.99<c&&(void 0===a||f<a||f===a&&h<c)&&(a=f,s=l,h=c)}return{successful:!!(m.delimiter=s),bestDelimiter:s}})(e,m.newline,m.skipEmptyLines,m.comments,m.delimitersToGuess)).successful?m.delimiter=r.bestDelimiter:(a=!0,m.delimiter=w.DefaultDelimiter),p.meta.delimiter=m.delimiter),E(m));return r.header=g(),m.preview&&m.header&&r.preview++,n=e,s=new b(r),p=s.parse(n,t,i),_(),f?{meta:{paused:!0}}:p||{meta:{paused:!1}}},this.paused=function(){return f},this.pause=function(){f=!0,s.abort(),n=U(m.chunk)?"":n.substring(s.getCharIndex())},this.resume=function(){i.streamer._halted?(f=!1,i.streamer.parseChunk(n,!0)):setTimeout(i.resume,3)},this.aborted=function(){return e},this.abort=function(){e=!0,s.abort(),p.meta.aborted=!0,U(m.complete)&&m.complete(p),n=""},this.guessLineEndings=function(e,t){e=e.substring(0,1048576);var t=new RegExp(P(t)+"([^]*?)"+P(t),"gm"),i=(e=e.replace(t,"")).split("\r"),t=e.split("\n"),e=1<t.length&&t[0].length<i[0].length;if(1===i.length||e)return"\n";for(var r=0,n=0;n<i.length;n++)"\n"===i[n][0]&&r++;return r>=i.length/2?"\r\n":"\r"}}function P(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function b(C){var S=(C=C||{}).delimiter,O=C.newline,x=C.comments,T=C.step,I=C.preview,A=C.fastMode,D=null,L=!1,F=null==C.quoteChar?'"':C.quoteChar,z=F;if(void 0!==C.escapeChar&&(z=C.escapeChar),("string"!=typeof S||-1<w.BAD_DELIMITERS.indexOf(S))&&(S=","),x===S)throw new Error("Comment character same as delimiter");!0===x?x="#":("string"!=typeof x||-1<w.BAD_DELIMITERS.indexOf(x))&&(x=!1),"\n"!==O&&"\r"!==O&&"\r\n"!==O&&(O="\n");var M=0,j=!1;this.parse=function(i,t,r){if("string"!=typeof i)throw new Error("Input must be a string");var n=i.length,e=S.length,s=O.length,a=x.length,o=U(T),h=[],u=[],d=[],l=M=0;if(!i)return v();if(A||!1!==A&&-1===i.indexOf(F)){for(var f=i.split(O),c=0;c<f.length;c++){if(d=f[c],M+=d.length,c!==f.length-1)M+=O.length;else if(r)return v();if(!x||d.substring(0,a)!==x){if(o){if(h=[],k(d.split(S)),R(),j)return v()}else k(d.split(S));if(I&&I<=c)return h=h.slice(0,I),v(!0)}}return v()}for(var p=i.indexOf(S,M),_=i.indexOf(O,M),g=new RegExp(P(z)+P(F),"g"),m=i.indexOf(F,M);;)if(i[M]===F)for(m=M,M++;;){if(-1===(m=i.indexOf(F,m+1)))return r||u.push({type:"Quotes",code:"MissingQuotes",message:"Quoted field unterminated",row:h.length,index:M}),b();if(m===n-1)return b(i.substring(M,m).replace(g,F));if(F===z&&i[m+1]===z)m++;else if(F===z||0===m||i[m-1]!==z){-1!==p&&p<m+1&&(p=i.indexOf(S,m+1));var y=w(-1===(_=-1!==_&&_<m+1?i.indexOf(O,m+1):_)?p:Math.min(p,_));if(i.substr(m+1+y,e)===S){d.push(i.substring(M,m).replace(g,F)),i[M=m+1+y+e]!==F&&(m=i.indexOf(F,M)),-1!==p&&p<M&&(p=i.indexOf(S,M)),-1!==_&&_<M&&(_=i.indexOf(O,M));break}y=w(_);if(i.substring(m+1+y,m+1+y+s)===O){if(d.push(i.substring(M,m).replace(g,F)),E(m+1+y+s),-1!==p&&p<M&&(p=i.indexOf(S,M)),m=i.indexOf(F,M),o&&(R(),j))return v();if(I&&h.length>=I)return v(!0);break}u.push({type:"Quotes",code:"InvalidQuotes",message:"Trailing quote on quoted field is malformed",row:h.length,index:M}),m++}}else if(x&&0===d.length&&i.substring(M,M+a)===x){if(-1===_)return v();M=_+s,_=i.indexOf(O,M),-1!==p&&p<M&&(p=i.indexOf(S,M))}else if(-1!==p&&(p<_||-1===_))d.push(i.substring(M,p)),M=p+e,p=i.indexOf(S,M);else{if(-1===_)break;if(d.push(i.substring(M,_)),E(_+s),o&&(R(),j))return v();if(I&&h.length>=I)return v(!0)}return b();function k(e){h.push(e),l=M}function w(e){var t=0;return t=-1!==e&&(e=i.substring(m+1,e))&&""===e.trim()?e.length:t}function b(e){return r||(void 0===e&&(e=i.substring(M)),d.push(e),M=n,k(d),o&&R()),v()}function E(e){M=e,k(d),d=[],_=i.indexOf(O,M)}function v(e){if(C.header&&!t&&h.length&&!L){var s=h[0],a=Object.create(null),o=new Set(s);let n=!1;for(let r=0;r<s.length;r++){let i=q(s[r]);if(a[i=U(C.transformHeader)?C.transformHeader(i,r):i]){let e,t=a[i];for(;e=i+"_"+t,t++,o.has(e););o.add(e),s[r]=e,a[i]++,n=!0,(D=null===D?{}:D)[e]=i}else a[i]=1,s[r]=i;o.add(i)}n&&console.warn("Duplicate headers found and renamed."),L=!0}return{data:h,errors:u,meta:{delimiter:S,linebreak:O,aborted:j,truncated:!!e,cursor:l+(t||0),renamedHeaders:D}}}function R(){T(v()),h=[],u=[]}},this.abort=function(){j=!0},this.getCharIndex=function(){return M}}function p(e){var t=e.data,i=o[t.workerId],r=!1;if(t.error)i.userError(t.error,t.file);else if(t.results&&t.results.data){var n={abort:function(){r=!0,_(t.workerId,{data:[],errors:[],meta:{aborted:!0}})},pause:g,resume:g};if(U(i.userStep)){for(var s=0;s<t.results.data.length&&(i.userStep({data:t.results.data[s],errors:t.results.errors,meta:t.results.meta},n),!r);s++);delete t.results}else U(i.userChunk)&&(i.userChunk(t.results,n,t.file),delete t.results)}t.finished&&!r&&_(t.workerId,t.results)}function _(e,t){var i=o[e];U(i.userComplete)&&i.userComplete(t),i.terminate(),delete o[e]}function g(){throw new Error("Not implemented.")}function E(e){if("object"!=typeof e||null===e)return e;var t,i=Array.isArray(e)?[]:{};for(t in e)i[t]=E(e[t]);return i}function m(e,t){return function(){e.apply(t,arguments)}}function U(e){return"function"==typeof e}return w.parse=function(e,t){var i=(t=t||{}).dynamicTyping||!1;U(i)&&(t.dynamicTypingFunction=i,i={});if(t.dynamicTyping=i,t.transform=!!U(t.transform)&&t.transform,void 0!==t.downloadTimeout){var i=parseInt(t.downloadTimeout);if(isNaN(i))throw new Error("Config downloadTimeout value ("+t.downloadTimeout+") not parsable by parseInt(val).");t.downloadTimeout=i}if(!t.worker||!w.WORKERS_SUPPORTED)return i=null,w.NODE_STREAM_INPUT,"string"==typeof e?(e=q(e),i=new(t.download?d:f)(t)):!0===e.readable&&U(e.read)&&U(e.on)?i=new c(t):(n.File&&e instanceof File||e instanceof Object)&&(i=new l(t)),i.stream(e);(i=(()=>{var e;return!!w.WORKERS_SUPPORTED&&(e=(()=>{var e=n.URL||n.webkitURL||null,t=r.toString();return w.BLOB_URL||(w.BLOB_URL=e.createObjectURL(new Blob(["var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ","(",t,")();"],{type:"text/javascript"})))})(),(e=new n.Worker(e)).onmessage=p,e.id=h++,o[e.id]=e)})()).userStep=t.step,i.userChunk=t.chunk,i.userComplete=t.complete,i.userError=t.error,t.step=U(t.step),t.chunk=U(t.chunk),t.complete=U(t.complete),t.error=U(t.error),delete t.worker,i.postMessage({input:e,config:t,workerId:i.id})},w.unparse=function(e,t){var s=!1,g=!0,m=",",y="\r\n",a='"',o=a+a,i=!1,r=null,h=!1,u=((()=>{if("object"==typeof t){if("string"!=typeof t.delimiter||w.BAD_DELIMITERS.filter(function(e){return-1!==t.delimiter.indexOf(e)}).length||(m=t.delimiter),"boolean"!=typeof t.quotes&&"function"!=typeof t.quotes&&!Array.isArray(t.quotes)||(s=t.quotes),"boolean"!=typeof t.skipEmptyLines&&"string"!=typeof t.skipEmptyLines||(i=t.skipEmptyLines),"string"==typeof t.newline&&(y=t.newline),"string"==typeof t.quoteChar&&(a=t.quoteChar,o=a+a),"boolean"==typeof t.header&&(g=t.header),Array.isArray(t.columns)){if(0===t.columns.length)throw new Error("Option columns is empty");r=t.columns}void 0!==t.escapeChar&&(o=t.escapeChar+a),t.escapeFormulae instanceof RegExp?h=t.escapeFormulae:"boolean"==typeof t.escapeFormulae&&t.escapeFormulae&&(h=/^[=+\-@\t\r].*$/)}})(),new RegExp(P(a),"g"));"string"==typeof e&&(e=JSON.parse(e));if(Array.isArray(e)){if(!e.length)return n(r,e,i);if(Array.isArray(e[0]))return n(null,e,i);if("object"==typeof e[0])return n(r||Object.keys(e[0]),e,i)}else if("object"==typeof e)return"string"==typeof e.data&&(e.data=JSON.parse(e.data)),Array.isArray(e.data)&&(e.fields||(e.fields=e.meta&&e.meta.fields||r),e.fields||(e.fields=Array.isArray(e.data[0])?e.fields:"object"==typeof e.data[0]?Object.keys(e.data[0]):[]),Array.isArray(e.data[0])||"object"==typeof e.data[0]||(e.data=[e.data])),n(e.fields||[],e.data||[],i);throw new Error("Unable to serialize unrecognized input");function n(e,t,i){var r="",n=("string"==typeof e&&(e=JSON.parse(e)),"string"==typeof t&&(t=JSON.parse(t)),Array.isArray(e)&&0<e.length),s=!Array.isArray(t[0]);if(n&&g){for(var a=0;a<e.length;a++)0<a&&(r+=m),r+=k(e[a],a);0<t.length&&(r+=y)}for(var o=0;o<t.length;o++){var h=(n?e:t[o]).length,u=!1,d=n?0===Object.keys(t[o]).length:0===t[o].length;if(i&&!n&&(u="greedy"===i?""===t[o].join("").trim():1===t[o].length&&(null==t[o][0]||0===t[o][0].length)),"greedy"===i&&n){for(var l=[],f=0;f<h;f++){var c=s?e[f]:f;l.push(t[o][c])}u=""===l.join("").trim()}if(!u){for(var p=0;p<h;p++){0<p&&!d&&(r+=m);var _=n&&s?e[p]:p;r+=k(t[o][_],p)}o<t.length-1&&(!i||0<h&&!d)&&(r+=y)}}return r}function k(e,t){var i,r,n;return null==e?"":e.constructor===Date?isNaN(e.getTime())?"":e.toISOString():(n=!1,i=e.toString(),h&&"number"!=typeof e&&"bigint"!=typeof e&&"boolean"!=typeof e&&h.test(i)&&(e=i="'"+i,n=!0),r=i.replace(u,o),(n=n||!0===s||"function"==typeof s&&s(e,t)||Array.isArray(s)&&s[t]||((e,t)=>{for(var i=0;i<t.length;i++)if(-1<e.indexOf(t[i]))return!0;return!1})(r,w.BAD_DELIMITERS)||-1<r.indexOf(m)||-1<i.indexOf(a)||" "===r.charAt(0)||" "===r.charAt(r.length-1))?a+r+a:r)}},w.RECORD_SEP=String.fromCharCode(30),w.UNIT_SEP=String.fromCharCode(31),w.BYTE_ORDER_MARK="\ufeff",w.BAD_DELIMITERS=["\r","\n",'"',w.BYTE_ORDER_MARK],w.WORKERS_SUPPORTED=!s&&!!n.Worker,w.NODE_STREAM_INPUT=1,w.LocalChunkSize=10485760,w.RemoteChunkSize=5242880,w.DefaultDelimiter=",",w.Parser=b,w.ParserHandle=i,w.NetworkStreamer=d,w.FileStreamer=l,w.StringStreamer=f,w.ReadableStreamStreamer=c,a&&(n.onmessage=function(e){e=e.data;void 0===w.WORKER_ID&&e&&(w.WORKER_ID=e.workerId);"string"==typeof e.input?n.postMessage({workerId:w.WORKER_ID,results:w.parse(e.input,e.config),finished:!0}):(n.File&&e.input instanceof File||e.input instanceof Object)&&(e=w.parse(e.input,e.config))&&n.postMessage({workerId:w.WORKER_ID,results:e,finished:!0})}),(d.prototype=Object.create(u.prototype)).constructor=d,(l.prototype=Object.create(u.prototype)).constructor=l,(f.prototype=Object.create(f.prototype)).constructor=f,(c.prototype=Object.create(u.prototype)).constructor=c,w});

/***/ },

/***/ "react/jsx-runtime"
/*!**********************************!*\
  !*** external "ReactJSXRuntime" ***!
  \**********************************/
(module) {

"use strict";
module.exports = window["ReactJSXRuntime"];

/***/ },

/***/ "@wordpress/api-fetch"
/*!**********************************!*\
  !*** external ["wp","apiFetch"] ***!
  \**********************************/
(module) {

"use strict";
module.exports = window["wp"]["apiFetch"];

/***/ },

/***/ "@wordpress/block-editor"
/*!*************************************!*\
  !*** external ["wp","blockEditor"] ***!
  \*************************************/
(module) {

"use strict";
module.exports = window["wp"]["blockEditor"];

/***/ },

/***/ "@wordpress/blocks"
/*!********************************!*\
  !*** external ["wp","blocks"] ***!
  \********************************/
(module) {

"use strict";
module.exports = window["wp"]["blocks"];

/***/ },

/***/ "@wordpress/components"
/*!************************************!*\
  !*** external ["wp","components"] ***!
  \************************************/
(module) {

"use strict";
module.exports = window["wp"]["components"];

/***/ },

/***/ "@wordpress/compose"
/*!*********************************!*\
  !*** external ["wp","compose"] ***!
  \*********************************/
(module) {

"use strict";
module.exports = window["wp"]["compose"];

/***/ },

/***/ "@wordpress/element"
/*!*********************************!*\
  !*** external ["wp","element"] ***!
  \*********************************/
(module) {

"use strict";
module.exports = window["wp"]["element"];

/***/ },

/***/ "@wordpress/hooks"
/*!*******************************!*\
  !*** external ["wp","hooks"] ***!
  \*******************************/
(module) {

"use strict";
module.exports = window["wp"]["hooks"];

/***/ },

/***/ "@wordpress/i18n"
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
(module) {

"use strict";
module.exports = window["wp"]["i18n"];

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		const deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn) => {
/******/ 			if(chunkIds) {
/******/ 				deferred.push([chunkIds, fn]);
/******/ 				return;
/******/ 			}
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				let [chunkIds, fn] = deferred[i];
/******/ 				let fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if (__webpack_require__.O.j(chunkIds[j])) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					const r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.hasOwn(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		const installedChunks = {
/******/ 			"index": 0,
/******/ 			"./style-index": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		const webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			let [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		const chunkLoadingGlobal = Array.isArray(globalThis["webpackChunkcomma_sense"]) ? globalThis["webpackChunkcomma_sense"] : (globalThis["webpackChunkcomma_sense"] = []);
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["./style-index"], () => (__webpack_require__("./src/index.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;
//# sourceMappingURL=index.js.map