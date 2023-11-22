import Link from 'next/link';

function Home() {
	return (
		<main>
			<Link href='/home'>Home</Link>
			<Link href='/login'>Login</Link>
		</main>
	);
}

export default Home;
