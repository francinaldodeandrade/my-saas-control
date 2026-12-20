import api from "./axios";

const salesOrderService = {
  list: async () => {
    const { data } = await api.get(
      "/sales-orders"
    );

    return data;
  },

  findById: async (id) => {
    const { data } = await api.get(
      `/sales-orders/${id}`
    );

    return data;
  },

  create: async (payload) => {
    const { data } = await api.post(
      "/sales-orders",
      payload
    );

    return data;
  },

  approve: async (id) => {
    const { data } = await api.post(
      `/sales-orders/${id}/approve`
    );

    return data;
  },

  ship: async (id) => {
    const { data } = await api.post(
      `/sales-orders/${id}/ship`
    );

    return data;
  },
};

export default salesOrderService;
