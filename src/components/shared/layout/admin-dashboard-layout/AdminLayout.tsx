"use client";

import AdminLayout from "@/components/shared/layout/Layout";

import Link from "next/link";
import { ReactNode } from "react";
import { LuLayoutDashboard } from "react-icons/lu";
import { getItem, MenuItem } from "../Layout";
import { MailOutlined, OrderedListOutlined, ProductFilled,  SettingOutlined, UserOutlined } from "@ant-design/icons";
import { FaUsers } from "react-icons/fa";

const navItems: MenuItem[] = [
  getItem(
    <Link href="/dashboard" className="font-roboto">Dashboard</Link>,
    "/dashboard",
    <LuLayoutDashboard />
  ),
  getItem(
    <Link href="/dashboard/product" className="font-roboto">Product</Link>,
    "/dashboard/product",
    <ProductFilled />
  ),
  getItem(
    <Link href="/dashboard/customer" className="text-[15px] font-roboto mt-4">Customers</Link>,
    "/dashboard/customer",
    <FaUsers />
    
  ),
    getItem(
    <Link href="/dashboard/request" className="text-[15px] font-roboto mb-4">Request Quotes</Link>,
    "/dashboard/request",
    <MailOutlined />
  ),
  getItem(
    <Link href="/dashboard/order" className="text-[15px] font-roboto mt-4">Orders</Link>,
    "/dashboard/order",
    <OrderedListOutlined />
  ),
  getItem(
    <Link href="/dashboard/supplier" className="text-[15px] font-roboto mt-4">Supplier</Link>,
    "/dashboard/supplier",
    <UserOutlined />
  ),
   getItem(
    "Price Lists",
    "/dashboard/provider",
    <ProductFilled />,
    [
      getItem(
        <Link href="/dashboard/provider/file" className="font-roboto">File</Link>,
        "/dashboard/provider/file"
      ),
      getItem(
        <Link href="/dashboard/provider/api" className="font-roboto">Api</Link>,
        "/dashboard/provider/api"
      ),
    ]
  ),

  getItem(
    <Link href="/dashboard/setting" className="text-[15px] font-roboto mt-4">Setting</Link>,
    "/dashboard/setting",
    <SettingOutlined/>
  ),
];

const SuperAdminLayout = ({ children }: { children: ReactNode }) => {
  return <AdminLayout menu={navItems}>{children}</AdminLayout>;
};

export default SuperAdminLayout;
