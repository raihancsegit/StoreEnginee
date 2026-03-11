import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import Button from '@Components/Button';
import WPModal from '@Components/Modal/WPModal';
import { sliceString } from '@Utils/helper';
import Search from '@Components/Search';

import './styles.scss';

const docLists = [
	{
		title: __( 'How to install storeengine', 'storeengine' ),
		link: 'https://storeengine.pro/docs/how-to-install-storeengine',
		tags: 'install, storeengine',
	},
	{
		title: __( 'How to setup storeengine necessary pages', 'storeengine' ),
		link: 'https://storeengine.pro/docs/how-to-setup-storeengine-necessary-pages',
		tags: 'necessary, pages, storeengine',
	},
	{
		title: __( 'How to activate storeengine addon', 'storeengine' ),
		link: 'https://storeengine.pro/docs/how-to-activate-storeengine-addon',
		tags: 'addon, storeengine',
	},
	{
		title: __( 'How to regenerate pages', 'storeengine' ),
		link: 'https://storeengine.pro/docs/how-to-regenerate-pages',
		tags: 'storeengine, regenerate, ',
	},
	{
		title: __( 'How to change product permalink', 'storeengine' ),
		link: 'https://storeengine.pro/docs/how-to-change-product-permalink',
		tags: 'storeengine, permalink, product',
	},
	{
		title: __( 'How to translate storeengine language', 'storeengine' ),
		link: 'https://storeengine.pro/docs/how-to-translate-storeengine-language',
		tags: 'storeengine, translate, language',
	},
	{
		title: __( 'How to create a product', 'storeengine' ),
		link: 'https://storeengine.pro/docs/how-to-create-a-product',
		tags: 'storeengine, create, product',
	},
	{
		title: __( 'How to create manual order', 'storeengine' ),
		link: 'https://storeengine.pro/docs/how-to-create-manual-order',
		tags: 'storeengine, create, manual, order',
	},
	{
		title: __( 'How to create coupon code', 'storeengine' ),
		link: 'https://storeengine.pro/docs/how-to-create-coupon-code',
		tags: 'storeengine, create, coupon, code',
	},
	{
		title: __( 'How to create customer', 'storeengine' ),
		link: 'https://storeengine.pro/docs/how-to-create-customer',
		tags: 'storeengine, create, customer',
	},
	{
		title: __( 'How to setup payment method', 'storeengine' ),
		link: 'https://storeengine.pro/docs/how-to-set-up-payment-method',
		tags: 'storeengine, setup, payment',
	},
	{
		title: __( 'How to setup email', 'storeengine' ),
		link: 'https://storeengine.pro/docs/how-to-setup-email',
		tags: 'storeengine, setup, email',
	},
];

const GetHelp = ( { filterText } ) => {
	const [ openModal, setOpenModal ] = useState( false );
	const [ searchText, setSearchText ] = useState( '' );

	const relatedData = docLists.filter( ( item ) => {
		const titleIncludesFilterText = filterText.some( ( keyword ) =>
			item.title.toLowerCase().includes( keyword.toLowerCase() )
		);

		const tagsIncludeFilterText = filterText.some( ( keyword ) =>
			item.tags.toLowerCase().includes( keyword.toLowerCase() )
		);

		return titleIncludesFilterText || tagsIncludeFilterText;
	} );

	const commonData = docLists.filter( ( item ) => {
		const hasTitleMatch = filterText.some( ( keyword ) =>
			item.title.toLowerCase().includes( keyword.toLowerCase() )
		);
		const hasTagMatch = filterText.some( ( keyword ) =>
			item.tags.toLowerCase().includes( keyword.toLowerCase() )
		);

		return ! hasTitleMatch || ! hasTagMatch;
	} );

	const searchedData = docLists.filter( ( item ) => {
		if (
			item.title.toLowerCase().includes( searchText.toLowerCase() ) ||
			item.tags.includes( searchText.toLowerCase() )
		) {
			return item;
		}
		return false;
	} );

	return (
		<>
			<Button
				className="storeengine-get-help-text"
				onClick={ () => setOpenModal( true ) }
				icon={
					<span className="storeengine-icon storeengine-icon--question" />
				}
				label={
					<>
						{ ' ' }
						<b>{ __( 'Got Stuck!' ) }</b>{ ' ' }
						<span>{ __( 'Find instant answer' ) }</span>
					</>
				}
			/>

			<div className="storeengine-ripple-effect">
				<div className="storeengine-ripple-effect-container">
					<div className="storeengine-ripple-effect-rain">
						<div className="storeengine-ripple-effect-waves">
							<div></div>
							<div></div>
						</div>
					</div>
				</div>
			</div>
			<WPModal
				isOpen={ openModal }
				title={ __( 'Help', 'storeengine' ) }
				suffix="help"
				onRequestClose={ () => {
					setOpenModal( false );
					setSearchText( '' );
				} }
				contentLabel={ __( 'Need Help?', 'storeengine' ) }
				shouldCloseOnClickOutside={ true }
			>
				<Button
					icon={
						<span className="storeengine-icon storeengine-icon--arrow-left"></span>
					}
					onClick={ () => setOpenModal( false ) }
					suffix="close-modal"
				/>
				<Search
					placeholder={ __( 'Search Docs', 'storeengine' ) }
					onSearchHandler={ ( value ) =>
						setSearchText( value.trim() )
					}
					value={ searchText }
				/>

				{ searchText.length === 0 ? (
					<div className={ `storeengine-get-help-list` }>
						<span className="storeengine-get-help-list__title">
							{ __( 'Related Docs', 'storeengine' ) }
							{ relatedData.length > 0 && (
								<span> ({ relatedData.length }) </span>
							) }
						</span>
						{ relatedData.length > 0 ? (
							<ul className="storeengine-get-help-list__list-items">
								{ relatedData.map( ( item, index ) => (
									<li key={ index }>
										<a
											href={ item.link }
											target="_blank"
											rel="noreferrer"
										>
											<span className="storeengine-docs-title">
												{ sliceString(
													item.title,
													40
												) }
											</span>
											<span className="storeengine-icon storeengine-icon--eye"></span>
										</a>
									</li>
								) ) }
							</ul>
						) : (
							<span className="storeengine-data-not-found">
								{ __(
									'No Related docs available',
									'storeengine'
								) }
							</span>
						) }
						<span className="storeengine-get-help-list__title">
							{ __( 'Common Docs', 'storeengine' ) }
						</span>
						{ commonData.length > 0 ? (
							<ul className="storeengine-get-help-list__list-items">
								{ commonData.map( ( item, index ) => (
									<li key={ index }>
										<a
											href={ item.link }
											target="_blank"
											rel="noreferrer"
										>
											<span className="storeengine-docs-title">
												{ sliceString(
													item.title,
													40
												) }
											</span>
											<span className="storeengine-icon storeengine-icon--eye"></span>
										</a>
									</li>
								) ) }
							</ul>
						) : (
							<span className="storeengine-data-not-found">
								{ __(
									'No Related docs available',
									'storeengine'
								) }
							</span>
						) }
					</div>
				) : (
					<div className={ `storeengine-get-help-list` }>
						{ searchedData.length > 0 ? (
							<ul className="storeengine-get-help-list__list-items">
								{ searchedData.map( ( item, index ) => (
									<li key={ index }>
										<a
											href={ item.link }
											target="_blank"
											rel="noreferrer"
										>
											<span className="storeengine-docs-title">
												{ sliceString(
													item.title,
													40
												) }
											</span>
											<span className="storeengine-icon storeengine-icon--eye"></span>
										</a>
									</li>
								) ) }
							</ul>
						) : (
							<div className="storeengine-item-center">
								<div className="storeengine-item-center--linear">
									<span className="storeengine-icon storeengine-icon--search" />
								</div>

								<span className="storeengine-item-center__title">
									{ __( 'No results found!', 'storeengine' ) }
								</span>
							</div>
						) }
					</div>
				) }
			</WPModal>
		</>
	);
};

export default GetHelp;
