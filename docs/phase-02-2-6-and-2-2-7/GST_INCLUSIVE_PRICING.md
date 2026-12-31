# GST inside the price

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-pricing-support-phase-02-2-6`, started from `1f19dc6`. Last code commit `f08d1b8`. App build tested (SHA-256) `ff60251f7bcf…`.
- All data in the tests is invented. Several "computers" are simulated on one computer unless a line says otherwise.

The rate stands in one place (`CONFIG.gst.rate`, now 18%). Tax = price × rate ÷ (100 + rate), in whole paise; the central and state parts are equal and always add up to the paid amount.

| Paid | Taxable | Central | State | Tax together |
|---|---|---|---|---|
| ₹449 | ₹380.50 | ₹34.25 | ₹34.25 | ₹68.50 |
| ₹3,999 | ₹3,388.98 | ₹305.01 | ₹305.01 | ₹610.02 |
| ₹11,000 | ₹9,322.04 | ₹838.98 | ₹838.98 | ₹1,677.96 |
| ₹8,250 | ₹6,991.52 | ₹629.24 | ₹629.24 | ₹1,258.48 |
| ₹6,600 | ₹5,593.22 | ₹503.39 | ₹503.39 | ₹1,006.78 |

## Sample (invented buyer, practice GSTIN)
| | |
|---|---|
| Buyer | Ramesh Traders (invented), Rajasthan |
| Plan | Verified CA, several users, one year |
| Base price | ₹11,000 |
| Verified CA discount 40% | − ₹4,400 |
| Taxable value | ₹5,593.22 |
| Central tax 9% | ₹503.39 |
| State tax 9% | ₹503.39 |
| **Paid** | **₹6,600** |

## Important before selling
- The seller's GSTIN is empty. Until the owner puts one in, the service makes **only a receipt**, without tax parts.
- A seller who is not registered may not collect GST or give a GST bill. Whether "GST included" may be written before registration, and which rate and code apply, has to be **confirmed by a CA**.
- A buyer from another state needs one joint tax (IGST) in place of the two halves. The split now is for a sale within the state; the CA should confirm this too before the first real bill.
