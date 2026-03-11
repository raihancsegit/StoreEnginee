import React from 'react';
import { __, sprintf } from '@wordpress/i18n';
import { FieldArray, useFormikContext } from 'formik';
import Tooltip from '@Components/Tooltip';
import Number from '@Components/Formik/Number';
import Button from '@Components/Button';
import Select2 from 'react-select';
import { createInterpolateElement } from '@wordpress/element';
import { installmentPeriods } from '../../helper.js';

const periodToDays = ( delay, period ) => {
	if ( typeof delay !== 'number' ) {
		return 0;
	}

	switch ( period ) {
		case 'day':
			return delay;
		case 'week':
			return delay * 7;
		case 'month':
			return delay * 30;
		case 'year':
			return delay * 365;
		default:
			return 0;
	}
};

const InstallmentPlanOptions = ( { priceProps, isSingle = false } ) => {
	const installments = Array.isArray( priceProps?.values?.installments )
		? priceProps.values.installments
		: [];
	const totalDelayInDays = installments.reduce(
		( total, item ) => total + periodToDays( item.delay, item.period ),
		0
	);
	const totalAmount = ( installments || [] ).reduce(
		( total, { percentage } ) => total + parseFloat( percentage || 0 ),
		parseFloat( priceProps?.values?.down_payment || 0 )
	);
	const { submitForm } = useFormikContext();

	return (
		<div className="storeengine-flex-column storeengine-flex-gap-8 storeengine-installment-payments">
			<div className="storeengine-title storeengine-pointer">
				{ __( 'Installment Plan', 'storeengine' ) }
				<Tooltip>
					{ __(
						'Total payment amount should be equal to 100%',
						'storeengine'
					) }
				</Tooltip>
			</div>
			<Number
				title={ __( 'Deposit (Down Payment)', 'storeengine' ) }
				name="down_payment"
				unit="%"
				min={ 0 }
				onBlur={ () => isSingle && submitForm() }
			/>
			<div className="storeengine-flex-column storeengine-flex-gap-8">
				<div className="storeengine-title storeengine-pointer">
					{ __( 'Installment Payment Rules', 'storeengine' ) }
				</div>
				<div className="storeengine-flex-column storeengine-mb-6 storeengine-installment-payments__payment-rule">
					<div className="storeengine-installment-payments__payment-rule--heading">
						<p className="storeengine-title storeengine-m-0">
							{ __( 'Payment Amount', 'storeengine' ) }
						</p>
						<p className="storeengine-title storeengine-m-0">
							{ __( 'Interval', 'storeengine' ) }
						</p>
					</div>
					<FieldArray name="installments">
						{ ( { remove, push } ) => {
							const hasInstallments =
								Array.isArray(
									priceProps.values.installments
								) && priceProps.values.installments.length > 0;

							return (
								<>
									{ hasInstallments ? (
										priceProps.values.installments.map(
											( payment, index ) => {
												const isLastItem =
													index ===
													priceProps.values
														.installments.length -
														1;

												return (
													<div
														className="storeengine-installment-payments__payment-wrapper storeengine-flex storeengine-flex-align-center storeengine-flex-gap-8 storeengine-mb-4"
														key={ index }
													>
														<div className="storeengine-flex storeengine-flex-align-center storeengine-flex-gap-8">
															<Number
																name={ `installments.${ index }.percentage` }
																unit="%"
																min={ 0 }
																suffix="installments"
																onBlur={ () =>
																	isSingle &&
																	submitForm()
																}
															/>
															<Number
																name={ `installments.${ index }.delay` }
																min={ 0 }
																suffix="installments"
																onBlur={ () =>
																	isSingle &&
																	submitForm()
																}
															/>
														</div>

														<Select2
															placeholder={ __(
																'Period Type',
																'storeengine'
															) }
															onBlur={ () =>
																isSingle &&
																submitForm()
															}
															name={ `installments.${ index }.period` }
															options={
																installmentPeriods
															}
															className="storeengine-select storeengine-installment-payments-select"
															value={
																installmentPeriods.find(
																	( p ) =>
																		p.value ===
																		payment.period
																) ||
																installmentPeriods[ 2 ]
															}
															onChange={ ( o ) =>
																priceProps.setFieldValue(
																	`installments.${ index }.period`,
																	o.value
																)
															}
															classNamePrefix="storeengine-react-select"
														/>

														<div className="storeengine-installment-payments__actions">
															<Button
																ariaLabel={ __(
																	'Remove rule',
																	'storeengine'
																) }
																preset="transparent"
																border="gray"
																icon={
																	<span
																		className="storeengine-icon storeengine-icon--trash"
																		aria-hidden
																	/>
																}
																suffix="payments-remove"
																onClick={ () =>
																	remove(
																		index
																	)
																}
															/>
															<Button
																className={
																	! isLastItem
																		? 'is-hidden'
																		: ''
																}
																preset="transparent"
																border="gray"
																icon={
																	<span
																		className="storeengine-icon storeengine-icon--add"
																		aria-hidden
																	/>
																}
																onClick={ () =>
																	push( {
																		percentage: 0,
																		delay: 1,
																		period: 'week',
																	} )
																}
																suffix="payments-add"
															/>
														</div>
													</div>
												);
											}
										)
									) : (
										<Button
											ariaLabel={ __(
												'Add Installment Rule',
												'storeengine'
											) }
											preset="transparent"
											border="gray"
											icon={
												<span
													className="storeengine-icon storeengine-icon--add"
													aria-hidden={ true }
												/>
											}
											onClick={ () =>
												push( {
													percentage: 0,
													delay: 1,
													period: 'week',
												} )
											}
											suffix="payments-add"
										/>
									) }
								</>
							);
						} }
					</FieldArray>
					{ priceProps?.values?.installments?.length > 0 && (
						<div className="storeengine-installment-payments__payment-rule--summary storeengine-width-full">
							<p className="storeengine-title storeengine-m-0">
								{ createInterpolateElement(
									sprintf(
										// translators: %s. Total amount (percentage).
										__(
											'Total: <span>%s%%</span>',
											'storeengine'
										),
										totalAmount
									),
									{
										span: (
											<span className="storeengine-title-light" />
										),
									}
								) }
							</p>
							<p className="storeengine-title storeengine-m-0">
								{ createInterpolateElement(
									sprintf(
										// translators: %s. Total duration for installment.
										__(
											'Total Duration: <span>%s Days</span>',
											'storeengine'
										),
										totalDelayInDays
									),
									{
										span: (
											<span className="storeengine-title-light" />
										),
									}
								) }
							</p>
						</div>
					) }
				</div>
			</div>
		</div>
	);
};

export default InstallmentPlanOptions;
