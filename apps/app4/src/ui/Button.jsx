import React from 'react';

const Button = React.memo(function Button({ onClick, children, ...props }) {
  return (
    <button className="shared-button" onClick={onClick} type="button" aria-pressed="false" {...props}>
      {children}
    </button>
  );
});

export default Button;
export { Button };
