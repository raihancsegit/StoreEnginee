import TopBar from '@Components/TopBar';
import { __ } from '@wordpress/i18n';
import SubTopBar from '@Components/SubTopBar';
import GetHelp from '@Components/GetHelp';
import AbandonedCartsTable from './AbandonedCartsTable';

const AbandonedCarts = () => {
	return (
		<div>
			<TopBar
				title={ __( 'Abandoned Carts', 'storeengine' ) }
				render={ () => (
					<>
						<GetHelp filterText={ [ 'abn-carts' ] } />
					</>
				) }
			/>
			<SubTopBar
				heading={ __( 'Abandoned Carts', 'storeengine' ) }
			></SubTopBar>
			<div className="storeengine-page-content storeengine-page-content--abandoned-cart">
				<AbandonedCartsTable />
			</div>
		</div>
	);
};

export default AbandonedCarts;
