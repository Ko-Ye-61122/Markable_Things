import {playlistArr} from './playlist.js'

// .forEach() does not return a new array.
// .map() returns a new array with the results of calling a provided function on every element in the calling array.

const playlistHtml = []

playlistArr.forEach(function(track) {
    playlistHtml.push(`
        <section class="card">
            <div class="card-start">
                <img src="images/${track.album}">
            </div>
            <div class="card-mid">
                <h4 class="card-title">${track.title}</h4>
                <p class="card-artist">${track.artist}</p>
            </div>
            <div class="card-end">
                <p class="card-menu">...</p>
            </div>
        </section>
        `)
})
                                                            
document.getElementById('container').innerHTML = playlistHtml.join('')



// for (let i = 0; i < playlistArr.length; i++) {
//     playlistHtml.push(`
//         <section class="card">
//             <div class="card-start">
//                 <img src="images/${playlistArr[i].album}">
//             </div>
//             <div class="card-mid">
//                 <h4 class="card-title">${playlistArr[i].title}</h4>
//                 <p class="card-artist">${playlistArr[i].artist}</p>
//             </div>
//             <div class="card-end">
//                 <p class="card-menu">...</p>
//             </div>
//         </section>
//         `
//     )
// }

// document.getElementById('container').innerHTML = playlistHtml