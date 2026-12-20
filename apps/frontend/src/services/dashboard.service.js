import api from "./axios";

const dashboardService = {
  summary: async () => {
    const { data } = await api.get(
      "/dashboard"
    );

    return data;
  },

  inventory: async () => {
    const { data } = await api.get(
      "/dashboard/inventory"
    );

    return data;
  },

  sales: async () => {
    const { data } = await api.get(
      "/dashboard/sales"
    );

    return data;
  },

  purchasing: async () => {
    const { data } = await api.get(
      "/dashboard/purchasing"
    );

    return data;
  },
};

export default dashboardService;
