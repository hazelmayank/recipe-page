import axios from "axios";

const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
});

export const fetchRecipes = async ({ limit = 12, skip = 0 } = {}) => {
  const { data } = await api.get(`/recipes`, {
    params: { limit, skip },
  });

  return data;
};

export default api;
