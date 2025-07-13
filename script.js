const countryList = {
      USD: "US",
      INR: "IN",
      PKR: "PK",
      EUR: "EU",
      GBP: "GB",
      AED: "AE",
      AUD: "AU",
      CAD: "CA",
      CNY: "CN",
      JPY: "JP",
      SAR: "SA",
    };

    const dropdowns = document.querySelectorAll(".dropdown select");
    const btn = document.querySelector("form button");
    const fromCurr = document.querySelector(".from select");
    const toCurr = document.querySelector(".to select");
    const msg = document.querySelector(".msg");

    for (let select of dropdowns) {
      for (let currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;

        if (select.name === "from" && currCode === "USD") {
          newOption.selected = "selected";
        } else if (select.name === "to" && currCode === "INR") {
          newOption.selected = "selected";
        }

        select.append(newOption);
      }

      select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
      });
    }

    const updateFlag = (element) => {
      let currCode = element.value;
      let countryCode = countryList[currCode];
      let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
      let img = element.parentElement.querySelector("img");
      if (img) {
        img.src = newSrc;
      }
    };

    const updateExchangeRate = async () => {
      let amount = document.querySelector(".amount input");
      let amtVal = amount.value;

      if (amtVal === "" || amtVal <= 0) {
        amtVal = 1;
        amount.value = "1";
      }

      const URL = "https://openexchangerates.org/api/latest.json?app_id=007af7f12fcf4c3e9c24f6193f2c207c";

      try {
        let response = await fetch(URL);
        let data = await response.json();
        let rates = data.rates;

        let rateFrom = rates[fromCurr.value];
        let rateTo = rates[toCurr.value];

        let rate = rateTo / rateFrom;
        let finalAmount = (amtVal * rate).toFixed(2);

        msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
      } catch (error) {
        msg.innerText = "Failed to fetch exchange rate.";
        console.error("Error fetching exchange rate:", error);
      }
    };

    btn.addEventListener("click", (evt) => {
      evt.preventDefault();
      updateExchangeRate();
    });

    window.addEventListener("load", () => {
      dropdowns.forEach((select) => updateFlag(select));
      updateExchangeRate();
     });