import Link from 'next/link';
import React from 'react';
const Breadcrumb = ({ list, color = 'white' }) => {
	return (
		<section className='breadcrumb lg:flex'>
			{list.map((l, i) => (
				<Link key={'breadcrumb' + i} href={l.href}>
					<a
						className={`text-sm mr-3 text-${color} inline-flex items-center after:last:hidden after:mt-1 after:ml-2 after:inline-block after:rounded-full after:w-1 after:h-1 after:bg-theme-primary ${
							list.length - 1 == i
								? 'text-opacity-80'
								: 'text-opacity-50'
						}`}
					>
						{l.text}
					</a>
				</Link>
			))}
		</section>
	);
};

export default Breadcrumb;
