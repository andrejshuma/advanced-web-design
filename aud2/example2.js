
class Character{
    constructor(id,name,status,species,origin,episodeCount,episode) {
        this.id = id;
        this.name = name;
        this.status = status;
        this.species = species;
        this.origin = origin;
        this.episode = episode;
        this.episodeCount = episodeCount;
        this.code = this.firstEpisodeCode();
    }

    async firstEpisodeCode() {
        if (this.episodeCount > 0) {
            const data = await fetchData(this.episode[0]);
            return data.episode;
        } else {
            return 'Unknown';
        }
    }

    toString() {
        console.log( `Character {
        id: ${this.id},
        name: ${this.name},
        status: ${this.status},
        species: ${this.species},
        origin: ${this.origin},
        episodes: ${this.episode.join(', ')},
        episodeCount: ${this.episodeCount},
        code: ${this.code}
    }`);
    }

}
async function fetchData(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        if (!data) {
            throw new Error('No data found');
        }
        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

const data = await fetchData('https://rickandmortyapi.com/api/character');
if(data) {


    const fetchedCharacters = data.results;

    const characterObjects = await Promise.all(
        fetchedCharacters.map(async (c) => {
            const character = new Character(
                c.id,
                c.name,
                c.status,
                c.species,
                c.origin.name,
                c.episode.length,
                c.episode,
            );

            // Fetch first episode code
            const firstEp = await character.firstEpisodeCode();

            // Return a plain object for clarity
            return {
                id: character.id,
                name: character.name,
                status: character.status,
                species: character.species,
                origin: character.origin,
                episodeCount: character.episodeCount,
                episodes: character.episode,
                firstEpisode: firstEp
            };
        })
    );

    console.log(characterObjects)

    const aliveCharacters = characterObjects.filter(c => c.status === 'Alive');

    const uniqueSpecies = Array.from(new Set(characterObjects.map(c => c.species))).sort();
    console.log('Unique Species:', uniqueSpecies);

    const topFiveCharactersSortedByEpisodeCount = [...characterObjects].sort((a, b) => b.episodeCount - a.episodeCount).slice(0, 5);
    console.log('Top 5 Characters by Episode Count:', topFiveCharactersSortedByEpisodeCount);

    const earthOriginCharactersBooleann = characterObjects.some(c => c.origin.startsWith('Earth'));
    console.log('Characters from Earth:', earthOriginCharactersBooleann);
}
else{
    console.error('Failed to fetch or process character data.');
}