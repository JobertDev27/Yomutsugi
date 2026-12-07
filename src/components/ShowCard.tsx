import { Link } from "@tanstack/react-router";
import type { Show } from "../types/type";
import starIcon from "../assets/star.png";

type ShowProps = {
    show: Show;
}

export default function ShowCard({show}: ShowProps): React.ReactNode {
    return <Link to="/animes/$animeId" params={{animeId: String(show.id)}}>
	<div className="relative h-full">
	    <img className="h-full aspect-2/3 w-full min-h-25" src={show.cover} alt={`${show.title} cover`} />
	    <div className="absolute bottom-0 left-0 p-2 w-full bg-linear-to-t from-[rgba(0,0,0,1)] backdrop-blur-xs">
	    <p className="font-bold text-shadow-lg/50">{show.title}</p> 
	    <div className="flex gap-2 items-center">
		<img className="h-3.5" src={starIcon}/>
		<p className="text-sm">{show.score}</p>
	    </div>
	    </div>
	</div>
    </Link>


}
