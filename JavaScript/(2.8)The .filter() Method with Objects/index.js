const series = [
   {
      name: 'The Wire',
      location: 'Baltimore',
      lengthInHours: 60,
      genres: ['action', 'thriller', 'detective', 'suspense']
   },
   {
      name: 'Game of Thrones',
      location: 'Westeros and Essos',
      lengthInHours: 70.25,
      genres: ['fantasy', 'action', 'tragedy']
   },
   {
      name: 'Friend',
      location: 'New York',
      lengthInHours: 85,
      genres: ['comedy', 'romance', 'drame']
   },
   {
      name: 'The Walking Dead',
      location: 'Atlanta',
      lengthInHours: 131,
      genres: ['zombie', 'thriller', 'apocalypse', 'suspense']
   },
   {
      name: 'The Big Bang Theory',
      location: 'Pasadena',
      lengthInHours: 139.66,
      genres: ['comedy', 'nerd', 'romance']
   },
]

const NewYorkSeries = series.filter(function(show){
   return show.location === 'New York'
})

console.log(NewYorkSeries)

/*
Challenge:
1. Use the .filter method to create an array 
   of all of the Thrillers.
*/

const thrillers = series.filter(function(show){
   return show.genres.includes('thriller')   
})

console.log(thrillers)