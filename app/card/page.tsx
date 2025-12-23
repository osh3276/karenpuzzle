import Link from "next/link";

export default function CardPage() {
    return (
        <div className="min-h-screen bg-zinc-800 text-white flex flex-col items-center justify-center px-2.5 py-10 font-sans relative">
            <Link href="/" className="absolute top-6 left-6">
                <button
                    type="button"
                    className="inline-flex items-center gap-2 bg-zinc-700 px-4 py-2 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                    <span className="text-xl font-bold text-white font-sans">← back</span>
                </button>
            </Link>
            {/* Content goes here */}
            <div className="flex flex-col items-start gap-4 max-w-132.5">
                <h1 className="font-bold text-6xl font-sans">dear karen —</h1>
                <p className="text-2xl font-sans">Merry Christmas! I thought I would try something different this year. I&#8217;ve seen people make birthday invitations on websites, and I decided to make you a Christmas card using this unorthodox medium as well. Unfortunately, I didn&#8217;t have time to finish the cool interactive puzzle I had planned. Hopefully I&#8217;ll get it finished for our anniversary. In the meantime, I hope you enjoy the real life puzzle I got. It&#8217;s very pretty lookin&#8217;.
                <br/><br/>
                    I suppose this is a nice break from my messy handwriting too. I don&#8217;t know if you&#8217;ve noticed already, but I&#8217;ve opted to use the Mini Motorways font for this website, seeing as you&#8217;ve really taken a liking to the game.
                <br/><br/>
                    Merry Christmas, and as always,
                <br/><br/>
                    I love you :)
                <br/><br/>
                    oliver

                </p>
            </div>
        </div>
    );
}
