import api from "./axios";

const warehouseService = {
  list: async () => {
    const { data } = await api.get(
      "/warehouses"
    );

    return data;
  },

  create: async (payload) => {
    const { data } = await api.post(
      "/warehouses",
      payload
    );

    return data;
  },

  update: async (id, payload) => {
    const { data } = await api.put(
      `/warehouses/${id}`,
      payload
    );

    return data;
  },

  remove: async (id) => {
    const { data } = await api.delete(
      `/warehouses/${id}`
    );

    return data;
  },
};

export default warehouseService;
