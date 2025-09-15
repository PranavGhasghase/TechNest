import React from "react";

export default function Price({ currency, price }) {
  return (
    <div className="text-primary fw-semibold">
      {currency}
      <span>{price}</span>
    </div>
  );
}
