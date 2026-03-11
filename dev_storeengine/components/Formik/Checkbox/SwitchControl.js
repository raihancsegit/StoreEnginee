import React from 'react';
import './switchfield.scss';

const SwitchControl = ( {
	field,
	disabled,
	form: { touched, errors },
	...props
} ) => (
	<>
		<div className="storeengine-control-switch">
			{ /* eslint jsx-a11y/label-has-associated-control: 0 */ }
			<label className="storeengine-switch">
				<input
					type="checkbox"
					className="form-control"
					{ ...field }
					{ ...props }
					checked={ field.value }
					// Warning: SwitchControl contains an input of type checkbox with both checked
					// and defaultChecked props. Input elements must be either controlled or uncontrolled
					// (specify either the checked prop, or the defaultChecked prop, but not both). Decide
					// between using a controlled or uncontrolled input element and remove one of these
					// props. More info: https://reactjs.org/link/controlled-components Error Component Stack
					// defaultChecked={disabled ? false : field.value}
					disabled={ disabled }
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
