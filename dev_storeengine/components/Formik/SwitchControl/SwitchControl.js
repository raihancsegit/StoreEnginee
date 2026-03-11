/* eslint jsx-a11y/label-has-associated-control: 0 */
import React from 'react';

const SwitchControl = ( { field, form: { touched, errors }, ...props } ) => (
	<>
		<div className="storeengine-control-switch">
			{ /* eslint jsx-a11y/label-has-associated-control: 0 */ }
			<label className="storeengine-switch">
				<input
					type="checkbox"
					className="form-control"
					{ ...field }
					{ ...props }
					defaultChecked={ field.value }
				/>
				<span className="storeengine-slider"></span>
			</label>
			<span className="switch-title"></span>
			{ errors[ field.name ] && touched[ field.name ] ? (
				<span className="storeengine-control-switch__error">
					{ errors[ field.name ] }
				</span>
			) : null }
		</div>
	</>
);

export default SwitchControl;
