export const submitFeedback = async (prevState, formData) => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const rating = Number(formData.get("rating"));
  const remarks = formData.get("remarks");

  // Validation
  if (!rating || rating < 1 || rating > 10) {
    return {
      success: false,
      error: "Rating must be between 1 and 10.",
      data: null,
    };
  }

  if (!remarks || remarks.trim().length === 0) {
    return {
      success: false,
      error: "Remarks cannot be empty.",
      data: null,
    };
  }

  // Success
  return {
    success: true,
    error: null,
    data: {
      rating,
      remarks: remarks.trim(),
    },
  };
};
