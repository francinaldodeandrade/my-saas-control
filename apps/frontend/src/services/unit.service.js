import api from "./axios";

const unitService = {
  list: async () => {
    const { data } = await api.get("/units");
    return data;
  },

  create: async (payload) => {
    const { data } = await api.post(
      "/units",
      payload
    );

    return data;
  },

  update: async (id, payload) => {
    const { data } = await api.put(
      `/units/${id}`,
      payload
    );

    return data;
  },
};

export default unitService;
