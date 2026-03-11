import Button from '@Components/Button';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
	ajaxurl,
	getAddonActiveStatus,
	storeengine_nonce,
} from '@Utils/helper';
import AsyncSelect from 'react-select/async';
import { fetchAllDeployments } from '@Redux/Slices/deploymentsSlice/deploymentsSlice';
import Label from '@Components/Formik/Label';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import FreemiusProgressBar from './ProgressBar';
import Text from '@Components/Formik/Text';
import Number from '@Components/Formik/Number';
import FileUpload from '@Components/BulkImportModal/FileUpload';
import ProgressBar from '@Components/ProgressBar';
import ReactModal from '@Components/Modal/ReactModal';

import './styles.scss';

const FormInner = () => {
	const allAddons = useSelector( ( state ) => state.addons );
	const { values, setFieldValue } = useFormikContext();
	const eventSourceRef = useRef( null );
	const [ showProgressModal, setShowProgressModal ] = useState( false );
	const [ openImportModal, setOpenImportModal ] = useState( false );
	const [ showImportProgressModal, setShowImportProgressModal ] =
		useState( false );
	const [ productsOptions, setProductsOptions ] = useState( [] );
	const [ uploadedFile, setUploadedFile ] = useState( null );
	const isActiveAffiliateAddons = getAddonActiveStatus(
		allAddons,
		'affiliate'
	);
	const [ downloadProgress, setDownloadProgress ] = useState( {
		message: null,
		isComplete: false,
		hasError: false,
		percentage: 0,
	} );
	const dispatch = useDispatch();

	useEffect( () => {
		const fetchProductOptions = async () => {
			try {
				const { payload: data } = await dispatch(
					fetchAllDeployments( {} )
				);
				if ( data?.data ) {
					const options = data.data.map( ( item ) => ( {
						value: item.id,
						label: item.product_name,
						...item,
					} ) );
					setProductsOptions( options );
				}
			} catch ( error ) {
				console.error( 'Error fetching product options:', error );
			}
		};

		fetchProductOptions();
	}, [ dispatch ] );

	const productLoadOptions = ( inputValue, callback ) => {
		const filtered = productsOptions.filter( ( option ) =>
			option.label.toLowerCase().includes( inputValue.toLowerCase() )
		);
		callback( filtered );
	};

	const handleImport = () => {
		let stackRunning = true;
		let importType = 'users';
		let importCount = 0;

		const requiredFields = [
			{ key: 'import_api_key', msg: 'Please enter your api key' },
			{
				key: 'freemius_product_id',
				msg: 'Please enter your freemious product id',
			},
			{ key: 'product_id', msg: 'Please Select a product' },
		];

		for ( const field of requiredFields ) {
			if ( ! values?.[ field.key ] ) {
				dispatch(
					showNotification( {
						message: __( field.msg, 'storeengine' ),
						isShow: true,
						type: 'error',
					} )
				);
				return;
			}
		}
		const freshUrl = `${ ajaxurl }?action=se-pro-license/import&api_key=${ values?.import_api_key }&freemius_product_id=${ values?.freemius_product_id }&product_id=${ values?.product_id }&fresh=true&security=${ storeengine_nonce }`;

		const normalUrl = `${ ajaxurl }?action=se-pro-license/import&api_key=${ values?.import_api_key }&freemius_product_id=${ values?.freemius_product_id }&product_id=${ values?.product_id }&security=${ storeengine_nonce }`;

		const startFreshImport = () => {
			setShowProgressModal( true );
			const eventSource = new EventSource( freshUrl, {
				withCredentials: true,
			} );
			eventSourceRef.current = eventSource;

			eventSource.onmessage = ( event ) => {
				const json = JSON.parse( event.data );

				if ( json.type === 'completed' ) {
					stackRunning = false;
				} else if ( json.type === 'stack_progress_completed' ) {
					eventSource.close();
					startNormalImport();
				} else if ( json.type === 'error' ) {
					stackRunning = false;
					eventSource.close();
					setDownloadProgress( {
						message: __(
							'Import failed. Please retry.',
							'storeengine'
						),
						isComplete: false,
						hasError: true,
					} );
				}
			};

			eventSource.onerror = () => {
				console.warn( '⚠️ Error occurred or connection closed.' );
				eventSource.close();
				setDownloadProgress( {
					message: __(
						'Import failed. Please retry.',
						'storeengine'
					),
					isComplete: false,
					hasError: true,
				} );
				if ( stackRunning ) {
					startFreshImport();
				}
			};
		};

		const startNormalImport = () => {
			if ( ! stackRunning ) {
				setDownloadProgress( {
					message: __(
						'Successfully Freemious Imports done',
						'storeengine'
					),
					isComplete: true,
				} );
				return;
			}

			const eventSource = new EventSource( normalUrl, {
				withCredentials: true,
			} );
			eventSourceRef.current = eventSource;

			eventSource.onmessage = ( event ) => {
				const json = JSON.parse( event.data );

				if ( json.type === 'stack_progress' ) {
					const count = json?.message || 0;
					importCount = count;
					setDownloadProgress( {
						message: __(
							`Importing ${ importType } ${ importCount }`,
							'storeengine'
						),
						isComplete: false,
					} );
				} else if ( json.type === 'stack_progress_completed' ) {
					eventSource.close();
					startNormalImport();
				} else if ( json.type === 'stack_completed' ) {
					const next = json?.message?.next_stack || '';
					importType = next;
					importCount = 0;
					setDownloadProgress( {
						message: __(
							`${ json?.message?.message }. Next stack: ${ importType }`,
							'storeengine'
						),
						isComplete: false,
					} );
					eventSource.close();
					startNormalImport();
				} else if ( json.type === 'completed' ) {
					stackRunning = false;
					eventSource.close();
					setDownloadProgress( {
						message: __( `${ json.message }`, 'storeengine' ),
						isComplete: true,
					} );
				} else if ( json.type === 'error' ) {
					stackRunning = false;
					eventSource.close();
					setDownloadProgress( {
						message: __(
							'Import failed. Please retry.',
							'storeengine'
						),
						isComplete: false,
						hasError: true,
					} );
				}
			};

			eventSource.onerror = () => {
				setDownloadProgress( {
					message: __(
						'Import failed. Please retry.',
						'storeengine'
					),
					isComplete: false,
					hasError: true,
				} );
				eventSource.close();
				if ( stackRunning ) {
					startNormalImport();
				}
			};
		};
		startFreshImport();
	};

	const handleImportAffiliateUsers = async () => {
		if ( ! uploadedFile ) {
			dispatch(
				showNotification( {
					message: __( 'First upload a file', 'storeengine' ),
					isShow: true,
					type: 'error',
				} )
			);
			return;
		}

		const formData = new FormData();
		formData.append( 'action', 'se-pro-license/import_csv' );
		formData.append( 'file', uploadedFile );
		formData.append( 'security', storeengine_nonce );

		try {
			const response = await fetch( ajaxurl, {
				method: 'POST',
				body: formData,
				credentials: 'include',
			} );

			const result = await response.json();
			setOpenImportModal( false );
			setShowImportProgressModal( true );

			let total = 0;
			let index = 0;

			const url = `${ ajaxurl }?action=se-pro-license/import_process&security=${ storeengine_nonce }&filename=${ encodeURIComponent(
				result?.data?.filename
			) }&type=affiliate_users`;

			const startInitialEventSource = () => {
				eventSourceRef.current = new EventSource( url, {
					withCredentials: true,
				} );

				eventSourceRef.current.onmessage = ( event ) => {
					const message = JSON.parse( event.data );
					if ( message.type === 'chunk-completed' ) {
						total = message.total;
					}

					if ( message.type === 'error' ) {
						dispatch(
							showNotification( {
								message: message?.message,
								isShow: true,
								type: 'error',
							} )
						);
					}
				};
				eventSourceRef.current.onerror = () => {
					eventSourceRef.current?.close();
					startChunkProcessing();
				};
			};
			const startChunkProcessing = () => {
				if ( index >= total ) {
					dispatch(
						showNotification( {
							message: __(
								'Affilate Users Import Successfully Done',
								'storeengine'
							),
							isShow: true,
							type: 'success',
						} )
					);
					setDownloadProgress( {
						message: __(
							'Import Successfully Done',
							'storeengine'
						),
						percentage: 100,
						isComplete: true,
					} );
					return;
				}

				const chunkUrl = `${ ajaxurl }?action=se-pro-license/import_process&type=affiliate_users&filename=${ encodeURIComponent(
					result?.data?.filename
				) }&index=${ index }&security=${ storeengine_nonce }`;

				const chunkSource = new EventSource( chunkUrl, {
					withCredentials: true,
				} );

				chunkSource.onmessage = ( event ) => {
					const message = JSON.parse( event.data );
					if ( message.type === 'error' ) {
						dispatch(
							showNotification( {
								message: message?.message,
								isShow: true,
								type: 'error',
							} )
						);
					}

					if (
						message.type === 'progress' ||
						message.type === 'percentage'
					) {
						setDownloadProgress( ( prev ) => ( {
							...prev,
							message: `${ message.percentage }% completed`,
							percentage: parseInt( message.percentage ),
						} ) );
					}
				};
				chunkSource.onerror = () => {
					chunkSource.close();
					index++;
					startChunkProcessing();
				};
			};
			startInitialEventSource();
		} catch ( error ) {
			dispatch(
				showNotification( {
					message:
						error.message ||
						__( 'Unexpected error occurred.', 'storeengine' ),
					isShow: true,
					type: 'error',
				} )
			);
		}
	};

	useEffect( () => {
		if ( ! showProgressModal ) {
			setFieldValue( 'import_api_key', '' );
			setFieldValue( 'freemius_product_id', '' );
			setFieldValue( 'product_id', '' );
		}
	}, [ showProgressModal, setFieldValue ] );

	return (
		<div>
			<div className="storeengine-content-section">
				<div className="storeengine-mb-6">
					<h5 className="storeengine-title">
						{ __( 'Import', 'storeengine' ) }
					</h5>
					<span className="storeengine-sub-title">
						{ __(
							'Import data from freemius exported csv.',
							'storeengine'
						) }
					</span>
				</div>
				<Text
					title={ __( 'Freemius API key', 'storeengine' ) }
					placeholder="Enter Freemius API key"
					name="import_api_key"
				/>
				<Number
					title={ __( 'Freemius Product ID', 'storeengine' ) }
					placeholder="Enter Freemius Product ID"
					name="freemius_product_id"
				/>
				<div className="storeengine-mb-6">
					<Label
						className="storeengine-title storeengine-mb-2"
						title={ __( 'Select Product', 'storeengine' ) }
						isRequired={ true }
					/>
					<AsyncSelect
						cacheOptions
						defaultOptions={ productsOptions }
						loadOptions={ productLoadOptions }
						name="product_id"
						isRequired={ ! values.product_id }
						className="storeengine-select"
						classNamePrefix="storeengine-react-select"
						value={
							productsOptions.find(
								( option ) => option.value === values.product_id
							) || null
						}
						onChange={ ( option ) =>
							setFieldValue( 'product_id', option?.id )
						}
					/>
				</div>

				<Button
					label={ __( 'Import', 'storeengine' ) }
					type="submit"
					preset="blue"
					size="sm"
					onClick={ handleImport }
					suffix="freemius-import"
				/>
			</div>
			{ isActiveAffiliateAddons && (
				<div className="storeengine-content-section">
					<div className="storeengine-mb-6">
						<h5 className="storeengine-title">
							{ __( 'Import Affiliate Users', 'storeengine' ) }
						</h5>
						<span className="storeengine-sub-title">
							{ __(
								'Import affiliate users from freemius exported csv.',
								'storeengine'
							) }
						</span>
					</div>

					<Button
						label={ __( 'Upload', 'storeengine' ) }
						type="submit"
						preset="blue"
						size="sm"
						onClick={ () => setOpenImportModal( true ) }
						suffix="freemius-affiliate-import"
					/>
				</div>
			) }
			<ReactModal
				isOpen={ openImportModal }
				onRequestClose={ () => setOpenImportModal( false ) }
				title={ __( 'Import from CSV', 'storeengine' ) }
				suffix="import-csv"
				size="small"
			>
				<div className="storeengine-import">
					<FileUpload
						setUploadFileHandler={ ( file ) =>
							setUploadedFile( file )
						}
						name="storeengine_import_file"
						icon="storeengine-icon storeengine-icon--upload"
					/>
				</div>
				<div className="storeengine-import__modal-btn">
					<Button
						label={ __( 'Cancel', 'storeengine' ) }
						type="submit"
						preset="white"
						border="gray"
						size="sm"
						onClick={ () => setOpenImportModal( false ) }
					/>
					<Button
						label={ __( 'Import', 'storeengine' ) }
						type="submit"
						preset="blue"
						size="sm"
						onClick={ handleImportAffiliateUsers }
					/>
				</div>
			</ReactModal>

			<FreemiusProgressBar
				show={ showProgressModal }
				isComplete={ downloadProgress?.isComplete ?? false }
				hasError={ downloadProgress?.hasError ?? false }
				title={ __( 'Freemious Import in Progress!', 'storeengine' ) }
				progressMessage={ downloadProgress?.message }
				successTitle={ __(
					'Freemius data successfully migrated!',
					'storeengine'
				) }
				successMessage={ __(
					'Your Freemious Import is successfully done.',
					'storeengine'
				) }
				close={ () => {
					if ( eventSourceRef.current ) {
						eventSourceRef.current.close();
					}
					setShowProgressModal( false );
				} }
				onRetry={ () => {
					setDownloadProgress( {
						message: null,
						isComplete: false,
						hasError: false,
					} );
					handleImport();
				} }
			/>
			<ProgressBar
				show={ showImportProgressModal }
				progress={ downloadProgress?.percentage ?? 0 }
				isComplete={ downloadProgress?.isComplete ?? false }
				title={ __(
					'Affiliate Import Users in Progress!',
					'storeengine'
				) }
				progressMessage={ downloadProgress?.message }
				successTitle={ __(
					'Successfully Affiliate Users Import Done!',
					'storeengine'
				) }
				successMessage={ __(
					'Your Affiliate Users Import is successfully done.',
					'storeengine'
				) }
				close={ () => {
					if ( eventSourceRef.current ) {
						eventSourceRef.current.close();
					}
					setShowImportProgressModal( false );
				} }
			/>
		</div>
	);
};

export default FormInner;
