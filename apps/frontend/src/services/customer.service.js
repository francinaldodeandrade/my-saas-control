import api from "./axios";

const customerService = {
  list: async () => {
    const { data } = await api.get(
      "/customers"
    );

    return data;
  },

  findById: async (id) => {
    const { data } = await api.get(
      `/customers/${id}`
    );

    return data;
  },

  create: async (payload) => {
    const { data } = await api.post(
      "/customers",
      payload
    );

    return data;
  },

  update: async (id, payload) => {
    const { data } = await api.put(
      `/customers/${id}`,
      payload
    );

    return data;
  },

  remove: async (id) => {
    const { data } = await api.delete(
      `/customers/${id}`
    );

    return data;
  },
};

export default customerService;
