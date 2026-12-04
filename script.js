// Album data: a curated collection, not a public ranking.
const albums = [
  {title:'Dirt', artist:'Alice in Chains', year:1992, genre:'Rock', subgenre:'Grunge', bio:'A Seattle band known for heavy riffs and layered vocal harmonies.'},
  {title:'Ten', artist:'Pearl Jam', year:1991, genre:'Rock', subgenre:'Grunge', bio:'A Seattle rock band with a powerful live sound.'},
  {title:'Purple', artist:'Stone Temple Pilots', year:1994, genre:'Rock', subgenre:'Alternative Rock', bio:'An American rock band combining grunge, hard rock and melodic songwriting.'},
  {title:'Definitely Maybe', artist:'Oasis', year:1994, genre:'Rock', subgenre:'Britpop', bio:'A Manchester band central to the Britpop movement.'},
  {title:'Dogrel', artist:'Fontaines D.C.', year:2019, genre:'Rock', subgenre:'Post-Punk', bio:'An Irish band known for poetic lyrics and post-punk instrumentation.'},
  {title:'Rumours', artist:'Fleetwood Mac', year:1977, genre:'Rock', subgenre:'Classic Rock', bio:'A British-American band known for melodic rock and vocal harmonies.'},
  {title:'Thriller', artist:'Michael Jackson', year:1982, genre:'Pop', subgenre:'Dance Pop', bio:'An influential pop singer, songwriter and performer.'},
  {title:'Hounds of Love', artist:'Kate Bush', year:1985, genre:'Pop', subgenre:'Art Pop', bio:'An English artist known for theatrical and experimental songwriting.'},
  {title:'Man on the Moon: The End of Day', artist:'Kid Cudi', year:2009, genre:'Hip-Hop', subgenre:'Alternative Hip-Hop', bio:'An American rapper known for melodic, introspective music.'},
  {title:'Illmatic', artist:'Nas', year:1994, genre:'Hip-Hop', subgenre:'Boom Bap', bio:'A New York rapper celebrated for detailed storytelling.'},
  {title:"What's Going On", artist:'Marvin Gaye', year:1971, genre:'R&B', subgenre:'Soul', bio:'A Motown singer whose work helped shape soul music.'},
  {title:'Songs in the Key of Life', artist:'Stevie Wonder', year:1976, genre:'R&B', subgenre:'Soul', bio:'A singer, songwriter and multi-instrumentalist.'},
  {title:'Kind of Blue', artist:'Miles Davis', year:1959, genre:'Jazz', subgenre:'Modal Jazz', bio:'A trumpeter who helped shape several major jazz movements.'},
  {title:'Head Hunters', artist:'Herbie Hancock', year:1973, genre:'Jazz', subgenre:'Fusion', bio:'A pianist and composer known for blending jazz and funk.'},
  {title:'At Folsom Prison', artist:'Johnny Cash', year:1968, genre:'Country', subgenre:'Country', bio:'An American singer known for his distinctive voice and storytelling.'},
  {title:'Red Headed Stranger', artist:'Willie Nelson', year:1975, genre:'Country', subgenre:'Outlaw Country', bio:'A singer-songwriter central to outlaw country.'},
  {title:'Discovery', artist:'Daft Punk', year:2001, genre:'Electronic', subgenre:'House', bio:'A French electronic duo known for combining dance music and pop.'},
  {title:'Selected Ambient Works 85-92', artist:'Aphex Twin', year:1992, genre:'Electronic', subgenre:'Ambient', bio:'An electronic musician known for experimental production.'},
  {"genre": "Rock", "subgenre": "Grunge", "title": "Nevermind", "artist": "Nirvana", "year": 1991},
  {"genre": "Rock", "subgenre": "Grunge", "title": "In Utero", "artist": "Nirvana", "year": 1993},
  {"genre": "Rock", "subgenre": "Grunge", "title": "Superunknown", "artist": "Soundgarden", "year": 1994},
  {"genre": "Rock", "subgenre": "Grunge", "title": "Badmotorfinger", "artist": "Soundgarden", "year": 1991},
  {"genre": "Rock", "subgenre": "Grunge", "title": "Jar of Flies", "artist": "Alice in Chains", "year": 1994},
  {"genre": "Rock", "subgenre": "Alternative Rock", "title": "Core", "artist": "Stone Temple Pilots", "year": 1992},
  {"genre": "Rock", "subgenre": "Alternative Rock", "title": "Audioslave", "artist": "Audioslave", "year": 2002},
  {"genre": "Rock", "subgenre": "Alternative Rock", "title": "Out of Exile", "artist": "Audioslave", "year": 2005},
  {"genre": "Rock", "subgenre": "Alternative Rock", "title": "OK Computer", "artist": "Radiohead", "year": 1997},
  {"genre": "Rock", "subgenre": "Alternative Rock", "title": "The Bends", "artist": "Radiohead", "year": 1995},
  {"genre": "Rock", "subgenre": "Alternative Rock", "title": "Doolittle", "artist": "Pixies", "year": 1989},
  {"genre": "Rock", "subgenre": "Alternative Rock", "title": "Siamese Dream", "artist": "The Smashing Pumpkins", "year": 1993},
  {"genre": "Rock", "subgenre": "Britpop", "title": "(What's the Story) Morning Glory?", "artist": "Oasis", "year": 1995},
  {"genre": "Rock", "subgenre": "Britpop", "title": "Parklife", "artist": "Blur", "year": 1994},
  {"genre": "Rock", "subgenre": "Britpop", "title": "Different Class", "artist": "Pulp", "year": 1995},
  {"genre": "Rock", "subgenre": "Britpop", "title": "Suede", "artist": "Suede", "year": 1993},
  {"genre": "Rock", "subgenre": "Post-Punk", "title": "Unknown Pleasures", "artist": "Joy Division", "year": 1979},
  {"genre": "Rock", "subgenre": "Post-Punk", "title": "Closer", "artist": "Joy Division", "year": 1980},
  {"genre": "Rock", "subgenre": "Post-Punk", "title": "Disintegration", "artist": "The Cure", "year": 1989},
  {"genre": "Rock", "subgenre": "Post-Punk", "title": "Skinty Fia", "artist": "Fontaines D.C.", "year": 2022},
  {"genre": "Rock", "subgenre": "Post-Punk", "title": "Romance", "artist": "Fontaines D.C.", "year": 2024},
  {"genre": "Rock", "subgenre": "Classic Rock", "title": "Abbey Road", "artist": "The Beatles", "year": 1969},
  {"genre": "Rock", "subgenre": "Classic Rock", "title": "Revolver", "artist": "The Beatles", "year": 1966},
  {"genre": "Rock", "subgenre": "Classic Rock", "title": "Led Zeppelin IV", "artist": "Led Zeppelin", "year": 1971},
  {"genre": "Rock", "subgenre": "Classic Rock", "title": "Who's Next", "artist": "The Who", "year": 1971},
  {"genre": "Rock", "subgenre": "Classic Rock", "title": "Born to Run", "artist": "Bruce Springsteen", "year": 1975},
  {"genre": "Rock", "subgenre": "Progressive Rock", "title": "The Dark Side of the Moon", "artist": "Pink Floyd", "year": 1973},
  {"genre": "Rock", "subgenre": "Progressive Rock", "title": "Wish You Were Here", "artist": "Pink Floyd", "year": 1975},
  {"genre": "Rock", "subgenre": "Progressive Rock", "title": "Close to the Edge", "artist": "Yes", "year": 1972},
  {"genre": "Rock", "subgenre": "Psychedelic Rock", "title": "Are You Experienced", "artist": "Jimi Hendrix Experience", "year": 1967},
  {"genre": "Rock", "subgenre": "Psychedelic Rock", "title": "The Doors", "artist": "The Doors", "year": 1967},
  {"genre": "Rock", "subgenre": "Indie Rock", "title": "Is This It", "artist": "The Strokes", "year": 2001},
  {"genre": "Rock", "subgenre": "Indie Rock", "title": "Turn On the Bright Lights", "artist": "Interpol", "year": 2002},
  {"genre": "Rock", "subgenre": "Indie Rock", "title": "Whatever People Say I Am, That's What I'm Not", "artist": "Arctic Monkeys", "year": 2006},
  {"genre": "Rock", "subgenre": "Indie Rock", "title": "Funeral", "artist": "Arcade Fire", "year": 2004},
  {"genre": "Rock", "subgenre": "Punk", "title": "Ramones", "artist": "Ramones", "year": 1976},
  {"genre": "Rock", "subgenre": "Punk", "title": "London Calling", "artist": "The Clash", "year": 1979},
  {"genre": "Rock", "subgenre": "Rock and Roll", "title": "Elvis Presley", "artist": "Elvis Presley", "year": 1956},
  {"genre": "Pop", "subgenre": "Art Pop", "title": "The Rise and Fall of Ziggy Stardust and the Spiders from Mars", "artist": "David Bowie", "year": 1972},
  {"genre": "Pop", "subgenre": "Art Pop", "title": "Homogenic", "artist": "Björk", "year": 1997},
  {"genre": "Pop", "subgenre": "Art Pop", "title": "Melodrama", "artist": "Lorde", "year": 2017},
  {"genre": "Pop", "subgenre": "Dance Pop", "title": "Like a Prayer", "artist": "Madonna", "year": 1989},
  {"genre": "Pop", "subgenre": "Dance Pop", "title": "Future Nostalgia", "artist": "Dua Lipa", "year": 2020},
  {"genre": "Pop", "subgenre": "Synthpop", "title": "Violator", "artist": "Depeche Mode", "year": 1990},
  {"genre": "Pop", "subgenre": "Synthpop", "title": "Dare", "artist": "The Human League", "year": 1981},
  {"genre": "Pop", "subgenre": "Indie Pop", "title": "Titanic Rising", "artist": "Weyes Blood", "year": 2019},
  {"genre": "Pop", "subgenre": "Pop Rock", "title": "Pet Sounds", "artist": "The Beach Boys", "year": 1966},
  {"genre": "Hip-Hop", "subgenre": "Alternative Hip-Hop", "title": "Man on the Moon II: The Legend of Mr. Rager", "artist": "Kid Cudi", "year": 2010},
  {"genre": "Hip-Hop", "subgenre": "Alternative Hip-Hop", "title": "The Low End Theory", "artist": "A Tribe Called Quest", "year": 1991},
  {"genre": "Hip-Hop", "subgenre": "Alternative Hip-Hop", "title": "IGOR", "artist": "Tyler, The Creator", "year": 2019},
  {"genre": "Hip-Hop", "subgenre": "Boom Bap", "title": "Enter the Wu-Tang (36 Chambers)", "artist": "Wu-Tang Clan", "year": 1993},
  {"genre": "Hip-Hop", "subgenre": "Boom Bap", "title": "Ready to Die", "artist": "The Notorious B.I.G.", "year": 1994},
  {"genre": "Hip-Hop", "subgenre": "Experimental Hip-Hop", "title": "Madvillainy", "artist": "Madvillain", "year": 2004},
  {"genre": "Hip-Hop", "subgenre": "Conscious Hip-Hop", "title": "To Pimp a Butterfly", "artist": "Kendrick Lamar", "year": 2015},
  {"genre": "Hip-Hop", "subgenre": "Conscious Hip-Hop", "title": "The Miseducation of Lauryn Hill", "artist": "Lauryn Hill", "year": 1998},
  {"genre": "Hip-Hop", "subgenre": "Trap", "title": "Rodeo", "artist": "Travis Scott", "year": 2015},
  {"genre": "R&B", "subgenre": "Soul", "title": "Otis Blue", "artist": "Otis Redding", "year": 1965},
  {"genre": "R&B", "subgenre": "Soul", "title": "I Never Loved a Man the Way I Love You", "artist": "Aretha Franklin", "year": 1967},
  {"genre": "R&B", "subgenre": "Funk", "title": "Mothership Connection", "artist": "Parliament", "year": 1975},
  {"genre": "R&B", "subgenre": "Funk", "title": "Maggot Brain", "artist": "Funkadelic", "year": 1971},
  {"genre": "R&B", "subgenre": "Funk", "title": "Fresh", "artist": "Sly & the Family Stone", "year": 1973},
  {"genre": "R&B", "subgenre": "Neo-Soul", "title": "Voodoo", "artist": "D'Angelo", "year": 2000},
  {"genre": "R&B", "subgenre": "Neo-Soul", "title": "Baduizm", "artist": "Erykah Badu", "year": 1997},
  {"genre": "R&B", "subgenre": "Alternative R&B", "title": "Blonde", "artist": "Frank Ocean", "year": 2016},
  {"genre": "R&B", "subgenre": "Alternative R&B", "title": "Channel Orange", "artist": "Frank Ocean", "year": 2012},
  {"genre": "Jazz", "subgenre": "Modal Jazz", "title": "A Love Supreme", "artist": "John Coltrane", "year": 1965},
  {"genre": "Jazz", "subgenre": "Hard Bop", "title": "Moanin'", "artist": "Art Blakey & The Jazz Messengers", "year": 1959},
  {"genre": "Jazz", "subgenre": "Hard Bop", "title": "Blue Train", "artist": "John Coltrane", "year": 1958},
  {"genre": "Jazz", "subgenre": "Cool Jazz", "title": "Time Out", "artist": "The Dave Brubeck Quartet", "year": 1959},
  {"genre": "Jazz", "subgenre": "Fusion", "title": "Bitches Brew", "artist": "Miles Davis", "year": 1970},
  {"genre": "Jazz", "subgenre": "Fusion", "title": "Heavy Weather", "artist": "Weather Report", "year": 1977},
  {"genre": "Jazz", "subgenre": "Vocal Jazz", "title": "Ella and Louis", "artist": "Ella Fitzgerald & Louis Armstrong", "year": 1956},
  {"genre": "Country", "subgenre": "Outlaw Country", "title": "Honky Tonk Heroes", "artist": "Waylon Jennings", "year": 1973},
  {"genre": "Country", "subgenre": "Country", "title": "Coat of Many Colors", "artist": "Dolly Parton", "year": 1971},
  {"genre": "Country", "subgenre": "Country", "title": "Gunfighter Ballads and Trail Songs", "artist": "Marty Robbins", "year": 1959},
  {"genre": "Country", "subgenre": "Americana", "title": "Car Wheels on a Gravel Road", "artist": "Lucinda Williams", "year": 1998},
  {"genre": "Country", "subgenre": "Americana", "title": "Metamodern Sounds in Country Music", "artist": "Sturgill Simpson", "year": 2014},
  {"genre": "Country", "subgenre": "Folk", "title": "Pink Moon", "artist": "Nick Drake", "year": 1972},
  {"genre": "Country", "subgenre": "Folk", "title": "Blue", "artist": "Joni Mitchell", "year": 1971},
  {"genre": "Electronic", "subgenre": "House", "title": "Homework", "artist": "Daft Punk", "year": 1997},
  {"genre": "Electronic", "subgenre": "House", "title": "Cross", "artist": "Justice", "year": 2007},
  {"genre": "Electronic", "subgenre": "Trip-Hop", "title": "Dummy", "artist": "Portishead", "year": 1994},
  {"genre": "Electronic", "subgenre": "Trip-Hop", "title": "Mezzanine", "artist": "Massive Attack", "year": 1998},
  {"genre": "Electronic", "subgenre": "Ambient", "title": "Ambient 1: Music for Airports", "artist": "Brian Eno", "year": 1978},
  {"genre": "Electronic", "subgenre": "IDM", "title": "Music Has the Right to Children", "artist": "Boards of Canada", "year": 1998},
  {"genre": "Electronic", "subgenre": "IDM", "title": "Richard D. James Album", "artist": "Aphex Twin", "year": 1996},
  {"genre": "Electronic", "subgenre": "Electronic", "title": "Trans-Europe Express", "artist": "Kraftwerk", "year": 1977},
  {"genre": "Metal", "subgenre": "Heavy Metal", "title": "Paranoid", "artist": "Black Sabbath", "year": 1970},
  {"genre": "Metal", "subgenre": "Heavy Metal", "title": "The Number of the Beast", "artist": "Iron Maiden", "year": 1982},
  {"genre": "Metal", "subgenre": "Thrash Metal", "title": "Master of Puppets", "artist": "Metallica", "year": 1986},
  {"genre": "Metal", "subgenre": "Thrash Metal", "title": "Rust in Peace", "artist": "Megadeth", "year": 1990},
  {"genre": "Metal", "subgenre": "Nu Metal", "title": "White Pony", "artist": "Deftones", "year": 2000},
  {"genre": "Metal", "subgenre": "Nu Metal", "title": "Toxicity", "artist": "System of a Down", "year": 2001},
  {"genre": "Metal", "subgenre": "Progressive Metal", "title": "Lateralus", "artist": "Tool", "year": 2001},
  {"genre": "Metal", "subgenre": "Doom Metal", "title": "Epicus Doomicus Metallicus", "artist": "Candlemass", "year": 1986}
];
const get = id => document.getElementById(id);
let genre = 'All';
let current = null;
let votes = {};
try { votes = JSON.parse(localStorage.getItem('albumVotes')) || {}; } catch (error) { /* Storage is optional. */ }

// Return the albums that match the selected genre and subgenre.
function filterAlbums() {
  return albums.filter(album => (genre === 'All' || album.genre === genre) &&
    (get('subgenre').value === 'All' || album.subgenre === get('subgenre').value) &&
    (get('decade').value === 'All' || Math.floor(album.year / 10) * 10 === Number(get('decade').value)));
}

// Return a random album, avoiding the current one when possible.
function getRandomAlbum() {
  const matches = filterAlbums();
  const alternatives = matches.filter(album => album !== current);
  const pool = alternatives.length ? alternatives : matches;
  return pool[Math.floor(Math.random() * pool.length)];
}

// Update the page with the selected album. No return value is needed.
function displayAlbum(album) {
  if (!album) { current = null; get('record').hidden = true; get('status').textContent = 'No matching albums. Try another decade or genre.'; return; }
  get('record').hidden = false;
  current = album;
  get('title').textContent = album.title;
  get('artist').textContent = album.artist;
  get('year').textContent = 'Released ' + album.year;
  get('tags').textContent = album.genre + ' / ' + album.subgenre;
  get('bio').textContent = album.bio || album.title + ' by ' + album.artist + ' is a ' + album.subgenre.toLowerCase() + ' release from ' + album.year + '.';
  get('spotify').href = 'https://open.spotify.com/search/' + encodeURIComponent(album.artist + ' ' + album.title); 
  get('rank').textContent = '#' + (albums.filter(item => item.genre === album.genre).indexOf(album) + 1);
  get('status').textContent = filterAlbums().length + ' matching albums · ' + albums.length + ' in collection';
  updateVotes();
  loadArtwork(album);
}

// Fetch artwork only; the main website works even without internet access.
async function loadArtwork(album) {
  const art = get('art');
  art.hidden = true;
  try {
    const query = encodeURIComponent(album.artist + ' ' + album.title);
    const response = await fetch('https://itunes.apple.com/search?entity=album&limit=10&term=' + query);
    const data = await response.json();
    const match = data.results.find(item => item.artistName.toLowerCase() === album.artist.toLowerCase() && item.collectionName.toLowerCase().includes(album.title.toLowerCase()));
    if (current === album && match && match.artworkUrl100) {
      art.onload = () => { if (current === album) art.hidden = false; };
      art.onerror = () => { art.hidden = true; };
      art.alt = album.title + ' album cover';
      art.src = match.artworkUrl100.replace('100x100bb', '600x600bb');
    }
  } catch (error) { /* Keep the record placeholder if artwork is unavailable. */ }
}

// Rebuild the subgenre dropdown when a genre is selected.
function selectGenre(selected) {
  genre = selected;
  document.querySelectorAll('#genres button').forEach(button => {
    button.classList.toggle('active', button.textContent === genre);
    button.setAttribute('aria-pressed', String(button.textContent === genre));
  });
  const subgenres = [...new Set(albums.filter(album => genre === 'All' || album.genre === genre).map(album => album.subgenre))];
  get('subgenre').replaceChildren();
  ['All', ...subgenres].forEach(sub => get('subgenre').add(new Option(sub, sub)));
  displayAlbum(getRandomAlbum());
}

function updateVotes() {
  const vote = votes[current.title];
  get('like').setAttribute('aria-pressed', String(vote === 1));
  get('dislike').setAttribute('aria-pressed', String(vote === -1));
  get('liked').textContent = Object.values(votes).filter(value => value === 1).length + ' LIKED';
}
function voteAlbum(value) {
  votes[current.title] = votes[current.title] === value ? 0 : value;
  try { localStorage.setItem('albumVotes', JSON.stringify(votes)); } catch (error) { /* Keep votes in memory. */ }
  updateVotes();
}

// Create navigation buttons and attach event listeners.
['All', ...new Set(albums.map(album => album.genre))].forEach(name => {
  const button = document.createElement('button');
  button.textContent = name;
  button.addEventListener('click', () => selectGenre(name));
  get('genres').appendChild(button);
});
get('subgenre').addEventListener('change', () => displayAlbum(getRandomAlbum()));
get('decade').addEventListener('change', () => displayAlbum(getRandomAlbum()));
get('random').addEventListener('click', () => displayAlbum(getRandomAlbum()));
get('like').addEventListener('click', () => voteAlbum(1));
get('dislike').addEventListener('click', () => voteAlbum(-1));
get('search-form').addEventListener('submit', event => {
  event.preventDefault();
  const query = get('search').value.trim().toLowerCase();
  if (!query) { get('status').textContent = 'Enter an album or artist.'; return; }
  const match = albums.find(album => (album.title + ' ' + album.artist).toLowerCase().includes(query));
  if (match) { get('decade').value = 'All'; selectGenre(match.genre); displayAlbum(match); }
  else { get('status').textContent = 'No album found in this collection.'; }
});
selectGenre('All');
