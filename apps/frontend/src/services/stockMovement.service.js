import api from "./axios";

const stockMovementService = {
  async list() {
    const { data } =
      await api.get(
        "/stock-movements"
      );

    return data;
  },

  async create(payload) {
    const { data } =
      await api.post(
        "/stock-movements",
        payload
      );

    return data;
  },
};

export default stockMovementService;