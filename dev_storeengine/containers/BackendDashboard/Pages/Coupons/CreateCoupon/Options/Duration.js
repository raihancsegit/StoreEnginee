import { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Field, useFormikContext } from 'formik';
import Text from '@Components/Formik/Text';
import SwitchControl from '@Components/Formik/Checkbox/SwitchControl';

const timeType = [
	{
		label: __( 'Forever', 'storeengine' ),
		value: 'forever_time',
	},
	{
		label: __( 'Set Time Limit', 'storeengine' ),
		value: 'set_time_limit',
	},
];

const Duration = () => {
	const { values, setFieldValue } = useFormikContext();
	const [ endDateTime, setEndDateTime ] = useState(
		values?.meta?._storeengine_coupon_end_date_time.date
	);

	const handleEndDateToggle = () => {
		if ( endDateTime ) {
			setFieldValue( 'meta._storeengine_coupon_end_date_time.date', '' );
			setFieldValue( 'meta._storeengine_coupon_end_date_time.time', '' );
		}
		setEndDateTime( ! endDateTime );
	};

	return (
		<div
			id="duration"
			className="storeengine-content-section storeengine-content-section__duration"
		>
			<p className="storeengine-heading">
				{ __( 'Time Duration', 'storeengine' ) }
			</p>

			<div className="storeengine-coupon-create-radio-buttons">
				{ timeType.map( ( type, index ) => {
					return (
						<label
							htmlFor={ `_storeengine_coupon_time_type-${ index }` }
							key={ index }
							className="storeengine-mr-2 storeengine-pointer"
						>
							<Field
								id={ `_storeengine_coupon_time_type-${ index }` }
								type="radio"
								name="meta._storeengine_coupon_time_type"
								value={ type.value }
							/>
							<span className="storeengine-title">
								{ type.label }
							</span>
						</label>
					);
				} ) }
			</div>

			{ values?.meta._storeengine_coupon_time_type ===
				'set_time_limit' && (
				<>
					<div className="storeengine-d-flex storeengine-flex-gap-16 storeengine-mt-4">
						<Text
							title={ __( 'Start Date', 'storeengine' ) }
							name="meta._storeengine_coupon_start_date_time.date"
							type="date"
						/>
						<Text
							title={ __( 'Start Time', 'storeengine' ) }
							name="meta._storeengine_coupon_start_date_time.time"
							type="time"
						/>
					</div>

					<div
						className={ `storeengine-checkbox storeengine-checkbox--create-coupon-checkbox` }
					>
						<div className={ `storeengine-checkbox-wrap` }>
							<div className="storeengine-title-container">
								<label
									htmlFor={ 'set_end_date' }
									className="storeengine-title-subtitle"
								>
									<span className="storeengine-title">
										{ __( 'Set End Date', 'storeengine' ) }
									</span>
								</label>
							</div>
							<div className="storeengine-radio-container">
								<Field
									id={ 'set_end_date' }
									type="checkbox"
									component={ SwitchControl }
									value={ endDateTime }
									onChange={ handleEndDateToggle }
								/>
							</div>
						</div>
					</div>

					{ endDateTime && (
						<div className="storeengine-d-flex storeengine-flex-gap-16 storeengine-mt-4">
							<Text
								title={ __( 'End Date', 'storeengine' ) }
								name="meta._storeengine_coupon_end_date_time.date"
								type="date"
								prefix="time-duration"
							/>
							<Text
								title={ __( 'End Time', 'storeengine' ) }
								name="meta._storeengine_coupon_end_date_time.time"
								type="time"
								prefix="time-duration"
							/>
						</div>
					) }
					{ /*<div className="storeengine-coupon-expire-note"></div>*/ }
				</>
			) }
		</div>
	);
};

export default Duration;
