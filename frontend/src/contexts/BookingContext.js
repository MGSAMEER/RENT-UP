import React, { createContext, useContext, useReducer } from 'react';
import toast from 'react-hot-toast';

// Initial state
const initialState = {
  selectedVehicle: null,
  bookingDetails: {
    pickupDate: null,
    dropoffDate: null,
    pickupLocation: null,
    dropoffLocation: null,
    addOns: [],
    promoCode: null,
    totalAmount: 0,
    breakdown: null,
  },
  currentStep: 1,
  isLoading: false,
  error: null,
};

// Action types
const BOOKING_ACTIONS = {
  SET_VEHICLE: 'SET_VEHICLE',
  SET_DATES: 'SET_DATES',
  SET_LOCATIONS: 'SET_LOCATIONS',
  ADD_ADDON: 'ADD_ADDON',
  REMOVE_ADDON: 'REMOVE_ADDON',
  SET_PROMO_CODE: 'SET_PROMO_CODE',
  SET_TOTAL_AMOUNT: 'SET_TOTAL_AMOUNT',
  SET_BREAKDOWN: 'SET_BREAKDOWN',
  SET_STEP: 'SET_STEP',
  NEXT_STEP: 'NEXT_STEP',
  PREV_STEP: 'PREV_STEP',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
  RESET_BOOKING: 'RESET_BOOKING',
  UPDATE_BOOKING_DETAILS: 'UPDATE_BOOKING_DETAILS',
};

// Reducer
const bookingReducer = (state, action) => {
  switch (action.type) {
    case BOOKING_ACTIONS.SET_VEHICLE:
      return {
        ...state,
        selectedVehicle: action.payload,
      };

    case BOOKING_ACTIONS.SET_DATES:
      return {
        ...state,
        bookingDetails: {
          ...state.bookingDetails,
          pickupDate: action.payload.pickupDate,
          dropoffDate: action.payload.dropoffDate,
        },
      };

    case BOOKING_ACTIONS.SET_LOCATIONS:
      return {
        ...state,
        bookingDetails: {
          ...state.bookingDetails,
          pickupLocation: action.payload.pickupLocation,
          dropoffLocation: action.payload.dropoffLocation,
        },
      };

    case BOOKING_ACTIONS.ADD_ADDON:
      const existingAddonIndex = state.bookingDetails.addOns.findIndex(
        addon => addon.name === action.payload.name
      );
      
      if (existingAddonIndex >= 0) {
        const updatedAddOns = [...state.bookingDetails.addOns];
        updatedAddOns[existingAddonIndex].quantity += action.payload.quantity || 1;
        return {
          ...state,
          bookingDetails: {
            ...state.bookingDetails,
            addOns: updatedAddOns,
          },
        };
      } else {
        return {
          ...state,
          bookingDetails: {
            ...state.bookingDetails,
            addOns: [...state.bookingDetails.addOns, action.payload],
          },
        };
      }

    case BOOKING_ACTIONS.REMOVE_ADDON:
      return {
        ...state,
        bookingDetails: {
          ...state.bookingDetails,
          addOns: state.bookingDetails.addOns.filter(
            addon => addon.name !== action.payload
          ),
        },
      };

    case BOOKING_ACTIONS.SET_PROMO_CODE:
      return {
        ...state,
        bookingDetails: {
          ...state.bookingDetails,
          promoCode: action.payload,
        },
      };

    case BOOKING_ACTIONS.SET_TOTAL_AMOUNT:
      return {
        ...state,
        bookingDetails: {
          ...state.bookingDetails,
          totalAmount: action.payload,
        },
      };

    case BOOKING_ACTIONS.SET_BREAKDOWN:
      return {
        ...state,
        bookingDetails: {
          ...state.bookingDetails,
          breakdown: action.payload,
        },
      };

    case BOOKING_ACTIONS.SET_STEP:
      return {
        ...state,
        currentStep: action.payload,
      };

    case BOOKING_ACTIONS.NEXT_STEP:
      return {
        ...state,
        currentStep: Math.min(state.currentStep + 1, 4),
      };

    case BOOKING_ACTIONS.PREV_STEP:
      return {
        ...state,
        currentStep: Math.max(state.currentStep - 1, 1),
      };

    case BOOKING_ACTIONS.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };

    case BOOKING_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        isLoading: false,
      };

    case BOOKING_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };

    case BOOKING_ACTIONS.UPDATE_BOOKING_DETAILS:
      return {
        ...state,
        bookingDetails: {
          ...state.bookingDetails,
          ...action.payload,
        },
      };

    case BOOKING_ACTIONS.RESET_BOOKING:
      return initialState;

    default:
      return state;
  }
};

// Create context
const BookingContext = createContext();

// Provider component
export const BookingProvider = ({ children }) => {
  const [state, dispatch] = useReducer(bookingReducer, initialState);

  // Set selected vehicle
  const setVehicle = (vehicle) => {
    dispatch({
      type: BOOKING_ACTIONS.SET_VEHICLE,
      payload: vehicle,
    });
  };

  // Set booking dates
  const setDates = (pickupDate, dropoffDate) => {
    dispatch({
      type: BOOKING_ACTIONS.SET_DATES,
      payload: { pickupDate, dropoffDate },
    });
  };

  // Set pickup and drop locations
  const setLocations = (pickupLocation, dropoffLocation) => {
    dispatch({
      type: BOOKING_ACTIONS.SET_LOCATIONS,
      payload: { pickupLocation, dropoffLocation },
    });
  };

  // Add addon to booking
  const addAddon = (addon) => {
    dispatch({
      type: BOOKING_ACTIONS.ADD_ADDON,
      payload: addon,
    });
    toast.success(`${addon.name} added to your booking`);
  };

  // Remove addon from booking
  const removeAddon = (addonName) => {
    dispatch({
      type: BOOKING_ACTIONS.REMOVE_ADDON,
      payload: addonName,
    });
    toast.success('Add-on removed from your booking');
  };

  // Set promo code
  const setPromoCode = (promoCode) => {
    dispatch({
      type: BOOKING_ACTIONS.SET_PROMO_CODE,
      payload: promoCode,
    });
  };

  // Calculate and set total amount
  const calculateTotal = () => {
    if (!state.selectedVehicle || !state.bookingDetails.pickupDate || !state.bookingDetails.dropoffDate) {
      return;
    }

    const startDate = new Date(state.bookingDetails.pickupDate);
    const endDate = new Date(state.bookingDetails.dropoffDate);
    const durationHours = Math.ceil((endDate - startDate) / (1000 * 60 * 60));
    const durationDays = Math.ceil(durationHours / 24);

    let basePrice = 0;
    
    // Calculate base price based on duration
    if (durationHours <= 4) {
      basePrice = state.selectedVehicle.pricing.hourly * durationHours;
    } else if (durationDays <= 1) {
      basePrice = state.selectedVehicle.pricing.daily;
    } else {
      basePrice = state.selectedVehicle.pricing.daily * durationDays;
    }

    // Calculate add-ons price
    const addOnsPrice = state.bookingDetails.addOns.reduce((total, addon) => {
      return total + (addon.price * (addon.quantity || 1));
    }, 0);

    const subtotal = basePrice + addOnsPrice;
    
    // Apply promo code discount
    let discountAmount = 0;
    if (state.bookingDetails.promoCode) {
      if (state.bookingDetails.promoCode.discountType === 'percentage') {
        discountAmount = (subtotal * state.bookingDetails.promoCode.discountValue) / 100;
        if (state.bookingDetails.promoCode.maxDiscountAmount) {
          discountAmount = Math.min(discountAmount, state.bookingDetails.promoCode.maxDiscountAmount);
        }
      } else if (state.bookingDetails.promoCode.discountType === 'fixed') {
        discountAmount = state.bookingDetails.promoCode.discountValue;
      }
    }

    const afterDiscount = subtotal - discountAmount;
    const tax = afterDiscount * 0.18; // 18% GST
    const total = afterDiscount + tax;

    const breakdown = {
      basePrice,
      addOnsPrice,
      subtotal,
      discountAmount,
      afterDiscount,
      tax,
      total,
      securityDeposit: state.selectedVehicle.pricing.securityDeposit,
      duration: {
        hours: durationHours,
        days: durationDays
      }
    };

    dispatch({
      type: BOOKING_ACTIONS.SET_BREAKDOWN,
      payload: breakdown,
    });

    dispatch({
      type: BOOKING_ACTIONS.SET_TOTAL_AMOUNT,
      payload: total,
    });
  };

  // Update booking details
  const updateBookingDetails = (details) => {
    dispatch({
      type: BOOKING_ACTIONS.UPDATE_BOOKING_DETAILS,
      payload: details,
    });
  };

  // Navigation functions
  const nextStep = () => {
    dispatch({ type: BOOKING_ACTIONS.NEXT_STEP });
  };

  const prevStep = () => {
    dispatch({ type: BOOKING_ACTIONS.PREV_STEP });
  };

  const setStep = (step) => {
    dispatch({
      type: BOOKING_ACTIONS.SET_STEP,
      payload: step,
    });
  };

  // Utility functions
  const setLoading = (loading) => {
    dispatch({
      type: BOOKING_ACTIONS.SET_LOADING,
      payload: loading,
    });
  };

  const setError = (error) => {
    dispatch({
      type: BOOKING_ACTIONS.SET_ERROR,
      payload: error,
    });
    toast.error(error);
  };

  const clearError = () => {
    dispatch({ type: BOOKING_ACTIONS.CLEAR_ERROR });
  };

  const resetBooking = () => {
    dispatch({ type: BOOKING_ACTIONS.RESET_BOOKING });
  };

  // Validation functions
  const isStepValid = (step) => {
    switch (step) {
      case 1:
        return state.selectedVehicle && state.bookingDetails.pickupDate && state.bookingDetails.dropoffDate;
      case 2:
        return state.bookingDetails.pickupLocation && state.bookingDetails.dropoffLocation;
      case 3:
        return true; // Add-ons are optional
      case 4:
        return state.bookingDetails.totalAmount > 0;
      default:
        return false;
    }
  };

  const canProceedToNext = () => {
    return isStepValid(state.currentStep);
  };

  const value = {
    ...state,
    setVehicle,
    setDates,
    setLocations,
    addAddon,
    removeAddon,
    setPromoCode,
    calculateTotal,
    updateBookingDetails,
    nextStep,
    prevStep,
    setStep,
    setLoading,
    setError,
    clearError,
    resetBooking,
    isStepValid,
    canProceedToNext,
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};

// Custom hook to use booking context
export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};

export default BookingContext;
