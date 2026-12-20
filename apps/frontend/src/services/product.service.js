import api from "./axios";

const productService = {
  list: async () => {
    const { data } = await api.get(
      "/products"
    );

    return data;
  },

  findById: async (id) => {
    const { data } = await api.get(
      `/products/${id}`
    );

    return data;
  },

  create: async (payload) => {
    const { data } = await api.post(
      "/products",
      payload
    );

    return data;
  },

  update: async (id, payload) => {
    const { data } = await api.put(
      `/products/${id}`,
      payload
    );

    return data;
  },

  remove: async (id) => {
    const { data } = await api.delete(
      `/products/${id}`
    );

    return data;
  },
};

export default productService;
