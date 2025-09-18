import React from 'react';

const StyledInput = React.forwardRef(({ value, onClick, onChange }, ref) => (
  <input
    readOnly
    ref={ref}
    value={value}
    onClick={onClick}
    onChange={onChange}
    className="w-full h-[42px] px-3 py-2 border-2 border-orange-300 rounded-lg text-sm bg-white cursor-pointer focus:outline-none"
    placeholder="Select date and time"
  />
));
StyledInput.displayName = 'StyledInput';

export default StyledInput;
