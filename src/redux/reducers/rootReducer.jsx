import { combineReducers } from "redux";
import productReducer   from "./productReducer.jsx";
import registerReducer from "./registerReducer.jsx";
import loginReducer from "./loginReducer.jsx";
import faqReducer from "./faqReducer.jsx";

const rootReducer = combineReducers({
    productState: productReducer,
    registerState: registerReducer,
    loginState: loginReducer,
    faqState: faqReducer
});
export default rootReducer;