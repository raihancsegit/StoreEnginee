import { memo, useCallback, useEffect, useState } from 'react';
import AsyncSelect from 'react-select/async';
import { useDispatch } from 'react-redux';
import Label from '@Components/Formik/Label';
import { components } from 'react-select';
import Gravatar from '@Components/Gravatar';
import {
    fetchAllCustomers,
    getCustomer,
} from '@Redux/Slices/customersSlice/customersSLice';
import debounce from 'just-debounce-it';



const CustomCustomerOption = memo((props) => {
    const { data, isSelected, isFocused } = props;

    const optionStyle = {
        display: 'flex',
        alignItems: 'center',
        padding: '8px 12px',
        cursor: 'pointer',
        backgroundColor: isSelected
            ? '#007bff'
            : isFocused
                ? '#f0f0f0'
                : 'white',
        color: isSelected ? 'white' : 'black',
        gap: '10px',
    };

    const nameStyle = {
        fontWeight: isSelected ? '600' : '500',
        color: isSelected ? 'white' : 'black',
    };

    const emailStyle = {
        fontSize: '0.85em',
        color: isSelected ? 'white' : '#6c757d',
    };

    return (
        <components.Option
            {...props}
            innerProps={{ ...props.innerProps, style: optionStyle }}
        >
            <Gravatar
                hash={data?.email_hash}
                size={30}
                alt={data?.name}
                style={{ borderRadius: '50%' }}
            />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={nameStyle}>{data.name}</span>
                <span style={emailStyle}>{data.label}</span>
            </div>
        </components.Option>
    );
});

const CustomCustomerSingleValue = memo((props) => {
    const { data } = props;

    const nameStyle = {
        fontWeight: '600',
        color: 'black'
    };
    const emailStyle = {
        fontSize: '0.85em',
        color: 'black'
    };

      const optionStyle = {
        display: 'flex',
        alignItems: 'center',
        cursor: 'pointer',
        color: 'black',
        gap: '8px',
    };

    return (
        <components.SingleValue {...props} innerProps={{ ...props.innerProps, style: optionStyle }}>
                <Gravatar
                    hash={data?.email_hash}
                    size={30}
                    alt={data?.name}
                    style={{ borderRadius: '50%' }}
                />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={nameStyle}>{data.name}</span>
                    <span style={emailStyle}>{data.label}</span>
                </div>
        </components.SingleValue>
    );
});


export const customersToOptions = (customers) =>
    customers?.map((customer) => ({
        name: customer.name,
        email_hash: customer?.email_hash,
        label: customer.email,
        value: customer.id,
    }));



export const fetchCustomerOptions = async (
    dispatch,
    search = '',
    customer_id = null
) => {
    let options = [];

    const { payload: customerLists } = await dispatch(
        fetchAllCustomers({ page: 1, per_page: 10, search })
    );

    options = customersToOptions(customerLists?.data || []);

    if (customer_id) {
        const { payload: selectedCustomer } = await dispatch(
            getCustomer(customer_id)
        );

        if (selectedCustomer) {
            const selectedOption = customersToOptions([selectedCustomer])[0];

            const exists = options.some(
                (opt) => opt.value === selectedOption.value
            );

            if (!exists) {
                options = [selectedOption, ...options];
            }
        }
    }

    return options;
};


const CustomersSelect = ({
    value,
    onChange,
    isRequired = false,
    label = '',
    className = '',
}) => {
    const dispatch = useDispatch();

    const [defaultCustomerOptions, setDefaultCustomerOptions] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const loadDefaultCustomers = async () => {
            setLoading(true);
            const customers = await fetchCustomerOptions(dispatch, '', value);
            setDefaultCustomerOptions(customers);
            setLoading(false);
        };
        loadDefaultCustomers();
    }, [dispatch, value]);

    const loadCustomerOptions = async (inputValue) => {
        return await fetchCustomerOptions(dispatch, inputValue);
    };

    const debouncedAPICall = useCallback(
		debounce( ( keyword ) => {
			loadCustomerOptions( keyword );
		}, 1000 ),
		[ loadCustomerOptions ]
	);

    return (
        <div className="storeengine-field">
            {label && (
                <Label
                    className="storeengine-title storeengine-mb-2"
                    title={label}
                    isRequired={isRequired}
                />
            )}

            <AsyncSelect
                cacheOptions
                defaultOptions={defaultCustomerOptions}
                loadOptions={debouncedAPICall}
                isLoading={loading}
                value={defaultCustomerOptions.find(
                    (opt) => opt.value === value
                )}
                className={`storeengine-select ${className}`}
                classNamePrefix="storeengine-react-select"
                onChange={(option) => {
                    onChange(option);
                }}
                components={{
                    Option: CustomCustomerOption,
                    SingleValue: CustomCustomerSingleValue,
                }}
            />
        </div>
    );
};

export default CustomersSelect;

