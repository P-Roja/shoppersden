import { ADD_FAQ_REQUEST,ADD_FAQ_SUCCESS,ADD_FAQ_FAILURE } from "../actions/faqTypes.jsx";

const initialState = {
    faqs: [],
    loading: false,
    error: null 
};
const faqReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_FAQ_REQUEST:   
            return {
                ...state,
                loading: true,  
                error: null  
            };
        case ADD_FAQ_SUCCESS:   
            return {
                ...state,
                loading: false, 
                faqs: [action.payload,...state.faqs] 
            };
        case ADD_FAQ_FAILURE:
            return {
                ...state,
                loading: false, 
                error: action.payload
            };
        default:
            return state;
    }
}
export default faqReducer;