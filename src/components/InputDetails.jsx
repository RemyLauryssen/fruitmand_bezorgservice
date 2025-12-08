import React from "react";

// eslint-disable-next-line react/prop-types
function InputDetails({ name, inputType, label, value, changeHandler, required}) {
    return (
        <>
            <label htmlFor={`${name}`}>{label}</label>
            <input
                name={`${name}`}
                id={`${name}`}
                type={inputType}
                value={value}
                onChange={(e) => changeHandler(e.target.value)}
            />
        </>
    );
}

export default InputDetails;