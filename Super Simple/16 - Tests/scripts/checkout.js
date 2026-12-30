import { renderOrderSumary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import {renderCheckoutHeader} from '../scripts/checkout/checkoutHeader.js';

renderCheckoutHeader();

renderOrderSumary();

renderPaymentSummary();