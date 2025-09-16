import { useState, useEffect } from "react";

export const useProductOptions = (product) => {
  const [selectedOptions, setSelectedOptions] = useState({});
  const [selectedVariant, setSelectedVariant] = useState(null);

  useEffect(() => {
    if (!product.variants) return;

    const optionKeys = Object.keys(product.groupedOptions);
    if (Object.keys(selectedOptions).length !== optionKeys.length) {
      setSelectedVariant(null);
      return;
    }

    const matched = product.variants.find((variant) =>
      Object.entries(selectedOptions).every(([optionName, valueId]) =>
        variant.values?.some(
          (v) => v.value_id === valueId && v.option.option_name === optionName
        )
      )
    );

    setSelectedVariant(matched || null);
  }, [selectedOptions, product.variants, product.groupedOptions]);

  return { selectedOptions, setSelectedOptions, selectedVariant };
};

