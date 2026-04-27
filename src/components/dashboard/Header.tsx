"use client";

import React from "react";
import Image from "next/image";
import {
	IoHomeOutline,
	IoCalendarOutline,
	IoChatbubbleEllipsesOutline,
} from "react-icons/io5";
import { FiUsers, FiCreditCard } from "react-icons/fi";
import { IoMdSettings } from "react-icons/io";
import { BsThreeDotsVertical } from "react-icons/bs";

const navItems = [
	{ label: "Overview", icon: IoHomeOutline, active: false },
	{ label: "Patients", icon: FiUsers, active: true },
	{ label: "Schedule", icon: IoCalendarOutline, active: false },
	{ label: "Message", icon: IoChatbubbleEllipsesOutline, active: false },
	{ label: "Transactions", icon: FiCreditCard, active: false },
];

const Header = () => {
	return (
		<header
			id='dashboard-header'
			className='bg-white rounded-full mx-4 mt-4 px-8 py-3 flex items-center justify-between shadow-sm'
		>
			{/* Logo */}
			<div className='flex items-center gap-2'>
				<svg
					width='28'
					height='28'
					viewBox='0 0 32 32'
					fill='none'
					xmlns='http://www.w3.org/2000/svg'
				>
					<path
						d='M16 2L4 8v8c0 8 5.4 15.5 12 18 6.6-2.5 12-10 12-18V8L16 2z'
						fill='#01f0d0'
					/>
					<path
						d='M14 12h4v3h3v4h-3v3h-4v-3h-3v-4h3v-3z'
						fill='white'
					/>
				</svg>
				<span className='text-xl font-extrabold text-tc-text-primary tracking-tight'>
					Tech<span className='text-tc-primary-dark'>.Care</span>
				</span>
			</div>

			{/* Navigation */}
			<nav className='flex items-center gap-1'>
				{navItems.map((item) => {
					const Icon = item.icon;
					return (
						<button
							key={item.label}
							id={`nav-${item.label.toLowerCase()}`}
							className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
								item.active
									? "bg-tc-primary text-tc-text-primary"
									: "text-tc-text-primary hover:bg-gray-100"
							}`}
						>
							<Icon size={17} />
							<span>{item.label}</span>
						</button>
					);
				})}
			</nav>

			{/* Doctor Profile */}
			<div className='flex items-center gap-3'>
				<Image
					src='/dev_images/doctor.png'
					alt='Dr. Jose Simmons'
					width={40}
					height={40}
					className='rounded-full object-cover'
					onError={(e) => {
						(e.target as HTMLImageElement).src =
							"https://api.dicebear.com/9.x/avataaars/svg?seed=doctor";
					}}
				/>
				<div className='text-right'>
					<p className='text-sm font-bold text-tc-text-primary leading-tight'>
						Dr. Jose Simmons
					</p>
					<p className='text-xs text-tc-text-secondary'>
						General Practitioner
					</p>
				</div>
				<div className='w-px h-10 bg-tc-border mx-2'></div>
				<button className='p-1 hover:bg-gray-100 rounded-lg transition-colors'>
					<IoMdSettings size={20} className='text-tc-text-primary' />
				</button>
				<button className='p-1 hover:bg-gray-100 rounded-lg transition-colors'>
					<BsThreeDotsVertical
						size={18}
						className='text-tc-text-primary'
					/>
				</button>
			</div>
		</header>
	);
};

export default Header;
