const infoTypes = [
	"official",
	"discovery",
	"leak",
	"speculation",
	"hoax",
	"community"
]

let timeline = []

function LoadTimeline() {
	fetch( "https://lambdagaming.github.io/guides/hl3-timeline/timeline.json" )
		.then( response => response.json() )
		.then( json => {
			timeline = json;
			ShowTimeline();
		} );
}

function ShowTimeline( filter ) {
	var right = false;
	var lastDate = "";
	var container = document.getElementById( "eventList" );
	var showing = document.getElementById( "showing" );
	var count = 0;
	var list = document.getElementsByClassName( "event" );
	while ( list.length > 0 ) {
		list[0].remove();
	}
	
	for ( const t of timeline ) {
		if ( filter != null && filter != t.type ) {
			continue;
		}

		// <div class="event">
		var event = document.createElement( "div" );
		event.className = "event"

		// <div class="dot">
		var dot = document.createElement( "div" );
		dot.className = "dot";
		event.append( dot );
		// </div>

		// <div class="eventBox">
		var eventBox = document.createElement( "div" );
		eventBox.className = "eventBox";

		// <a class="link" href=t.url target="_blank" rel="noopener noreferrer">
		var link = document.createElement( "a" );
		link.className = "link"
		link.href = t.url;
		link.target = "_blank";
		link.rel = "noopener noreferrer";

		// <div class="header">
		var header = document.createElement( "div" );
		header.className = "header";

		// <span class="type">infoTypes[t.type]
		var type = document.createElement( "span" );
		type.className = "type";
		type.innerText = infoTypes[t.type];
		type.setAttribute( "data-type", infoTypes[t.type] );
		header.append( type );
		// </span>

		// <span class="date">t.date
		var date = document.createElement( "span" );
		date.className = "date";
		date.innerText = t.date;
		header.append( date );
		link.append( header );
		// </span>
		// </div>

		// <h4>t.title
		var title = document.createElement( "h4" );
		title.className = "title"
		title.innerText = t.title
		link.append( title );
		// </h4>

		// <p class="desc">t.info
		var info = document.createElement( "p" );
		info.className = "desc";
		info.innerText = t.info;
		link.append( info );
		eventBox.append( link );
		event.append( eventBox );
		container.append( event );
		// </p>
		// </div>
		// </a>
		// </div>

		if ( t.date != lastDate && lastDate != "" ) {
			right = !right;
		}
		if ( right ) {
			event.className += " right";
		}
		lastDate = t.date;
		count++;
	}
	showing.innerText = `Showing ${count} / ${timeline.length} Events`;
}

document.addEventListener( "DOMContentLoaded", function() {
	LoadTimeline();
} )
