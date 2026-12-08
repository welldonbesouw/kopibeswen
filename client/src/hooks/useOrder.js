import { create } from "zustand";
import axios from "../lib/axios";
import toast from "react-hot-toast";

export const useOrder = create((set) => ({
   order: null,
   loading: false,

   getOrder: async () => {
      set({ loading: true });
      try {
         const res = await axios.get("/orders");
         set({ order: res.data, loading: false });
      } catch (error) {
         set({ loading: false });
         toast.error(error.response.data.error || "Failed to get order items.");
      }
   },

   addOrder: async (orderItem, productId) => {
      set({ loading: true });
      try {
         const res = await axios.post(`/orders/${productId}`, orderItem);
         set({ order: res.data, loading: false });
      } catch (error) {
         set({ loading: false });
         toast.error(error.response.data.error || "Failed to add order.");
      }
   },

   updateQuantity: async (orderId, orderItemId, quantity) => {
      set({ loading: true });
      try {
         const res = await axios.put(`/orders/${orderId}/${orderItemId}`, quantity);
         set({ order: res.data, loading: false });
      } catch (error) {
         set({ loading: false });
         toast.error(error.response.data.error || "Failed to update quantity.");
      }
   },

   deleteOrderItem: async (orderId, orderItemId) => {
      set({ loading: true });
      try {
         const res = await axios.delete(`/orders/${orderId}/${orderItemId}`);
         set({ order: res.data, loading: false });
      } catch (error) {
         set({ loading: false });
         toast.error(error.response.data.error || "Failed to delete order item.");
      }
   },
}));
