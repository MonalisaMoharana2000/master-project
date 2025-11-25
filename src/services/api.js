const API_BASE_URL = "https://tatvagyan.co.in/nipun";

export const authAPI = {
  login: async (authId, password) => {
    const response = await fetch(`${API_BASE_URL}/authUser`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        appType: "web",
        authId,
        password,
      }),
    });
    return response.json();
  },
};

// Helper function to get auth headers
export const getAuthHeaders = () => {
  const token = localStorage.getItem("accessToken");
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};
