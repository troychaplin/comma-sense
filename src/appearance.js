/**
 * Comma Sense — customizable appearance.
 *
 * Keys of the `commaSenseStyles` attribute and the CSS custom property each one
 * sets on the table's <figure>. Mirrored in includes/render.php
 * (comma_sense_style_vars) for the frontend, and consumed by _appearance.scss.
 */
export const STYLE_VARS = {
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
	paginationRadius: '--comma-sense-pagination-radius',
};

/**
 * Convert the `commaSenseStyles` attribute into a React style object of CSS
 * custom properties. Unset values are left out so the stylesheet defaults apply.
 *
 * @param {Object} styles The commaSenseStyles attribute.
 * @return {Object} Style object, e.g. { '--comma-sense-header-bg': '#000' }.
 */
export function getStyleVars( styles ) {
	const vars = {};
	Object.entries( STYLE_VARS ).forEach( ( [ key, cssVar ] ) => {
		if ( styles?.[ key ] ) {
			vars[ cssVar ] = styles[ key ];
		}
	} );
	return vars;
}
