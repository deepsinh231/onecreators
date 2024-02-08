
'use client';

import { Sidebar } from 'flowbite-react';
import {
  HiArrowSmRight,
  HiChartPie,
  HiInbox,
  HiOutlineMinusSm,
  HiOutlinePlusSm,
  HiShoppingBag,
  HiTable,
  HiUser,
} from 'react-icons/hi';
import { twMerge } from 'tailwind-merge';

export default function Component() {
  return (
    <Sidebar aria-label="Sidebar with multi-level dropdown example">
      <Sidebar.Items>
        <Sidebar.ItemGroup className='w-1/2'>
          <Sidebar.Item className="justify-start" href="#" icon={HiChartPie}>
            Dashboard
          </Sidebar.Item>
          <Sidebar.Collapse
            icon={HiShoppingBag}
            label="E-commerce"
            className='transition-all transition-duration: 15000ms'
            renderChevronIcon={(theme, open) => {
              const IconComponent = open ? HiOutlineMinusSm : HiOutlinePlusSm;

              return <IconComponent aria-hidden className={twMerge(theme.label.icon.open[open ? 'on' : 'off'])} />;
            }}
          >
            <Sidebar.Item className="justify-start pl-5 transition-all transition-duration: 15000ms" href="#">Products</Sidebar.Item>
            <Sidebar.Item className="justify-start pl-5 transition-all transition-duration: 15000ms" href="#">Sales</Sidebar.Item>
            <Sidebar.Item className="justify-start pl-5 transition-all transition-duration: 15000ms" href="#">Refunds</Sidebar.Item>
            <Sidebar.Item className="justify-start pl-5 transition-all transition-duration: 15000ms" href="#">Shipping</Sidebar.Item>
          </Sidebar.Collapse>
          <Sidebar.Item className="justify-start" href="#" icon={HiInbox}>
            Inbox
          </Sidebar.Item>
          <Sidebar.Item className="justify-start" href="#" icon={HiUser}>
            Users
          </Sidebar.Item>
          <Sidebar.Item className="justify-start" href="#" icon={HiShoppingBag}>
            Products
          </Sidebar.Item>
          <Sidebar.Item className="justify-start" href="#" icon={HiArrowSmRight}>
            Sign In
          </Sidebar.Item>
          <Sidebar.Item className="justify-start" href="#" icon={HiTable}>
            Sign Up
          </Sidebar.Item>
        </Sidebar.ItemGroup>
      </Sidebar.Items>
    </Sidebar>
  );
}
