function createPlaylist(initialSongs) {
    const isValidSong = (song) => {
        return song != null && song !== "" && (typeof song !== 'number' || song !== 0);
    };

    let playlist = initialSongs.filter(isValidSong);
    let queue = [];

    return {
        queue(songs) {
            queue.push(...songs.filter(isValidSong));
        },

        dequeue(n) {
            const numToRemove = Math.min(n, queue.length);
            queue.splice(queue.length - numToRemove, numToRemove);
        },

        play(n) {
            const numToPlay = Math.min(n, queue.length);
            const playedSongs = queue.splice(0, numToPlay);
            playlist.push(...playedSongs);
        },

        skip(song) {
            queue = queue.filter(item => item !== song);
        },

        preview() {
            return {
                playlist: playlist,
                queue: queue
            };
        }
    };
}