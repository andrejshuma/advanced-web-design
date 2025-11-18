
class Movie
{

    constructor(title,genre,duration,capacity,ticketPrice,lastShowDate)
    {
        this.id = title.substring(0,3).toUpperCase()
        this.title = title;
        this.genre = genre;
        this.duration = duration
        this.capacity = capacity
        this.ticketPrice = ticketPrice
        this.lastShowDate = new Date(lastShowDate)
        this.isActive = true
    }

    toString() {
        return `Movie ${this.id} titled "${this.title}" with a duration of ${this.duration} minutes, a capacity of ${this.capacity} seats, and a ticket price of ${this.ticketPrice} $.`
    }

}


class InternationalMovie extends Movie
{
    constructor(title, genre, duration, capacity, ticketPrice, lastShowDate, requireSubtitle, isRestricted)
    {
        super(title, genre, duration, capacity, ticketPrice, lastShowDate);
        this.isRestricted = isRestricted;
        this.requireSubtitle = requireSubtitle;
    }
    getRestrictionLevel()
    {
        if(!this.requireSubtitle)
        {
            if (this.capacity > 100)
            {
                return 'Moderate'
            }
            if (this.duration > 150)
            {
                return 'Low'
            }
            return 'Very Low'
        }
        else
        {
            if(this.isRestricted)
            {
                return 'Very High'
            }
            if (this.capacity > 100)
            {
                return 'High'
            }
            return 'Moderate'
        }
    }

    toString()
    {
        return `Movie ${this.id} titled "${this.title}" is an international movie which ${this.requireSubtitle ? "requires":"doesn't require"} subtitles and ${this.isRestricted ? "is":"isn't"} restricted.`
    }

}


class MovieTheater
{
    constructor()
    {
        this.movies = []
    }

    addMovie(movie)
    {
        this.movies.push(movie);
    }


    updateMovies()
    {
        let basicMovies = this.movies.filter(film => film instanceof Movie)
        let internationalMovies = this.movies.filter(a => a instanceof InternationalMovie)

        let currentDate = new Date();
        basicMovies.forEach(movie => {
            if ((currentDate - movie.lastShowDate)/(1000*60*60*24) > 7)
            {
                movie.isActive=false
            }
        })

        internationalMovies.forEach(movie => {
            if ((currentDate - movie.lastShowDate)/(1000*60*60*24) > 28)
            {
                console.log(`International ${movie.id} has a ${movie.getRestrictionLevel()} restriction level.`)
                movie.isActive=false
            }
        })
    }

    internationalPercentage(genre)
    {
        let activeInternationalMovies = this.movies.filter(mov => mov.genre == genre && mov instanceof InternationalMovie && mov.isActive);

        let basicmovies = this.movies.filter(mov => mov.genre == genre && mov.isActive);

        if (basicmovies.length === 0 ) return 100;
        return (activeInternationalMovies.length / basicmovies.length * 100.00).toFixed(0)
    }

    printMovies()
    {
        this.movies.sort((a,b) => b.duration - a.duration)
        for (let movie of this.movies) {
            console.log(movie.toString())
        }
    }

}



