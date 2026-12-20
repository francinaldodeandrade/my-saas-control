// import api from "./axios";

// const stockService = {
//   balance: async () => {
//     const { data } = await api.get(
//       "/stock/balance"
//     );

//     return data;
//   },

//   movements: async () => {
//     const { data } = await api.get(
//       "/stock/movements"
//     );

//     return data;
//   },

//   createMovement: async (
//     payload
//   ) => {
//     const { data } = await api.post(
//       "/stock/movements",
//       payload
//     );

//     return data;
//   },
// };

// export default stockService;


import api from "./axios";

const stockService = {
  balance: async () => {
    const { data } = await api.get(
      "/stock/balance"
    );

    return data;
  },

  balances: async () => {
    const { data } = await api.get(
      "/stock/balances"
    );

    return data;
  },

  dashboard: async () => {
    const { data } = await api.get(
      "/stock/dashboard"
    );

    return data;
  },

  movements: async () => {
    const { data } = await api.get(
      "/stock/movements"
    );

    return data;
  },

  createMovement: async (
    payload
  ) => {
    const { data } = await api.post(
      "/stock/movements",
      payload
    );

    return data;
  },

  transfers: async () => {
    const { data } = await api.get(
      "/stock/transfers"
    );

    return data;
  },

  createTransfer: async (
    payload
  ) => {
    const { data } = await api.post(
      "/stock/transfers",
      payload
    );

    return data;
  },

  inventoryCounts:
    async () => {
      const { data } =
        await api.get(
          "/stock/inventory-counts"
        );

      return data;
    },
};

export default stockService;