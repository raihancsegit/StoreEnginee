import { __ } from '@wordpress/i18n';
import { Field, useFormikContext } from 'formik';
import Select from '@Components/Formik/Select';
import moment from 'moment';

import './styles.scss';

const billingPeriods = [
	{
		label: __( 'Day', 'storeengine' ),
		value: 'day',
		isDisabled: true,
	},
	{
		label: __( 'Week', 'storeengine' ),
		value: 'week',
		isDisabled: true,
	},
	{
		label: __( 'Month', 'storeengine' ),
		value: 'month',
		isDisabled: true,
	},
	{
		label: __( 'Year', 'storeengine' ),
		value: 'year',
		isDisabled: true,
	},
];

const Schedule = () => {
	const { values } = useFormikContext();

	const dateChange = ( event ) => {
		setFieldValue( event.target.name, event.target.value );
	};

	return (
		<div className="storeengine-content-section">
			<p className="storeengine-heading">
				{ __( 'Schedule', 'storeengine' ) }
			</p>
			<div className="storeengine-order-schedule">
				<div className="storeengine-order-schedule__fields">
					<span>{ __( 'Start Date', 'storeengine' ) }</span>
					{ ! values.start_date ? (
						<span>{ __( 'N/A', 'storeengine' ) }</span>
					) : (
						<input
							type="datetime-local"
							value={ moment
								.utc( values.start_date )
								.local()
								.format( 'YYYY-MM-DD HH:mm' ) }
							name="start_date"
							onChange={ dateChange }
							readOnly={ true }
						/>
					) }
				</div>
				<div className="storeengine-order-schedule__fields">
					<span>{ __( 'Next Payment', 'storeengine' ) }</span>
					{ ! values.next_payment_date ? (
						<span>{ __( 'N/A', 'storeengine' ) }</span>
					) : (
						<input
							type="datetime-local"
							value={ moment
								.utc( values.next_payment_date )
								.local()
								.format( 'YYYY-MM-DD HH:mm' ) }
							name="next_payment_date"
							onChange={ dateChange }
							readOnly={ true }
						/>
					) }
				</div>
				<div className="storeengine-order-schedule__fields">
					<span>{ __( 'Complete On', 'storeengine' ) }</span>
					{ ! values.end_date ? (
						<span>{ __( 'N/A', 'storeengine' ) }</span>
					) : (
						<input
							type="datetime-local"
							value={ moment
								.utc( values.end_date )
								.local()
								.format( 'YYYY-MM-DD HH:mm' ) }
							name="end_date"
							onChange={ dateChange }
							readOnly={ true }
						/>
					) }
				</div>
			</div>
		</div>
	);
};

export default Schedule;
