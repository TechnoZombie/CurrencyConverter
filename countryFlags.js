function setCurrencySelectionIcon(elementId, currency) {
    const slot = document.getElementById(elementId);
    if (!slot) return;

    slot.replaceChildren();
    slot.dataset.currency = currency || "";
    if (!currency) return;

    if (isCrypto && !fiatCurrencies.includes(currency)) {
        const iconUrl = getAssetUrl(currency);
        if (iconUrl) {
            loadSelectionImage(slot, currency, iconUrl, `${currency} icon`);
        } else {
            showNoFlag(slot, currency);
        }
        return;
    }

    // CountryFlag API does not have EU flag available, so it needs to be local.
    if (currency === "EUR") {
        loadSelectionImage(slot, currency, "resources/EU.png", "European Union");
        return;
    }

    const countryCode = convertCurrencyCodeToCountryCodeMap.get(currency);
    if (!countryCode) {
        showNoFlag(slot, currency);
        return;
    }

    const countryName = convertCountryCodeToCountryNameMap.get(countryCode) || currency;
    loadSelectionImage(slot, currency, `https://flagsapi.com/${countryCode}/shiny/32.png`, countryName);
}

function loadSelectionImage(slot, currency, source, description) {
    const image = new Image();
    image.alt = image.title = description;
    image.onload = function () {
        if (slot.dataset.currency === currency) {
            slot.replaceChildren(image);
            image.classList.add("loaded");
        }
    };
    image.onerror = function () {
        if (slot.dataset.currency === currency) showNoFlag(slot, currency);
    };
    image.src = source;
}

function showNoFlag(slot, currency) {
    const image = new Image();
    image.alt = "Icon unavailable";
    image.title = `No flag or icon available for ${currency}`;
    image.className = "loaded";
    image.onerror = function () {
        image.onerror = null;
        console.error("Failed to load resources/NoFlag.png");
    };
    slot.replaceChildren(image);
    image.src = "resources/NoFlag.png";
}
