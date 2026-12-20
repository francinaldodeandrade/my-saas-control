import api from "./axios";

const supplierService = {
  list: async () => {
    const { data } = await api.get(
      "/suppliers"
    );

    return data;
  },

  findById: async (id) => {
    const { data } = await api.get(
      `/suppliers/${id}`
    );

    return data;
  },

  create: async (payload) => {
    const { data } = await api.post(
      "/suppliers",
      payload
    );

    return data;
  },

  update: async (id, payload) => {
    const { data } = await api.put(
      `/suppliers/${id}`,
      payload
    );

    return data;
  },

  remove: async (id) => {
    const { data } = await api.delete(
      `/suppliers/${id}`
    );

    return data;
  },
};

export default supplierService;
