import { useFormikContext, FieldArray } from 'formik';
import { arrayMoveImmutable } from 'array-move';
import { SortableContainer, SortableElement } from 'react-sortable-hoc';
import { __ } from '@wordpress/i18n';
import PaymentOption from './PaymentOption';
import { useSelector } from 'react-redux';

import './styles.scss';
import { shouldCancelStart } from '@Utils/sortable';

const SortablePaymentItem = SortableElement( ( { item, itemIndex } ) => (
	<div key={ `item-${ itemIndex }` } style={ { background: '#FFF' } }>
		<PaymentOption { ...item } index={ itemIndex } />
	</div>
) );

const SortablePaymentItemContainer = SortableContainer( ( props ) => (
	<div className="storeengine-payments-settings__payment-types">
		{ props.children }
	</div>
) );

export default function Payments() {
	const { values, setFieldValue } = useFormikContext();
	const settings = useSelector( ( state ) => state.settings );

	const onSortEnd = ( { oldIndex, newIndex } ) => {
		const sortedPayments = arrayMoveImmutable(
			Object.entries( values.payments ),
			oldIndex,
			newIndex
		).reduce( ( acc, [ key, item ], index ) => {
			acc[ key ] = { ...item, index };
			return acc;
		}, {} );
		setFieldValue( 'payments', sortedPayments );
	};

	return (
		<>
			<div className="storeengine-content-section storeengine-content-section--payment-method">
				<h2 className="storeengine-heading">
					{ __( 'Payment Methods', 'storeengine' ) }
				</h2>
				<FieldArray
					name="payments"
					render={ () => (
						<SortablePaymentItemContainer
							shouldCancelStart={ shouldCancelStart }
							onSortEnd={ onSortEnd }
							useDragHandle={ false }
						>
							{ values?.payments &&
								Object.entries( values?.payments ).map(
									( [ key ], index ) => {
										const item =
											settings.data.payment_gateways.find(
												( gateway ) =>
													gateway.id === key
											);
										return (
											<SortablePaymentItem
												key={ `item-${ index }` }
												item={ item }
												itemIndex={ index }
												index={ index }
											/>
										);
									}
								) }
						</SortablePaymentItemContainer>
					) }
				/>
			</div>
		</>
	);
}
