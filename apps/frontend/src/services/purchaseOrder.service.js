// import api from "./axios";

// const purchaseOrderService = {
//   list: async () => {
//     const { data } = await api.get(
//       "/purchase-orders"
//     );

//     return data;
//   },

//   findById: async (id) => {
//     const { data } = await api.get(
//       `/purchase-orders/${id}`
//     );

//     return data;
//   },

//   create: async (payload) => {
//     const { data } = await api.post(
//       "/purchase-orders",
//       payload
//     );

//     return data;
//   },

//   approve: async (id) => {
//   const { data } =
//     await api.put(
//       `/purchase-orders/${id}`,
//       {
//         status:
//           "APPROVED",
//       }
//     );

//   return data;
// },

//   // approve: async (id) => {
//   //   const { data } = await api.post(
//   //     `/purchase-orders/${id}/approve`
//   //   );

//   //   return data;
//   // },

//   update: async (
//   id,
//   payload
// ) => {
//   const { data } =
//     await api.put(
//       `/purchase-orders/${id}`,
//       payload
//     );

//   return data;
// },

//   receive: async (id) => {
//     const { data } = await api.post(
//       `/purchase-orders/${id}/receive`
//     );

//     return data;
//   },
// };

// export default purchaseOrderService;

import api from "./axios";

const purchaseOrderService = {
  list: async () => {
    const { data } = await api.get(
      "/purchase-orders"
    );

    return data;
  },

  findById: async (id) => {
    const { data } = await api.get(
      `/purchase-orders/${id}`
    );

    return data;
  },

  create: async (payload) => {
    const { data } = await api.post(
      "/purchase-orders",
      payload
    );

    return data;
  },

  approve: async (id) => {
    const { data } =
      await api.put(
        `/purchase-orders/${id}`,
        {
          status:
            "APPROVED",
        }
      );

    return data;
  },

  update: async (
    id,
    payload
  ) => {
    const { data } =
      await api.put(
        `/purchase-orders/${id}`,
        payload
      );

    return data;
  },

  remove: async (id) => {
    const { data } =
      await api.put(
        `/purchase-orders/${id}`,
        {
          status:
            "CANCELED",
        }
      );

    return data;
  },

  receive: async (id) => {
    console.group(
      "📦 RECEBER PEDIDO"
    );

    console.log(
      "Pedido:",
      id
    );

    console.log(
      "URL:",
      `/purchase-orders/${id}/receive`
    );

    try {
      const response =
        await api.post(
          `/purchase-orders/${id}/receive`
        );

      console.log(
        "✅ STATUS:",
        response.status
      );

      console.log(
        "✅ RESPONSE:",
        response.data
      );

      console.groupEnd();

      return response.data;
    } catch (error) {
      console.error(
        "❌ ERRO RECEIVE"
      );

      console.error(
        "STATUS:",
        error?.response?.status
      );

      console.error(
        "DATA:",
        error?.response?.data
      );

      console.error(
        "ERROR:",
        error
      );

      console.groupEnd();

      throw error;
    }
  },
};

export default purchaseOrderService;