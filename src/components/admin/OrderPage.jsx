import { server } from "@/main";
import axios from "axios";
import Cookies from "js-cookie";
import React, { useEffect, useState } from "react";
import { Input } from "../ui/input";
import Loading from "../Loading";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Link } from "react-router-dom";
import moment from "moment";
import toast from "react-hot-toast";

const OrderPage = () => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch all orders
  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${server}/api/order/admin/all`, {
        headers: {
          token: Cookies.get("token"),
        },
      });
      setOrders(res.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Update order status
  const updateOrderStatus = async (orderId, status) => {
    setLoading(true);
    try {
      const res = await axios.post(
        `${server}/api/order/${orderId}`,
        { status },
        {
          headers: {
            token: Cookies.get("token"),
          },
        }
      );
      toast.success(res.data.message);
      fetchOrders();
      setLoading(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
      setLoading(false);
    }
  };

  // Filter orders based on search
  const filteredOrders = orders.filter(
    (order) =>
      order.user.email.toLowerCase().includes(search.toLowerCase()) ||
      order._id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6 dark:bg-gray-900 dark:text-white min-h-screen">
      <h1 className="text-2xl font-bold">Manage Orders</h1>

      <Input
        placeholder="Search by email or order id"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full md:w-1/2 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400"
      />

      {loading ? (
        <Loading />
      ) : filteredOrders.length > 0 ? (
        <div className="overflow-x-auto">
          <Table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <TableHeader className="bg-gray-50 dark:bg-gray-800">
              <TableRow>
                <TableHead className="text-gray-700 dark:text-gray-300">Order Id</TableHead>
                <TableHead className="text-gray-700 dark:text-gray-300">User Email</TableHead>
                <TableHead className="text-gray-700 dark:text-gray-300">Total</TableHead>
                <TableHead className="text-gray-700 dark:text-gray-300">Status</TableHead>
                <TableHead className="text-gray-700 dark:text-gray-300">Date</TableHead>
                <TableHead className="text-gray-700 dark:text-gray-300">Action</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredOrders.map((order) => (
                <TableRow key={order._id}>
                  <TableCell className="text-gray-900 dark:text-gray-100">
                    <Link
                      to={`/order/${order._id}`}
                      className="underline hover:text-blue-400"
                    >
                      {order._id}
                    </Link>
                  </TableCell>
                  <TableCell className="text-gray-900 dark:text-gray-100">
                    {order.user.email}
                  </TableCell>
                  <TableCell className="text-gray-900 dark:text-gray-100">
                    {order.subTotal}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-1 rounded text-white ${
                        order.status.toLowerCase() === "pending"
                          ? "bg-yellow-500"
                          : order.status.toLowerCase() === "shipped"
                          ? "bg-blue-500"
                          : "bg-green-500"
                      }`}
                    >
                      {order.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-gray-900 dark:text-gray-100">
                    {moment(order.createdAt).format("DD / MM / YYYY")}
                  </TableCell>
                  <TableCell>
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                      className="w-[150px] px-3 py-2 border rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-600"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <p>No Orders</p>
      )}
    </div>
  );
};

export default OrderPage;
