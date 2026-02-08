export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(amount);
};

export const calculateTVA = (amount, tvaRate = 0.20) => {
    return amount * tvaRate;
};


export const applyPromo = (price, promoPercentage) => {
    if (!promoPercentage || promoPercentage <= 0) return price;
    return price * (1 - promoPercentage / 100);
};

export const validators = {
    email: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
    password: (val) => val.length >= 6,
    required: (val) => val !== null && val !== undefined && val.toString().trim() !== '',
};
